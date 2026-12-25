const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {normalizeUrl} = require('@docusaurus/utils');
const {registerRoutes} = require('./route-data');
const {sectionsForEntry, detailSectionPath} = require('../../src/wiki/detailSections');
const {addonWikiRouteParams, atelierRouteParams} = require('../../src/wiki/routeParams');

module.exports = function doriosGeneratedRoutesPlugin(context) {
  return {
    name: 'dorios-generated-routes',
    async contentLoaded({actions}) {
      const routes = [];
      const addLocalizedRoute = (route, readParams) => {
        const pathname = normalizeUrl([context.siteConfig.baseUrl, route.path]);
        const {props, ...options} = route;
        // Static entry URLs already contain their parameters. Keep a separate
        // data module only when the URL cannot reproduce the original props.
        const fromPath = readParams && JSON.stringify(readParams(pathname)) === JSON.stringify(props);
        routes.push({...options, path: pathname, ...(!fromPath && props && {props})});
      };
      const projectRoot = path.join(__dirname, '..', '..', 'src', 'wiki', 'projects');
      const {publicEntityEntries} = await import(pathToFileURL(path.join(projectRoot, '../entityVisual.mjs')).href);
      const genericProjectIds = require(path.join(projectRoot, 'generatedProjects.json'));
      const compactGuides = require('../../src/wiki/compactGuides.json');
      const projectCatalog = require(path.join(__dirname, '..', '..', 'src', 'data', 'projectCatalog.json'));
      const atelier = require('../../src/data/atelierWiki.json');
      const atelierComponent = path.join(__dirname, '../../src/components/AtelierWiki/index.js');
      addLocalizedRoute({path:'/wiki/atelier',component:atelierComponent,exact:true});
      atelier.materials.forEach(material => addLocalizedRoute({path:`/wiki/atelier/materials/${material.id}`,
        component:atelierComponent,exact:true,props:{materialId:material.id}}, atelierRouteParams));
      atelier.records.forEach(record => {
        const blockId = atelier.ids[record[0]];
        addLocalizedRoute({path:`/wiki/atelier/blocks/${blockId.replace(':','/')}`,
          component:atelierComponent,exact:true,props:{blockId}}, atelierRouteParams);
      });
      const containers = require('../../src/data/betterContainersWiki.json').records;
      const containerWiki = path.join(__dirname, '../../src/components/BetterContainersWiki/index.js');
      const containerBasePath = '/wiki/better-containers';
      const addContainerRoute = (path, props) => addLocalizedRoute({path, component: containerWiki, exact: true, props});
      addContainerRoute(containerBasePath, {});
      for (const family of new Set(containers.map(container => container.family))) {
        addContainerRoute(containerBasePath + '/' + family, {family});
      }
      for (const {family, slug} of containers) {
        addContainerRoute(containerBasePath + '/' + family + '/' + slug.replaceAll('_', '-'), {family, variant: slug});
      }
      const projectComponent = path.join(__dirname, '..', '..', 'src', 'components', 'ProjectDetailPage', 'route.js');
      const staffComponent = path.join(__dirname, '..', '..', 'src', 'components', 'StaffProfilePage', 'route.js');
      const staffProfilesPath = path.join(__dirname, '..', '..', 'src', 'data', 'staffProfiles.js');
      const entryComponent = path.join(__dirname, '..', '..', 'src', 'components', 'AddonWiki', 'entryPage.js');
      const pageComponent = path.join(__dirname, '..', '..', 'src', 'components', 'AddonWiki', 'page.js');
      const dataPath = path.join(projectRoot, 'heavy-machinery', 'data.js');
      const heavyManifest = require(path.join(projectRoot, 'heavy-machinery', 'manifest.json'));
      const heavyProcessingRecipes = require(path.join(projectRoot, 'heavy-machinery', 'processingRecipes.json'));
      const data = await import(`${pathToFileURL(dataPath).href}?wiki-routes`);
      const staffData = await import(`${pathToFileURL(staffProfilesPath).href}?staff-routes`);
      const trinketCategorySections = require(path.join(projectRoot, 'trinkets', 'categorySections.json'));
      const utilityHowToPlaySections = [
        'how-to-play',
        'how-to-play/getting-started',
        'how-to-play/expanding-resources',
        'how-to-play/water-and-lava',
        'how-to-play/primitive-forge',
        'how-to-play/first-steps-to-steel',
        'how-to-play/machines',
        'how-to-play/generators',
        'how-to-play/drop-tables',
      ];
      const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const addEntryRoutes = (projectId, routeGroups) => {
        Object.entries(routeGroups).forEach(([entryType, slugs]) => {
          slugs.forEach((slug) => sectionsForEntry(entryType, projectId, slug).forEach((detailSection) => addLocalizedRoute({
            path: detailSectionPath(`/wiki/${projectId}/${entryType}/${slug}`, detailSection),
            component: entryComponent,
            exact: true,
            priority: 20,
            props: {projectId, entryType, slug, detailSection},
          }, addonWikiRouteParams)));
        });
      };
      const addSectionRoutes = (projectId, sections) => {
        sections.forEach((section) => addLocalizedRoute({
          path: section === 'overview' ? `/wiki/${projectId}` : `/wiki/${projectId}/${section}`,
          component: pageComponent,
          exact: true,
          priority: 10,
          props: {projectId, section},
        }));
      };

      projectCatalog.projects.forEach((project) => {
        [project.routes.project, ...project.aliases].forEach((projectPath) => addLocalizedRoute({
          path: projectPath,
          component: projectComponent,
          exact: true,
          priority: 30,
          props: {projectSlug: project.slug},
        }));
      });

      staffData.staffMembers.forEach((member) => addLocalizedRoute({
        path: `/studio/staff/${member.id}`,
        component: staffComponent,
        exact: true,
        priority: 30,
        props: {memberId: member.id},
      }));

      addEntryRoutes('heavy-machinery', {
        items: heavyManifest.catalog.items.map((entry) => entry.slug),
        blocks: heavyManifest.content.blocks.map((entry) => entry.slug),
        machines: [...data.machines.map((entry) => entry.id), 'reaction_chamber', 'reinforced_induction_anvil'],
        generators: data.generators.map((entry) => entry.id),
        mechanics: data.mechanics.map((entry) => slugify(entry.name)),
        recipes: [
          ...heavyManifest.content.recipes.map((entry) => `crafting-${entry.id}`),
          ...heavyProcessingRecipes.map((entry) => `processing-${entry.id}`),
        ],
      });

      const generatedProjects = [
        {
          id: 'utilitycraft',
          manifest: require(path.join(projectRoot, 'utilitycraft', 'manifest.json')),
          processingRecipes: require(path.join(projectRoot, 'utilitycraft', 'processingRecipes.json')),
          machineFilter: (block) => block.componentKeys?.includes('tag:dorios:machine') || block.id === 'primitive_forge',
          generatorFilter: (block) => block.componentKeys?.includes('tag:dorios:generator'),
          mechanics: ['dorios-energy', 'gas-management', 'machines', 'generators'],
          extraSections: utilityHowToPlaySections,
        },
        {
          id: 'ascendant-technology',
          manifest: require(path.join(projectRoot, 'ascendant-technology', 'manifest.json')),
          processingRecipes: require(path.join(projectRoot, 'ascendant-technology', 'processingRecipes.json')),
          machineFilter: (block) => /\/blocks\/machinery\/machines\//i.test(`/${block.source}`),
          additionalMachineIds: ['mob_magnet'],
          generatorFilter: (block) => /\/blocks\/machinery\/generators\//i.test(`/${block.source}`) || block.id === 'cobble_gen_6',
          mechanics: [
            'dorios-energy',
            'gas-management',
            'superior-machines',
            'absolute-generators',
            'cryogenic-branches',
            'overclock-network',
            'material-replication',
          ],
        },
        ...genericProjectIds
          .filter((id) => !['utilitycraft', 'ascendant-technology'].includes(id))
          .map((id) => ({
            id,
            manifest: require(path.join(projectRoot, id, 'manifest.json')),
          processingRecipes: id === 'smelters'
            ? require(path.join(projectRoot, id, 'furnaceData.generated.json')).processingRecipes
            : [],
            machineFilter: (block) => block.componentKeys?.includes('tag:dorios:machine')
              || (id === 'smelters' && (block.componentKeys?.includes('tag:better_smelters:furnace')
                || block.componentKeys?.includes('better_smelters:furnace')))
              || /\/blocks\/machinery\/machines\//i.test(`/${block.source}`),
            generatorFilter: (block) => block.componentKeys?.includes('tag:dorios:generator')
              || /\/blocks\/machinery\/generators\//i.test(`/${block.source}`),
            mechanics: id === 'trinkets'
              ? ['dedicated-slots', 'attribute-bonuses', 'effects-and-immunities', 'loot-progression']
              : [],
            extraSections: id === 'trinkets' ? ['drops'] : [],
            hiddenSections: id === 'trinkets' ? ['blocks', 'entities'] : [],
          })),
      ];

      generatedProjects.forEach((project) => {
        const allBlocks = project.manifest.content.blocks;
        const machines = allBlocks.filter((block) => project.machineFilter(block)
          || project.additionalMachineIds?.includes(block.id));
        const generators = allBlocks.filter(project.generatorFilter);
        const specializedBlockIds = new Set([
          ...machines.map((block) => block.id),
          ...generators.map((block) => block.id),
        ]);
        const blocks = allBlocks.filter((block) => !specializedBlockIds.has(block.id));
        const sectionVisible = (section) => !project.hiddenSections?.includes(section);
        const entities = sectionVisible('entities') ? publicEntityEntries(project.id, project.manifest) : [];
        const sections = [
          'overview',
          project.manifest.catalog.items.length && project.id !== 'trinkets' && 'items',
          ...(project.id === 'trinkets' ? trinketCategorySections.map(({id}) => id) : []),
          blocks.length && sectionVisible('blocks') && 'blocks',
          machines.length && 'machines',
          generators.length && 'generators',
          entities.length && 'entities',
          (project.manifest.content.recipes.length || project.processingRecipes?.length) && 'recipes',
          project.mechanics.length && 'mechanics',
          ...(project.extraSections ?? []),
          ...(compactGuides[project.id]?.en.pages.map((page, index) =>
            index === 0 ? 'how-to-play' : 'how-to-play/' + page.id) ?? []),
        ].filter(Boolean);
        addSectionRoutes(project.id, sections);
        if (project.id === 'trinkets') {
          trinketCategorySections.forEach(({id, aliases = []}) => aliases.forEach((alias) => addLocalizedRoute({
            path: `/wiki/trinkets/${alias}`,
            component: pageComponent,
            exact: true,
            priority: 10,
            props: {projectId: 'trinkets', section: id},
          })));
        }
        addEntryRoutes(project.id, {
          items: project.manifest.catalog.items.map((entry) => entry.slug),
          blocks: sectionVisible('blocks') ? blocks.map((entry) => entry.slug) : [],
          machines: machines.map((entry) => entry.id),
          generators: generators.map((entry) => entry.id),
          entities: entities.map(entry => entry.slug ?? entry.id),
          recipes: [
            ...project.manifest.content.recipes.map((entry) => `crafting-${entry.id}`),
            ...(project.processingRecipes ?? []).map((entry) => `processing-${entry.id}`),
          ],
          mechanics: project.mechanics,
        });
      });
      await registerRoutes(actions, routes);
    },
  };
};
