import manifest from './manifest.json';
import {createGeneratedProject} from '../createGeneratedProject';

export default createGeneratedProject({
  manifest,
  id: "dummy",
  name: "Training Dummy",
  repository: "https://github.com/DoriosStudios/Training-Dummy",
  overview: {
    description: "Strike the dummy to see the damage of each hit credited to a player. The DPS label totals the last 20 game ticks. Craft the settings book with a book and a hay bale to change the precision of floating hits for the whole world, from zero to six decimal places.",
    heroImage: "/img/addons/dummy/MCPEDL.png",
    heroImageAlt: "Training Dummy",
  },
});
