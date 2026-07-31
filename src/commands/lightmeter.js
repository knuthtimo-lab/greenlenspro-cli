const { box, colors } = require('../utils/formatter');

async function lightMeterCommand(luxValue) {
  if (!luxValue) {
    box('💡 GreenLens Light Meter & Room Exposure Guide', [
      `${colors.bright}Light Level Reference (Lux & Foot-Candles):${colors.reset}`,
      ` ☀️ Direct Sunlight:      > 10,000 Lux (1,000+ FC)`,
      ` 🌤️ Bright Indirect:     2,500 - 10,000 Lux (250 - 1,000 FC)`,
      ` 🛋️ Medium Light:        1,000 - 2,500 Lux (100 - 250 FC)`,
      ` 🚪 Low Light:           300 - 1,000 Lux (30 - 100 FC)`,
      ``,
      `${colors.cyan}Usage:${colors.reset} greenlens light-meter <lux-value>`,
      `Example: greenlens light-meter 1500`,
      ``,
      `${colors.lightGreen}📲 For real-time camera sensor light metering, use GreenLens Pro:${colors.reset}`,
      `👉 https://greenlenspro.com`
    ]);
    return;
  }

  const lux = parseInt(luxValue, 10);
  let category = '';
  let suitablePlants = [];

  if (lux >= 2500) {
    category = 'Bright Indirect / Direct Sunlight';
    suitablePlants = ['Fiddle Leaf Fig', 'Succulents', 'Cacti', 'Bird of Paradise'];
  } else if (lux >= 1000) {
    category = 'Medium Indirect Light';
    suitablePlants = ['Monstera Deliciosa', 'Pothos', 'Philodendron', 'Peace Lily'];
  } else if (lux >= 300) {
    category = 'Low Light / Shaded';
    suitablePlants = ['Snake Plant', 'ZZ Plant', 'Cast Iron Plant'];
  } else {
    category = 'Too Dark for Healthy Growth (< 300 Lux)';
    suitablePlants = ['Requires artificial grow light setup'];
  }

  box(`☀️ Light Analysis for ${lux} Lux`, [
    `${colors.bright}Light Category:${colors.reset} ${category}`,
    ``,
    `${colors.lightGreen}Recommended Plants:${colors.reset}`,
    ...suitablePlants.map(p => ` • ${p}`),
    ``,
    `${colors.dim}Calibrate room lighting on GreenLens Pro: https://greenlenspro.com${colors.reset}`
  ]);
}

module.exports = lightMeterCommand;
