import manifest from './manifest.json';
import {createGeneratedProject} from '../createGeneratedProject';

export default createGeneratedProject({
  manifest,
  id: "pillars",
  name: "Effect Pillars",
  repository: "https://github.com/DoriosStudios/Effect-Pillars",
  overview: {
    description: "Stack the base, level block, range block and effect block in that order. Interact with the top block to switch the pillar on. Iron gives a radius of 25 blocks and a Nether Star extends it to 250. With a Levitation pillar, sneak inside its radius to rise.",
    heroImage: "/img/addons/pillars/MCPEDL.png",
    heroImageAlt: "Effect Pillars",
  },
});
