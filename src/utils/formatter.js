// Terminal ANSI color and box formatting utilities for GreenLens CLI

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  lightGreen: '\x1b[92m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  magenta: '\x1b[35m',
  red: '\x1b[31m',
  white: '\x1b[37m',
  bgGreen: '\x1b[42m\x1b[30m',
  bgDark: '\x1b[40m',
};

function banner() {
  console.log(`
${colors.lightGreen}${colors.bright}🌿 GreenLens Pro CLI v1.0.0${colors.reset}
${colors.dim}AI Plant Identification, Disease Diagnosis & Care Guide${colors.reset}
${colors.cyan}🌐 Website:  https://greenlenspro.com${colors.reset}
${colors.magenta}📲 App Store: https://apps.apple.com/de/app/greenlens-pflanzen-erkennen/id6759843546${colors.reset}
${'─'.repeat(60)}
`);
}

function box(title, contentArray, color = colors.lightGreen) {
  const lineChar = '─';
  const width = 60;
  console.log(`\n${color}┌─ ${colors.bright}${title} ${color}${lineChar.repeat(Math.max(0, width - title.length - 5))}┐${colors.reset}`);
  
  contentArray.forEach(line => {
    console.log(`${color}│${colors.reset} ${line}`);
  });
  
  console.log(`${color}└${lineChar.repeat(width - 1)}┘${colors.reset}`);
}

function footer() {
  console.log(`
${colors.dim}${'─'.repeat(60)}${colors.reset}
${colors.yellow}💡 Want instant AI photo diagnosis & light meter on your iPhone?${colors.reset}
${colors.green}${colors.bright}👉 App Store: https://apps.apple.com/de/app/greenlens-pflanzen-erkennen/id6759843546${colors.reset}
${colors.cyan}🌐 Web App:   https://greenlenspro.com${colors.reset}
`);
}

module.exports = {
  colors,
  banner,
  box,
  footer,
};
