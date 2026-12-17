import manifest from './manifest.json';
import {createGeneratedProject} from '../createGeneratedProject';

export default createGeneratedProject({
  manifest,
  id: "basics",
  name: "Dorios' Basics",
  repository: "https://github.com/DoriosStudios/Dorios-Basics",
  overview: {
    description: "Sneak and use a hammer on dirt or grass to collect loose material. Break cobblestone, gravel and dirt with the hammer to work through the chain to sand. A crucible over a heat source melts four cobblestone into a bucket of lava.",
    heroImage: "/img/projects/basics/pack_icon.png",
    heroImageAlt: "Dorios' Basics",
  },
});
