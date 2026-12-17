import manifest from './manifest.json';
import {createGeneratedProject} from '../createGeneratedProject';

export default createGeneratedProject({
  manifest,
  id: "cobblestone-generators",
  name: "Cobblestone Generators",
  repository: "https://github.com/DoriosStudios/Cobble-Gens",
  overview: {
    description: "Point the output port at a chest or barrel. Without space to deliver its cobblestone, the generator holds up to 64 blocks for collection with an empty hand. The copper tier makes one block every four seconds. Netherite makes ten every half second.",
    heroImage: "/img/projects/cobblestone-generators/pack_icon.png",
    heroImageAlt: "Cobblestone Generators",
  },
});
