import manifest from './manifest.json';
import {createGeneratedProject} from '../createGeneratedProject';
import dependency0 from '../utilitycraft';

// Channel pairs and independent progress follow the add-on's complex_machine component.
const processes = {
  crusher: {
    description: 'Crushes compatible materials in independently progressing channels. Distribute stacks across the inputs to run multiple crushing recipes at once.',
    input: 'Registered crushing ingredients',
  },
  electro_press: {
    description: 'Runs pressing recipes in parallel. Each input has its own progress indicator and matching output slot.',
    input: 'Registered pressing ingredients',
  },
  incinerator: {
    description: 'Smelts compatible inputs in parallel using Dorios Energy. Each input has a dedicated output, so different recipes can run side by side.',
    input: 'Registered smelting ingredients',
  },
};
const machineProfiles = {};
for (const [tier, channels] of Object.entries({basic: 3, advanced: 5, expert: 7, ultimate: 9})) {
  for (const [type, process] of Object.entries(processes)) {
    machineProfiles[`${tier}_${type}`] = {
      ...process,
      category: 'Processing',
      output: 'Recipe product in each corresponding output slot',
      specifications: [['Parallel channels', String(channels)]],
      howItWorks: [
        'Connect a Dorios Energy supply and load one or more input slots with compatible ingredients.',
        'Put ingredients in separate input slots to run several batches at once. Each slot sends its product to its paired output.',
        'Set faces for item input and output when connecting transport. A different item or a full stack in a paired output can stop that channel.',
      ],
    };
  }
}

const project = createGeneratedProject({
  manifest,
  id: "tiered-machinery",
  name: "Tiered Machinery",
  repository: "https://github.com/DoriosStudios/UtilityCraft-Tiered-Machinery",
  dependencyProjects: [dependency0],
  machineProfiles,
  machineFilter: (block) => block.componentKeys?.includes('tag:dorios:machine'),
  overview: {
    eyebrow: 'Parallel processing',
    description: "Crushers, Electro Presses and Incinerators can process several inputs in parallel. The Basic tier has three input/output pairs, Advanced has five, Expert has seven and Ultimate has nine. Each pair tracks its own recipe progress and draws from the same energy supply.",
    stepsTitle: 'Set up parallel production',
    steps: [
      {title: 'Choose a recipe', copy: 'Use a Crusher for crushing recipes, an Electro Press for pressing recipes and an Incinerator for furnace recipes.'},
      {title: 'Load the input channels', copy: 'Put ingredients in separate input slots to run several batches at once. Each slot sends its product to its paired output.'},
      {title: 'Keep the outputs clear', copy: 'Set faces for item input and output when connecting transport. A different item or a full stack in a paired output can stop that channel.'},
    ],
  },
});

export default project;
