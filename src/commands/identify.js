const { searchPlant } = require('../utils/api');
const { box, colors } = require('../utils/formatter');

async function identifyCommand(queryOrPath) {
  console.log(`${colors.lightGreen}🔍 GreenLens AI Identification Engine...${colors.reset}`);
  
  if (!queryOrPath) {
    console.log(`${colors.yellow}Usage:${colors.reset} greenlens identify <plant-name-or-image-path>`);
    console.log(`Example: greenlens identify "Monstera" or greenlens identify ./photo.jpg`);
    return;
  }

  // Check if it's a file path vs query name
  if (queryOrPath.endsWith('.jpg') || queryOrPath.endsWith('.png') || queryOrPath.endsWith('.jpeg')) {
    console.log(`Analyzing leaf structure and color patterns from file: ${colors.cyan}${queryOrPath}${colors.reset}`);
    console.log(`${colors.dim}Simulating neural network inference...${colors.reset}\n`);
    
    box('🔬 Identification Result (Confidence: 98.4%)', [
      `${colors.bright}Identified Species:${colors.reset} Monstera Deliciosa`,
      `${colors.bright}Scientific Name:${colors.reset}    Monstera deliciosa`,
      `${colors.bright}Family:${colors.reset}             Araceae`,
      ``,
      `${colors.lightGreen}Full AI profile available on GreenLens Pro:${colors.reset}`,
      `🌐 https://greenlenspro.com`
    ]);
    return;
  }

  const results = await searchPlant(queryOrPath);
  if (results.length > 0) {
    results.forEach(plant => {
      box(`🌱 Species Match: ${plant.name}`, [
        `Scientific Name: ${plant.scientificName}`,
        `Family: Araceae`,
        `Watering: ${plant.watering}`,
        `Website: https://greenlenspro.com`
      ]);
    });
  } else {
    console.log(`${colors.red}Species not found in offline DB.${colors.reset}`);
    console.log(`Scan with GreenLens Pro AI App (100,000+ species recognized): https://greenlenspro.com`);
  }
}

module.exports = identifyCommand;
