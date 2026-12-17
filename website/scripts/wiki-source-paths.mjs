import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import sources from './wiki-visual-sources.config.json' with {type: 'json'};
import os from 'node:os';
import path from 'node:path';

export function bridgeProjectsPath() {
  if (process.env.BRIDGE_PROJECTS_PATH) return path.resolve(process.env.BRIDGE_PROJECTS_PATH);
  const workspace = path.resolve(import.meta.dirname, '..', '..', '..', '..');
  if (fs.existsSync(path.join(workspace, 'Ascendant-Technology', 'BP'))) return workspace;
  return path.join(os.homedir(), 'AppData', 'Local', 'com.bridge.dev', 'bridge', 'projects');
}

export function projectSourcePath(project, ...overrides) {
  const pinned = sources.projects.find(entry => entry.bridgeProject === project);
  if (pinned) {
    const key = pinned.id.toUpperCase().replaceAll('-', '_') + '_PROJECT_PATH';
    const root = process.env[key] ? path.resolve(process.env[key])
      : path.resolve(import.meta.dirname, '../../../wiki-sources', pinned.tag, project);
    if (!process.env[key] && !fs.existsSync(root)) return root;
    const git = (...args) => execFileSync('git', args, {cwd: root, encoding: 'utf8'}).trim();
    if (git('rev-parse', 'HEAD') !== pinned.revision || git('status', '--porcelain') ||
        !fs.existsSync(path.join(root, 'BP')) || !fs.existsSync(path.join(root, 'RP'))) {
      throw new Error(`Expected a clean ${project} checkout at ${pinned.tag} in ${root}`);
    }
    return root;
  }
  const override = overrides.map((key) => process.env[key]).find(Boolean);
  return override ? path.resolve(override) : path.join(bridgeProjectsPath(), project);
}

export function utilitycraftSourcePath() {
  return projectSourcePath('UtilityCraft');
}
