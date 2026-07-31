const careCommand = require('./commands/care');
const diagnoseCommand = require('./commands/diagnose');
const identifyCommand = require('./commands/identify');
const lightMeterCommand = require('./commands/lightmeter');
const plantCatalog = require('./data/plantCatalog.json');

module.exports = {
  care: careCommand,
  diagnose: diagnoseCommand,
  identify: identifyCommand,
  lightMeter: lightMeterCommand,
  plantCatalog,
  website: 'https://greenlenspro.com',
};
