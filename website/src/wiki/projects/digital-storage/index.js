import manifest from './manifest.json';
import {createGeneratedProject} from '../createGeneratedProject';
import dependency0 from '../utilitycraft';
import documentationProfiles from './documentationProfiles.generated.json';
import {itemGuideProfiles} from '../../../i18n/wikiItemGuides';
import {digitalStorageBlockProfiles} from '../../../i18n/wikiDigitalStorageBlocks';

const panelDescriptions = {
  'utilitycraft:wireless_panel_off': 'Use the panel on an online Storage Center to pair it. The linked panel opens the network inventory while its Storage Center is online.',
  'utilitycraft:wireless_panel_on': 'Paired Wireless Panel. It opens the network inventory while the linked Storage Center is online. Use it on the same center to unlink it.',
  'utilitycraft:wireless_crafting_panel_off': 'Use the crafting panel on an online Storage Center to pair it with the network and access its inventory and crafting grid.',
  'utilitycraft:wireless_crafting_panel_on': 'Paired Wireless Crafting Panel. It opens the network inventory and crafting grid while the linked Storage Center is online.',
  'utilitycraft:storage_filler': 'Internal interface item that fills unused storage menu slots.',
};

const guides = itemGuideProfiles('digital-storage');
const itemProfiles = Object.fromEntries(Object.entries(documentationProfiles.items).map(([id, profile]) =>
  [id, {
    ...profile,
    ...(panelDescriptions[id] ? {description: panelDescriptions[id]} : {}),
    documentation: {...profile.documentation, ...guides[id]?.documentation},
  }]));

const project = createGeneratedProject({
  manifest,
  id: "digital-storage",
  name: "Digital Storage",
  repository: "https://github.com/DoriosStudios/UtilityCraft-Digital-Storage",
  dependencyProjects: [dependency0],
  itemProfiles,
  blockProfiles: digitalStorageBlockProfiles,
  machineProfiles: Object.fromEntries(Object.entries(digitalStorageBlockProfiles).map(([id, profile]) =>
    [id, {...profile, howItWorks: []}])),
  machineFilter: (block) => block.componentKeys?.includes('tag:dorios:machine'),
  overview: {
    eyebrow: 'Storage networks',
    description: "Keep your Storage Center online to deposit and retrieve items through a paired wireless panel. Its base range is 64 blocks from the center. Each of up to eight Range Upgrades adds 128 blocks. A Dimensional Range Upgrade also allows access from other dimensions.",
    stepsTitle: 'Set up a storage network',
    steps: [
      {title: 'Install storage cells', copy: 'Use Storage Cells to add capacity to the network. The item catalog lists each cell with its own capacity and recipe.'},
      {title: 'Access the network', copy: 'Open the network inventory at a Storage Terminal or pair a wireless panel with an online Storage Center.'},
      {title: 'Automate item transfer', copy: 'Use importers and exporters to move items between the network and other inventories.'},
    ],
  },
});

export default project;
