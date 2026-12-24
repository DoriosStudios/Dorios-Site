const assert = require('node:assert/strict');
const {test} = require('node:test');
const {registerRoutes} = require('./route-data');
const plugin = require('./index');
const {addonWikiRouteParams, atelierRouteParams} = require('../../src/wiki/routeParams');
const {detailSectionPath, legacyDetailSection, sectionsForEntry,navigationSectionsForEntry,navigationDetailSection} = require('../../src/wiki/detailSections');
const leafRoutes = routes => routes.flatMap(route => route.routes ? leafRoutes(route.routes) : [route]);

test('identical item and machine overviews have one navigation entry while old specs URLs remain valid',()=>{
  for(const type of ['items','machines']){
    assert.ok(!navigationSectionsForEntry(type).includes('specs'));
    assert.ok(navigationSectionsForEntry(type).includes('details'));
    assert.ok(sectionsForEntry(type).includes('specs'));
    assert.equal(navigationDetailSection(type,'specs'),'details');
    assert.equal(navigationDetailSection(type,'recipes'),'recipes');
    assert.equal(detailSectionPath('/wiki/project/'+type+'/example','specs'),'/wiki/project/'+type+'/example/specs');
  }
  assert.ok(navigationSectionsForEntry('blocks').includes('specs'));
  assert.equal(navigationDetailSection('blocks','specs'),'specs');
});

function recorder() {
  const data = new Map();
  const routes = [];
  return {
    data, routes,
    actions: {
      async createData(name, content) {
        assert.match(name, /^r\/[a-f0-9]{20}\.json$/);
        assert.equal(data.has(name), false, 'identical parameters should reuse a module');
        data.set(name, JSON.parse(content));
        return `/generated/${name}`;
      },
      addRoute(route) { routes.push(route); },
    },
  };
}

test('internal IDs are stable, shared across locales, and independent of the public URL', async () => {
  const props = {projectId: 'utilitycraft', entryType: 'recipes', slug: 'processing-'.repeat(30), detailSection: 'details'};
  const paths = ['/wiki/utilitycraft/recipes/long-readable-name', '/pt-BR/wiki/utilitycraft/recipes/long-readable-name'];
  const first = recorder();
  await registerRoutes(first.actions, paths.map((path) => ({path, component: 'entry.js', props})));
  assert.equal(first.data.size, 1);
  const leaves = leafRoutes(first.routes);
  assert.deepEqual(leaves.map(({path}) => path), paths);
  assert.equal(leaves[0].modules.routeData, leaves[1].modules.routeData);
  assert.ok(leaves.every((route) => !('props' in route)));
  const second = recorder();
  await registerRoutes(second.actions, [{path: '/different-public-path', props}]);
  assert.deepEqual([...first.data.keys()], [...second.data.keys()]);
  assert.deepEqual([...first.data.values()][0], props);
});

test('sectors have distinct static paths and migrate old hashes explicitly', () => {
  const base = '/wiki/utilitycraft/machines/autosieve';
  assert.equal(detailSectionPath(base), base);
  assert.equal(detailSectionPath(`${base}/`, 'recipes'), `${base}/recipes`);
  assert.equal(legacyDetailSection('machines', '#drops'), 'recipes');
  assert.equal(legacyDetailSection('blocks', '#drops'), 'drops');
  assert.equal(legacyDetailSection('items', '#item-properties'), 'specs');
  assert.equal(legacyDetailSection('items', '#item-main-uses'), 'uses');
  assert.equal(legacyDetailSection('items', '#not-a-sector'), null);
  assert.equal(legacyDetailSection('items', '#%'), null);
  assert.ok(sectionsForEntry('machines').includes('recipes'));
});

test('the actual project catalogs generate direct sector pages without per-entry data modules', async () => {
  const recorded = recorder();
  await plugin({siteConfig: {baseUrl: '/pt-BR/'}}).contentLoaded({actions: recorded.actions});
  const leaves = leafRoutes(recorded.routes);
  const byPath = new Map(leaves.map((route) => [route.path.replace(/\/$/, ''), route]));
  assert.ok(byPath.has('/pt-BR/wiki/ascendant-technology/mechanics/material-replication'));
  assert.equal(byPath.size, leaves.length, 'public routes must be unique');
  for (const [path, params] of [
    ['/wiki/atelier', {}],
    ['/wiki/atelier/materials/andesite', {materialId: 'andesite'}],
    ['/wiki/atelier/blocks/dorios_atelier/chiseled_andesite', {blockId: 'dorios_atelier:chiseled_andesite'}],
  ]) {
    const route = byPath.get('/pt-BR' + path);
    assert.ok(route, path);
    assert.equal(route.modules?.routeData, undefined);
    assert.deepEqual(atelierRouteParams(route.path), params);
  }
  for (const section of ['specs', 'recipes', 'drops']) {
    const route = byPath.get(`/pt-BR/wiki/utilitycraft/machines/autosieve/${section}`);
    assert.ok(route, `missing Autosieve ${section} page`);
    assert.equal(route.modules?.routeData, undefined);
    const props = addonWikiRouteParams(route.path);
    assert.equal(props.detailSection, section);
    assert.equal(props.projectId, 'utilitycraft');
    assert.equal(props.slug, 'autosieve');
  }
  for (const [projectId, slug] of [
    ['utilitycraft', 'basic_gas_generator'],
    ['utilitycraft', 'ultimate_gas_generator'],
    ['ascendant-technology', 'absolute_furnator'],
    ['heavy-machinery', 'gas-turbine'],
    ['heavy-machinery', 'combustion-chamber'],
  ]) {
    const pathname = `/pt-BR/wiki/${projectId}/generators/${slug}/fuels`;
    const route = byPath.get(pathname);
    assert.ok(route, pathname);
    assert.equal(route.modules?.routeData, undefined);
    assert.deepEqual(addonWikiRouteParams(route.path), {projectId, entryType: 'generators', slug, detailSection: 'fuels'});
  }
  assert.ok(!byPath.has('/pt-BR/wiki/utilitycraft/generators/basic_solar_panel/fuels'));
  assert.ok(!byPath.has('/pt-BR/wiki/heavy-machinery/generators/power-condenser/fuels'));
  for (const machine of ['ascendant-technology/machines/singularity_fabricator', 'utilitycraft/machines/primitive_forge']) {
    for (const suffix of ['', '/specs', '/recipes']) assert.ok(byPath.has('/pt-BR/wiki/' + machine + suffix), machine + suffix);
  }
  assert.ok(byPath.has('/pt-BR/projects/utilitycraft'));
  assert.ok(byPath.has('/pt-BR/wiki/trinkets/drops'));
  assert.ok(byPath.has('/pt-BR/wiki/trinkets/items/molten-quiver/drops'));
  assert.ok(!byPath.has('/pt-BR/wiki/trinkets/entities'));
  const technicalEntityProjects = require('../../src/data/technicalEntityProjects.json');
  for (const pathname of byPath.keys()) {
    for (const projectId of technicalEntityProjects) {
      const entitiesPath = `/pt-BR/wiki/${projectId}/entities`;
      assert.ok(pathname !== entitiesPath && !pathname.startsWith(`${entitiesPath}/`), pathname);
    }
  }
  assert.ok(byPath.has('/pt-BR/wiki/utilitycraft/how-to-play/primitive-forge'));
  for (const tier of ['', 'basic-', 'advanced-', 'expert-', 'ultimate-']) {
    const cellPath = `/pt-BR/wiki/digital-storage/items/${tier}storage-cell`;
    assert.ok(byPath.has(cellPath), cellPath);
    assert.ok(byPath.has(`${cellPath}/recipes`), `${cellPath}/recipes`);
  }
  for (const route of [
    '/wiki/ascendant-technology/machines/alchemical_station/specs',
    '/wiki/ascendant-technology/machines/steam_boiler/recipes',
    '/wiki/ascendant-technology/machines/vaporizer/recipes',
    '/wiki/ascendant-technology/machines/network_center/specs',
    '/wiki/heavy-machinery/machines/reinforced_induction_anvil/specs',
    '/wiki/heavy-machinery/generators/combustion-chamber/specs',
    '/wiki/heavy-machinery/items/stabilized_nuclear_matter/recipes',
  ]) assert.ok(byPath.has(`/pt-BR${route}`), `missing current project route: ${route}`);
  assert.ok(recorded.routes.every((route) => !route.path.includes('#')));
  assert.ok(recorded.data.size < leaves.length / 10, 'most routes should reuse their path as data');
  console.log(`${leaves.length} public routes; ${recorded.data.size} short parameter modules`);
});
