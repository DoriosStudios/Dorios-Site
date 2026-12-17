import manifest from './manifest.json';
import {createGeneratedProject} from '../createGeneratedProject';

export default createGeneratedProject({
  manifest,
  id: "crops",
  name: "Bountiful Crops",
  repository: "https://github.com/DoriosStudios/Bountiful-Crops",
  overview: {
    description: "Craft a Base Seed with wheat seeds, bone meal and glass. Surround it with eight iron ingots to make Iron Seeds, then plant them on compatible soil. Interact with the ripe plant to harvest and start a new cycle in place. A Fortune tool can increase the harvest.",
    heroImage: "/img/addons/crops/MCPEDL.png",
    heroImageAlt: "Bountiful Crops",
  },
});
