#!/usr/bin/env node

const { banner, footer, colors } = require('../src/utils/formatter');
const careCommand = require('../src/commands/care');
const diagnoseCommand = require('../src/commands/diagnose');
const identifyCommand = require('../src/commands/identify');
const lightMeterCommand = require('../src/commands/lightmeter');

const args = process.argv.slice(2);
// GitHub Actions exposes action inputs as INPUT_<NAME> environment variables.
// Command-line arguments take precedence so local CLI usage remains unchanged.
const command = args[0] || process.env.INPUT_COMMAND;
const param = args.slice(1).join(' ') || process.env.INPUT_QUERY;

async function main() {
  banner();

  switch (command) {
    case 'care':
      await careCommand(param);
      break;

    case 'diagnose':
    case 'diag':
      await diagnoseCommand(param);
      break;

    case 'identify':
    case 'scan':
    case 'id':
      await identifyCommand(param);
      break;

    case 'light-meter':
    case 'light':
    case 'lux':
      await lightMeterCommand(param);
      break;

    case 'help':
    case '--help':
    case '-h':
    default:
      console.log(`${colors.bright}Usage:${colors.reset}`);
      console.log(`  greenlens <command> [options]`);
      console.log(``);
      console.log(`${colors.bright}Commands:${colors.reset}`);
      console.log(`  ${colors.lightGreen}identify <name|image>${colors.reset}   Identify houseplant species`);
      console.log(`  ${colors.yellow}diagnose <symptom>${colors.reset}       Diagnose plant disease (yellow leaves, pests, spots)`);
      console.log(`  ${colors.cyan}care <plant-name>${colors.reset}        Get watering, light, and humidity care instructions`);
      console.log(`  ${colors.magenta}light-meter <lux>${colors.reset}       Check light requirements & exposure for houseplants`);
      console.log(``);
      console.log(`${colors.bright}Examples:${colors.reset}`);
      console.log(`  npx greenlens care "Monstera"`);
      console.log(`  npx greenlens diagnose "yellow leaves"`);
      console.log(`  npx greenlens light-meter 1500`);
      break;
  }

  footer();
}

main().catch(err => {
  console.error('Error running GreenLens CLI:', err);
  process.exit(1);
});
