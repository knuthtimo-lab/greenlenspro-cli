# GreenLens Pro CLI

Fast, offline houseplant guidance for your terminal. Look up care requirements, diagnose common symptoms, match plant names, and assess room light in seconds.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![GreenLens Pro](https://img.shields.io/badge/GreenLens%20Pro-Website-2e7d32?style=flat-square)](https://greenlenspro.com)
[![App Store](https://img.shields.io/badge/App%20Store-Download-black?style=flat-square&logo=apple)](https://apps.apple.com/de/app/greenlens-pflanzen-erkennen/id6759843546)

## What it does

- Looks up watering, light, humidity, and pet-toxicity guidance for 42 common houseplants.
- Diagnoses four frequent problems: yellow leaves, brown spots, pests, and drooping growth.
- Matches common and scientific plant names.
- Interprets a room-light reading in lux and suggests suitable plant types.

The CLI runs entirely from its included catalog. For camera-based identification and in-app tracking, visit [GreenLens Pro](https://greenlenspro.com).

## Install

Run a command without installing anything:

```bash
npx --package=greenlenspro-cli greenlens --help
```

Or install it globally:

```bash
npm install --global greenlenspro-cli
```

## Quick start

```bash
# Care requirements for a plant
greenlens care "Monstera"

# Common causes and next steps for a symptom
greenlens diagnose "yellow leaves"

# Find a plant by common or scientific name
greenlens identify "Zamioculcas zamiifolia"

# Interpret a measured light level
greenlens light-meter 1500
```

## Commands

| Command | What you get | Example |
| --- | --- | --- |
| `care <plant>` | Light, watering, humidity, and toxicity guidance | `greenlens care "Pothos"` |
| `diagnose <symptom>` | Likely causes and treatment steps | `greenlens diagnose "brown spots"` |
| `identify <name>` | Matching catalog entries and basic care details | `greenlens identify "Fiddle Leaf Fig"` |
| `light-meter <lux>` | Light category and suitable plant suggestions | `greenlens light-meter 1500` |

Aliases are available for faster use: `diag`, `scan`, `id`, `light`, and `lux`.

> Image paths are accepted by `identify`, but the current release returns a demonstration result rather than analysing image pixels. Use the GreenLens Pro app for camera-based identification.

## Use as a Node.js module

```js
const greenlens = require('greenlenspro-cli');

await greenlens.care('Monstera');
await greenlens.diagnose('yellow leaves');
await greenlens.lightMeter(1500);
```

The command functions write formatted guidance to standard output. The exported `plantCatalog` is also available when you need the bundled data directly.

## GitHub Action

Use the action in a workflow to print care guidance, diagnosis steps, identification matches, or a light assessment to the job log:

```yaml
- name: Check a Monstera care guide
  uses: knuthtimo-lab/greenlenspro-cli@v1
  with:
    command: care
    query: Monstera
```

Available `command` values are `care`, `diagnose`, `identify`, and `light-meter`. The result is written to the workflow log.

## Links

- [GreenLens Pro website](https://greenlenspro.com)
- [Download the iOS app](https://apps.apple.com/de/app/greenlens-pflanzen-erkennen/id6759843546)

## Explore GreenLens

Find the right GreenLens experience in your language:

| Language | Identify plants | Plant care | Diagnose plant diseases |
| --- | --- | --- | --- |
| Deutsch | [Pflanzen erkennen](https://greenlenspro.com/pflanzen-erkennen-app) | [Pflanzenpflege-App](https://greenlenspro.com/pflanzen-pflege-app) | [Pflanzenkrankheiten erkennen](https://greenlenspro.com/pflanzen-krankheiten-erkennen) |
| English | [Plant identifier app](https://greenlenspro.com/plant-identifier-app) | [Plant care app](https://greenlenspro.com/plant-care-app) | [Plant disease identifier](https://greenlenspro.com/plant-disease-identifier) |
| Español | [Identificador de plantas](https://greenlenspro.com/es/identificador-de-plantas) | [App para cuidar plantas](https://greenlenspro.com/es/app-para-cuidar-plantas) | [Diagnosticar enfermedades de plantas](https://greenlenspro.com/es/diagnosticar-enfermedades-plantas) |

## License

MIT. See [LICENSE](LICENSE).
