// Snapshot of the released behavior packs, pinned to the commits linked here.
export const miningRoute = '/wiki/mining/';

export const miningPacks = {
  'ascendant-technology': {
    name: 'Ascendant Technology',
    version: 'v0.9.4d-beta',
    source: 'https://github.com/DoriosStudios/Ascendant-Technology/tree/ee59ea8d82c6aac454e491179ee6efc11d3bbf98/BP',
  },
  utilitycraft: {
    name: 'UtilityCraft',
    version: 'v3.6.3',
    source: 'https://github.com/DoriosStudios/UtilityCraft/tree/d02253eab3050842fed440e378ded455292626f8/BP',
  },
  'heavy-machinery': {
    name: 'Heavy Machinery',
    version: 'v0.5.2',
    source: 'https://github.com/DoriosStudios/UtilityCraft-Heavy-Machinery/tree/16fa179325a2705e3d8c94c2fef5efcee0eea241/BP',
  },
};

export const miningDimensions = {
  overworld: {labels: ['Overworld', 'Superfície', 'Superficie'], ticks: [-64, -32, 0, 32, 64]},
  nether: {labels: ['Nether', 'Nether', 'Nether'], ticks: [0, 32, 64, 96, 128]},
  end: {labels: ['The End', 'End', 'El End'], ticks: [0, 20, 40, 60, 80]},
};

function band(min, max, attempts, chance = 1, maxVein = null, dense = false) {
  return {min, max, attempts, chance, maxVein, dense};
}

function sieve(input, tier, chance, requires) {
  return {input, tier, chance, requires};
}

export const miningOres = [
  {
    pack: 'ascendant-technology', id: 'deepslate-titanium-ore', dimension: 'overworld', tool: 'iron',
    names: ['Deepslate Titanium Ore', 'Minério de titânio de ardósia', 'Mena de titanio de pizarra profunda'],
    bands: [band(-64, -48, 8, 1 / 4, 10), band(-48, -32, 8, 1 / 8, 10)],
    sieve: [sieve('deepslate', 4, .1)],
  },
  {
    pack: 'ascendant-technology', id: 'deepslate-tungsten-ore', dimension: 'overworld', tool: 'diamond',
    names: ['Deepslate Tungsten Ore', 'Minério de tungstênio de ardósia', 'Mena de tungsteno de pizarra profunda'],
    bands: [band(48, 52, 12, 1 / 2, 5), band(53, 60, 6, 1 / 8, 5)],
    sieve: [sieve('deepslate', 5, .075)],
  },
  {
    pack: 'ascendant-technology', id: 'deepslate-aetherium-ore', dimension: 'overworld', tool: 'diamond',
    names: ['Deepslate Aetherium Ore', 'Minério de Aetherium de ardósia', 'Mena de Aetherium de pizarra profunda'],
    bands: [
      band(-61, -59, 8, 1 / 48, 3), band(-58, -56, 6, 1 / 48, 3), band(-56, -54, 3, 1 / 48, 3),
      band(-60, -8, 1, 1 / 512, null, true),
    ],
    sieve: [sieve('deepslate', 7, .005), sieve('endStone', 5, .1)],
  },
  {
    pack: 'ascendant-technology', id: 'nether-tungsten-ore', dimension: 'nether', tool: 'iron',
    names: ['Nether Tungsten Ore', 'Minério de tungstênio do Nether', 'Mena de tungsteno del Nether'],
    bands: [band(4, 20, 12, 1 / 2, 5), band(21, 48, 6, 1 / 8, 5), band(72, 95, 6, 1 / 8, 5), band(96, 120, 12, 1 / 2, 5)],
    sieve: [sieve('netherrack', 5, .15)],
  },
  {
    pack: 'ascendant-technology', id: 'end-aetherium-ore', dimension: 'end', tool: 'diamond',
    names: ['End Aetherium Ore', 'Minério de Aetherium do End', 'Mena de Aetherium del End'],
    bands: [band(16, 72, 24), band(8, 48, 1, 1 / 64, null, true)],
    sieve: [sieve('endStone', 5, .1), sieve('deepslate', 7, .005)],
  },
  {
    pack: 'utilitycraft', id: 'lead-ore', tool: 'stone',
    names: ['Lead Ore', 'Minério de chumbo', 'Mena de plomo'],
    sieve: [sieve('gravel', 4, .04)],
  },
  {
    pack: 'utilitycraft', id: 'deepslate-lead-ore', tool: 'stone',
    names: ['Deepslate Lead Ore', 'Minério de chumbo de ardósia', 'Mena de plomo de pizarra profunda'],
    sieve: [sieve('deepslate', 4, .04)],
  },
  {
    pack: 'utilitycraft', sharedWith: 'heavy-machinery', id: 'deepslate-uranium-ore', tool: 'iron',
    names: ['Deepslate Uranium Ore', 'Minério de urânio de ardósia', 'Mena de uranio de pizarra profunda'],
    sieve: [sieve('deepslate', 4, .01, 'heavy-machinery')],
  },
  {
    pack: 'heavy-machinery', id: 'tin_ore', tool: 'stone',
    names: ['Tin Ore', 'Minério de estanho', 'Mena de estaño'],
    sieve: [sieve('gravel', 4, .05)],
  },
  {
    pack: 'heavy-machinery', id: 'deepslate_tin_ore', tool: 'stone',
    names: ['Deepslate Tin Ore', 'Minério de estanho de ardósia', 'Mena de estaño de pizarra profunda'],
    sieve: [sieve('deepslate', 4, .05)],
  },
];

// All snapshot rules have a uniform integer Y distribution. These values
// describe rule origins before the features try to place blocks in the terrain.
export function placementAttemptsByHeight(bands, start, end) {
  return Array.from({length: end - start + 1}, (_, index) => {
    const level = start + index;
    return bands.reduce((sum, {min, max, attempts, chance}) => (
      level >= min && level <= max ? sum + 100 * attempts * chance / (max - min + 1) : sum
    ), 0);
  });
}
