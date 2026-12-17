import manifest from './manifest.json';
import {createGeneratedProject} from '../createGeneratedProject';

export default createGeneratedProject({
  manifest,
  id: "lamps",
  name: "Redstone Lamps Plus",
  repository: undefined,
  overview: {
    description: "Wire a lamp to a lever for steady light or a button for a pulse. The colored lamp follows the circuit as the signal changes. On compatible devices, Vibrant Visuals and RTX provide additional lighting effects for the same lamp.",
    heroImage: "/img/addons/lamps/MCPEDL.png",
    heroImageAlt: "Redstone Lamps Plus",
  },
});
