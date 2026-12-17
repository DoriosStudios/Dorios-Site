import manifest from './manifest.json';
import {createGeneratedProject} from '../createGeneratedProject';

const project = createGeneratedProject({
  manifest,
  id: "bonsais",
  name: "Bountiful Bonsais",
  repository: undefined,
  overview: {
    description: "Place a Bonsai Pot above a chest or barrel and add soil before planting. Grass and red sand shorten the normal 60-second cycle by 10 seconds for plants that accept the bonus. Use shears to recover the plant and keep its soil for the next planting.",
    heroImage: '/img/addons/bonsais/bonsai_on_barrel_and_chest.jpg',
    heroImageAlt: 'Bonsai Pots on a barrel and a chest',
  },
});

export default project;
