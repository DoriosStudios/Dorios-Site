"""Refresh existing wiki projects and catalog metadata from the local addon sources."""

import argparse
import json
import os
from pathlib import Path
import subprocess
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from addon_wiki_mapper.jsonc import load
from project_catalog_mapper import _project_from_bridge, _with_content_metrics


SITE_ROOT = Path(__file__).resolve().parent.parent
WORKSPACE = Path(os.environ.get('BRIDGE_PROJECTS_PATH', SITE_ROOT.parents[2]))


def release_sources():
    script = '''
      import {projectSourcePath} from './scripts/wiki-source-paths.mjs';
      import config from './scripts/wiki-visual-sources.config.json' with {type: 'json'};
      console.log(JSON.stringify(Object.fromEntries(config.projects.map(p =>
        [p.id, {...p, root: projectSourcePath(p.bridgeProject)}]))));
    '''
    return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', script], cwd=SITE_ROOT))


def run(*arguments):
    subprocess.run(list(map(str, arguments)), cwd=SITE_ROOT, check=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--releases-only', action='store_true')
    scoped = parser.parse_args().releases_only
    releases = release_sources()
    for entry in releases.values():
        if not Path(entry['root']).is_dir():
            raise SystemExit(f"Clone {entry['repository']} at {entry['tag']} into {entry['root']} first.")
    utilitycraft = releases['utilitycraft']['root']
    catalog_path = SITE_ROOT / 'src/data/projectCatalog.json'
    catalog = json.loads(catalog_path.read_text(encoding='utf-8'))
    config = load(SITE_ROOT / 'project-catalog.config.jsonc')
    mapped = []
    for project in catalog['projects']:
        if scoped and project['id'] not in releases:
            continue
        folder = project.get('source', {}).get('bridgeProject')
        manifest_path = SITE_ROOT / 'src/wiki/projects' / project['id'] / 'manifest.json'
        if not folder and manifest_path.is_file():
            manifest = json.loads(manifest_path.read_text(encoding='utf-8'))
            folder = manifest.get('source', {}).get('bridgeProject')
        if folder == 'Lucky Tools' and (WORKSPACE / 'Fortuitous Tools').is_dir():
            folder = 'Fortuitous Tools'
        if not folder:
            continue
        source = Path(releases[project['id']]['root']) if project['id'] in releases else WORKSPACE / folder
        if not source.is_dir():
            print(f"Preserving {project['id']}: source not available.", flush=True)
            continue
        if manifest_path.is_file() and (source / 'BP').is_dir():
            arguments = [sys.executable, 'scripts/map_project_wiki.py', source,
                '--id', project['id'], '--no-register', '--dependency-project', utilitycraft]
            mapper_config = SITE_ROOT / 'wiki-maps' / f"{project['id']}.jsonc"
            if mapper_config.is_file():
                arguments.extend(['--config', mapper_config])
            run(*arguments)
            mapped.append(project['id'])

        override = config.get('overrides', {}).get(folder)
        if override is None:
            override = next((record for record in config.get('legacyProjects', [])
                if record.get('slug') == project['id']), {})
        override = _with_content_metrics({**override, 'slug': project['slug']}, SITE_ROOT)
        refreshed = _project_from_bridge(source, project['visibility'], override,
            SITE_ROOT / 'static/img/projects')
        keys = ['version', 'minecraftVersion', 'requires']
        if project['source']['kind'] != 'legacy-site':
            keys.append('source')
        for key in keys:
            project[key] = refreshed[key]
        if project['id'] in releases:
            tag = releases[project['id']]['tag']
            project['source']['releaseTag'] = tag
            project['version'] = tag.removeprefix('v')
        project['media']['icon'] = refreshed['media']['icon']
        project['metrics'] = refreshed['metrics']
        if manifest_path.is_file():
            counts = json.loads(manifest_path.read_text(encoding='utf-8'))['counts']
            project['metrics'].update({
                'items': counts.get('catalogItems', counts['items']),
                **{key: counts[key] for key in ['blocks', 'entities', 'recipes']},
            })
    catalog_path.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

    environment = dict(os.environ, BRIDGE_PROJECTS_PATH=str(WORKSPACE),
        UTILITYCRAFT_PROJECT_PATH=str(utilitycraft))
    if scoped:
        for script, *args in [
            ('extract-utilitycraft-processing-recipes.mjs', '--releases-only'),
            ('generate-ascendant-documentation-profiles.mjs',),
            ('generate-ascendant-machine-grid.mjs',),
            ('generate-shared-item-documentation-profiles.mjs', '--project', 'utilitycraft'),
            ('generate-enchantment-data.mjs', '--releases-only'),
            *[('generate-wiki-localized-names.mjs', '--project', key) for key in releases],
            ('generate-wiki-project-metrics.cjs', '--releases-only'),
        ]:
            subprocess.run(['node', f'scripts/{script}', *args], cwd=SITE_ROOT, env=environment, check=True)
        return
    for script in ['extract-utilitycraft-processing-recipes.mjs',
        'generate-ascendant-documentation-profiles.mjs', 'generate-ascendant-machine-grid.mjs',
        'generate-shared-item-documentation-profiles.mjs', 'generate-enchantment-data.mjs', 'generate-better-smelters-wiki.mjs',
        'generate-wiki-localized-names.mjs', 'sync-ascendant-glyph-icons.mjs']:
        subprocess.run(['node', f'scripts/{script}'], cwd=SITE_ROOT, env=environment, check=True)
    containers = Path(environment.get('BETTER_CONTAINERS_PROJECT_PATH', WORKSPACE / 'Better-Containers'))
    if (containers / 'packs/BP').is_dir():
        subprocess.run(['node', 'scripts/generate-better-containers-wiki.mjs'], cwd=SITE_ROOT, env=environment, check=True)
    trinkets = WORKSPACE / 'Dorios-Trinkets/BP/scripts/register.js'
    if 'trinkets' in mapped and trinkets.is_file():
        run('node', 'scripts/extract_trinket_profiles.mjs', trinkets,
            'src/wiki/projects/trinkets/trinketProfiles.json')
    run('node', 'scripts/generate-wiki-project-metrics.cjs')
    print(f"Updated {len(mapped)} existing wiki projects; preserved publication settings and editorial metadata.")


if __name__ == '__main__':
    main()
