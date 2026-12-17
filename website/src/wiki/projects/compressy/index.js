import manifest from './manifest.json';
import {createGeneratedProject} from '../createGeneratedProject';

export default createGeneratedProject({
  manifest,
  id: "compressy",
  name: "Compressy",
  repository: "https://github.com/DoriosStudios/Compressy",
  overview: {
    description: "Compress nine matching materials in a crafting grid, then unpack them by crafting the compressed block on its own. Most blocks have four compression tiers. Cobblestone reaches nine, storing 387,420,489 cobblestone in its last tier. Paper uses six sheets per ream.",
    heroImage: "/img/wiki/utilitycraft/renders/compressed_blocks/compressed_netherrack.png",
    heroImageAlt: "Compressy",
  },
});
