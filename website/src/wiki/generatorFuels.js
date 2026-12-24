// Values mirror the add-ons' built-in fuel tables. Cross-pack registrations can add or replace solid fuels.
const solidFuels = [
  ['Coal or Charcoal', 8000],
  ['Coal or Charcoal Block', 80000],
  ['Compressed Coal or Charcoal Block', 800000],
  ['Double-compressed Coal or Charcoal Block', 8000000],
  ['Triple-compressed Coal or Charcoal Block', 80000000],
  ['Quadruple-compressed Coal or Charcoal Block', 800000000],
  ['Compressed Wood', 15000],
  ['Double-compressed Wood', 150000],
  ['Triple-compressed Wood', 1500000],
  ['Quadruple-compressed Wood', 15000000],
  ['Bundle of Blaze Rods', 108000],
  ['Lava Ball', 100000],
  ['Dried Kelp Block', 20000],
  ['Blaze Rod', 12000],
  ['Boats', 6000],
  ['Chests', 3000],
  ['Planks, stairs, fences, logs, wood, stems, hyphae or banners', 1500],
  ['Wooden tools or doors', 1000],
  ['Ladders', 750],
  ['Sticks, saplings, buttons or leaves', 500],
  ['Scaffolding', 250],
];

const solidFuelTable = (multiplier = 1) => ({
  headers: ['Fuel', 'Energy (DE/item)'],
  rows: solidFuels.map(([name, energy]) => [name, energy * multiplier]),
});

const coolants = [
  ['Water', 0.5, 'UtilityCraft', 'Steam'],
  ['Saline Coolant', 1, 'Heavy Machinery', 'Heated Saline Coolant Gas'],
  ['Heavy Water', 2, 'Heavy Machinery', 'Steam'],
  ['Cryofluid', 2.5, 'Ascendant Technology', 'Heated Saline Coolant Gas'],
];

const fuelProfiles = {
  gas_generator: {
    steps: [
      'Use an Electrolyzer to turn water into hydrogen and oxygen. Route the two gases separately and store or dispose of the oxygen to keep production running.',
      'Use hydrogen directly, or feed 125 mB of hydrogen and 4 Charcoal Dust into a Chemical Converter to make 125 mB of methane. Leave its liquid input empty.',
      'Connect a Gas Pipe to the generator and select Gas Fuel for that face in Gas I/O. Connect an energy cable or a machine to draw power. Generation starts automatically.',
      'The tank holds one gas at a time. Empty it before switching fuels. If the display says Invalid Fuel, check which gas reached the tank. If it says Energy Full, draw power from the buffer.',
    ],
    tables: [{
      headers: ['Fuel', 'Energy (DE/mB)', 'Share of tier output'],
      rows: [['Hydrogen', 560, '50%'], ['Methane', 1536, '100%']],
    }],
  },
  furnator: {
    steps: ['Place solid fuel in the fuel slot or configure an item input face. The values are the total energy per item. Other add-ons can register additional fuels or change these defaults.'],
    tables: [solidFuelTable()],
  },
  magmator: {
    steps: ['Fill the liquid tank with lava or connect a Liquid Pipe to a fuel input face. One bucket holds 1,000 mB.'],
    tables: [{headers: ['Fuel', 'Energy (DE/mB)'], rows: [['Lava', 100]]}],
  },
  thermo_generator: {
    steps: [
      'Place the generator directly above one of the heat sources below and feed coolant into its liquid tank. The block underneath determines the output multiplier. Coolant efficiency determines how much liquid is used.',
    ],
    tables: [
      {
        headers: ['Heat source', 'Share of tier output'],
        rows: [
          ['Blaze Core', '150%'], ['Lava', '100%'], ['Soul fire, soul torch or soul campfire', '75%'],
          ['Fire, campfire or magma block', '50%'], ['Torch', '25%'],
        ],
      },
      {
        headers: ['Coolant', 'Coolant efficiency', 'Provided by'],
        rows: coolants.map(([name, efficiency, addon]) => [name, efficiency, addon]),
      },
    ],
  },
  'gas-turbine': {
    steps: [
      'Build a closed bronze multiblock at least 5 × 4 × 5 with a Gas Port and an Energy Port. Put an Energy Cell in an interior corner and leave the rest of the chamber clear. Activate the controller with a wrench.',
      'Connect a gas supply to a Gas Port set to Gas Intake. A Thermal Reactor can supply steam from water or heavy water, or heated saline coolant gas from saline coolant or compatible cryofluid.',
      'Set a positive flow rate in Control and press Power. Export energy through an Energy Port. To switch fuels, empty the tank using a Gas Port set to Drain Gas.',
    ],
    tables: [{
      headers: ['Fuel', 'Energy (DE/mB)', 'Rotor impulse', 'Max flow at minimum size (mB/t)'],
      rows: [['Steam', 256, 1, 4.5], ['Heated Saline Coolant Gas', 512, 1.25, 3.6]],
    }],
  },
  'combustion-chamber': {
    steps: ['Insert solid fuel through an Item Port or in the Fuel tab. Set the burn rate in Control and press Power. The chamber uses the Furnator registry and produces 1.25 times its energy per item.'],
    tables: [solidFuelTable(1.25)],
  },
  'thermal-reactor': {
    steps: ['Supply lava and coolant through their configured Fluid Ports. Export the recovered gas through a Gas Port to keep cooling active. Energy per mB of lava varies with reactor temperature.'],
    tables: [
      {headers: ['Fuel', 'Base energy before efficiency (DE/mB)'], rows: [['Lava', 1500]]},
      {
        headers: ['Coolant', 'Coolant efficiency', 'Recovered gas'],
        rows: coolants.map(([name, efficiency, , gas]) => [name, efficiency, gas]),
      },
    ],
  },
  'nuclear-reactor': {
    steps: ['Load fuel rods through an Item Port or in the fuel slot. Supply coolant of tier 2 or higher and provide an outlet for waste gas. Energy output per fuel unit depends on temperature and rod control.'],
    tables: [{
      headers: ['Fuel', 'Fuel units per rod (FU)'],
      rows: [['Uranium Rod', 250], ['Enriched Uranium Rod', 1000]],
    }],
  },
};

function generatorFuelProfile(projectId, slug) {
  if (projectId === 'heavy-machinery' && Object.hasOwn(fuelProfiles, slug) && slug.includes('-')) {
    return fuelProfiles[slug];
  }
  if (projectId === 'utilitycraft') {
    const family = /^(?:basic|advanced|expert|ultimate)_(gas_generator|furnator|magmator|thermo_generator)$/.exec(slug)?.[1];
    return fuelProfiles[family];
  }
  if (projectId === 'ascendant-technology') {
    const family = /^absolute_(furnator|magmator|thermo_generator)$/.exec(slug)?.[1];
    return fuelProfiles[family];
  }
  return undefined;
}

module.exports = {generatorFuelProfile};
