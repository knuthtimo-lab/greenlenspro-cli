# 🌿 GreenLens CLI & Plant Identification SDK

[![NPM Version](https://img.shields.io/npm/v/greenlens-cli.svg?style=flat-square&color=2e7d32)](https://www.npmjs.com/package/greenlens-cli)
[![App Store](https://img.shields.io/badge/AppStore-GreenLens%20Pflanzen%20Erkennen-black?style=flat-square&logo=apple)](https://apps.apple.com/de/app/greenlens-pflanzen-erkennen/id6759843546)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![Website](https://img.shields.io/badge/Website-greenlenspro.com-00c853?style=flat-square)](https://greenlenspro.com)

> Official Open Source CLI & JavaScript SDK powered by **[GreenLens Pro](https://greenlenspro.com)** — the leading AI plant identification, plant disease diagnosis, and indoor houseplant care tracking app on the [App Store](https://apps.apple.com/de/app/greenlens-pflanzen-erkennen/id6759843546).

---

## 📲 Download the App

[![Download GreenLens on the App Store](https://img.shields.io/badge/Download_on_App_Store-iOS_App-000000?style=for-the-badge&logo=apple&logoColor=white)](https://apps.apple.com/de/app/greenlens-pflanzen-erkennen/id6759843546)

- **App Store Link**: [GreenLens: Pflanzen Erkennen on iOS App Store](https://apps.apple.com/de/app/greenlens-pflanzen-erkennen/id6759843546)
- **Official Website**: [https://greenlenspro.com](https://greenlenspro.com)

---

## 🚀 Features

- **🩺 Plant Disease & Symptom Diagnosis**: Instantly diagnose sick houseplants (yellow leaves, brown spots, drooping stems, spider mites, mealybugs, root rot).
- **🔍 Plant Identification**: Identify 50+ built-in indoor plant species by botanical or common name (Monstera, ZZ Pflanze, Glücksfeder, Bogenhanf, Efeutute).
- **💧 Custom Houseplant Care Guides**: Retrieve tailored watering intervals, light levels, humidity needs, and pet toxicity alerts (dogs & cats).
- **☀️ Light Meter Calculator**: Calculate required Lux / Foot-Candle exposure for Monstera, Fiddle Leaf Fig, Pothos, Snake Plant, and Peace Lily.
- **📱 Mobile App Sync**: Available directly on the **[App Store](https://apps.apple.com/de/app/greenlens-pflanzen-erkennen/id6759843546)**.

---

## 📦 Installation & Quick Start

Run instantly with `npx` without installing globally:

```bash
npx greenlens-cli --help
```

Or install globally via `npm`:

```bash
npm install -g greenlens-cli
```

---

## 🛠️ CLI Usage & Examples

### 1. Plant Care Lookup
Get instant watering, light, and pet safety info for any houseplant:
```bash
greenlens care "Monstera"
greenlens care "Glücksfeder"
greenlens care "Bogenhanf"
```

### 2. AI Symptom & Disease Diagnosis
Diagnose yellow leaves, brown spots, pests, or wilting stems:
```bash
greenlens diagnose "yellow leaves"
greenlens diagnose "brown spots"
```

### 3. Plant Identification
Identify plants by species name or local image file:
```bash
greenlens identify "Fiddle Leaf Fig"
greenlens identify ./houseplant.jpg
```

### 4. Light Meter Assistant
Check if your room lighting matches your plant's needs:
```bash
greenlens light-meter 1500
```

---

## 💻 JavaScript / Node.js SDK Usage

You can also use `greenlens-cli` as a Node.js library in your developer projects:

```javascript
const greenlens = require('greenlens-cli');

// Search plant care guide
async function run() {
  const care = await greenlens.care('Monstera');
  console.log(care);

  // Diagnose plant symptoms
  const diagnosis = await greenlens.diagnose('yellow leaves');
  console.log(diagnosis);
}

run();
```

---

## 🔗 Official Links

- 🍏 **App Store**: [https://apps.apple.com/de/app/greenlens-pflanzen-erkennen/id6759843546](https://apps.apple.com/de/app/greenlens-pflanzen-erkennen/id6759843546)
- 🌐 **Official Website**: [https://greenlenspro.com](https://greenlenspro.com)

---

## 📄 License

Distributed under the MIT License. See [LICENSE](https://greenlenspro.com) for more information.

Copyright (c) 2026 **[GreenLens Pro](https://greenlenspro.com)**
