// API Client helper for GreenLens Pro backend services
const catalog = require('../data/plantCatalog.json');

async function searchPlant(query) {
  if (!query) return catalog.plants;
  
  const q = query.toLowerCase();
  return catalog.plants.filter(p => 
    p.name.toLowerCase().includes(q) ||
    p.scientificName.toLowerCase().includes(q) ||
    p.commonNames.some(cn => cn.toLowerCase().includes(q))
  );
}

async function diagnoseIssue(symptomQuery) {
  if (!symptomQuery) return catalog.diagnoses;

  const sq = symptomQuery.toLowerCase().replace(/[\s-]/g, '_');
  
  // Check exact key match
  for (const [key, diag] of Object.entries(catalog.diagnoses)) {
    if (sq.includes(key) || key.includes(sq)) {
      return { [key]: diag };
    }
  }

  // Check matching symptoms in catalog
  const matches = {};
  for (const [key, diag] of Object.entries(catalog.diagnoses)) {
    if (
      diag.title.toLowerCase().includes(symptomQuery.toLowerCase()) ||
      diag.description.toLowerCase().includes(symptomQuery.toLowerCase()) ||
      diag.primaryCauses.some(c => c.toLowerCase().includes(symptomQuery.toLowerCase()))
    ) {
      matches[key] = diag;
    }
  }

  if (Object.keys(matches).length > 0) {
    return matches;
  }

  // Fallback to yellow_leaves diagnosis if unknown query
  return catalog.diagnoses;
}

module.exports = {
  searchPlant,
  diagnoseIssue,
};
