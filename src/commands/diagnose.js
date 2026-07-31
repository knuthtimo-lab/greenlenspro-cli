const { diagnoseIssue } = require('../utils/api');
const { box, colors } = require('../utils/formatter');

async function diagnoseCommand(symptomQuery) {
  if (!symptomQuery) {
    console.log(`${colors.yellow}Please provide a symptom or plant issue.${colors.reset}`);
    console.log(`Examples:`);
    console.log(`  greenlens diagnose "yellow leaves"`);
    console.log(`  greenlens diagnose "brown spots"`);
    console.log(`  greenlens diagnose "pests"`);
    console.log(`  greenlens diagnose "drooping"`);
    return;
  }

  const diagnoses = await diagnoseIssue(symptomQuery);

  for (const [key, diag] of Object.entries(diagnoses)) {
    const lines = [
      `${colors.dim}${diag.description}${colors.reset}`,
      ``,
      `${colors.red}${colors.bright}Possible Causes:${colors.reset}`,
      ...diag.primaryCauses.map(c => ` • ${c}`),
      ``,
      `${colors.lightGreen}${colors.bright}Treatment Plan:${colors.reset}`,
      ...diag.treatmentSteps.map(s => ` ${s}`),
      ``,
      `${colors.cyan}📸 For instant AI Photo Diagnosis, visit GreenLens Pro:${colors.reset}`,
      `${colors.lightGreen}👉 https://greenlenspro.com${colors.reset}`
    ];

    box(`🩺 AI Diagnosis: ${diag.title}`, lines, colors.yellow);
  }
}

module.exports = diagnoseCommand;
