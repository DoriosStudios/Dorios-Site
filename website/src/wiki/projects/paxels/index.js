import manifest from './manifest.json';
import {createGeneratedProject} from '../createGeneratedProject';
import toolProfiles from './toolProfiles.json';
export default createGeneratedProject({
  manifest,
  id: "paxels",
  name: "Paxels & AIOTs",
  repository: "https://github.com/DoriosStudios/Paxels-and-AIOTs",
  itemProfiles: toolProfiles,
  overview: {
    description: "Combine a pickaxe, shovel and axe into a Paxel, then add a sword and hoe to make an AIOT of the same material. Use the AIOT while standing to till soil and harvest supported crops in a 3×3 area. Sneak to turn eligible soil into paths over the same area.",
    heroImage: "/img/projects/paxels/pack_icon.png",
    heroImageAlt: "Paxels & AIOTs",
  },
});
