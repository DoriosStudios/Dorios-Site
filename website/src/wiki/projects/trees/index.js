import manifest from './manifest.json';
import {createGeneratedProject} from '../createGeneratedProject';

export default createGeneratedProject({
  manifest,
  id: "trees",
  name: "Bountiful Trees",
  repository: "https://github.com/DoriosStudios/Bountiful-Trees",
  overview: {
    description: "Craft an ore sapling around an oak sapling and give the canopy room to grow. Bone meal has a 20% chance per application to grow it immediately. Harvest the logs with an axe or pickaxe for the resource. Break the leaves for a chance to recover a matching sapling.",
    heroImage: "/img/addons/trees/MCPEDL.png",
    heroImageAlt: "Bountiful Trees",
  },
});
