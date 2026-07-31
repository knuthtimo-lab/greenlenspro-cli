const { searchPlant } = require('../utils/api');
const { box, colors } = require('../utils/formatter');

async function careCommand(plantQuery) {
  if (!plantQuery) {
    console.log(`${colors.yellow}Please specify a plant name. Example:${colors.reset} greenlens care "Monstera"`);
    return;
  }

  const results = await searchPlant(plantQuery);

  if (results.length === 0) {
    console.log(`${colors.red}No exact plant found for "${plantQuery}".${colors.reset}`);
    console.log(`Try searching for Monstera, Fiddle Leaf Fig, Pothos, Snake Plant, or Peace Lily.`);
    console.log(`For 10,000+ plant species, try GreenLens Pro: ${colors.lightGreen}https://greenlenspro.com${colors.reset}`);
    return;
  }

  results.forEach(plant => {
    const lines = [
      `${colors.bright}Scientific Name:${colors.reset} ${plant.scientificName}`,
      `${colors.bright}Common Names:${colors.reset}    ${plant.commonNames.join(', ')}`,
      ``,
      `${colors.lightGreen}☀️ Light Requirements:${colors.reset} ${plant.light}`,
      `${colors.cyan}💧 Watering Routine:${colors.reset}  ${plant.watering}`,
      `${colors.magenta}🌫️ Humidity:${colors.reset}          ${plant.humidity}`,
      `${colors.yellow}⚠️ Toxicity:${colors.reset}          ${plant.toxicity}`,
      ``,
      `${colors.dim}Get full AI Care Plan on GreenLens Pro: https://greenlenspro.com${colors.reset}`
    ];

    box(`🌿 Care Guide: ${plant.name}`, lines);
  });
}

module.exports = careCommand;
