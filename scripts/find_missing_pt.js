const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'householdTemplates.ts'), 'utf8');
const pt = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'householdTemplatesPt.ts'), 'utf8');

// Extract all subtask titles from templates (uses double quotes)
const titles = new Set();
const titleRe = /title:\s*"((?:[^"\\]|\\.)*)"/g;
let m;
while ((m = titleRe.exec(src)) !== null) titles.add(m[1]);

// Extract all descriptions
const descs = new Set();
const descRe = /description:\s*"((?:[^"\\]|\\.)*)"/g;
while ((m = descRe.exec(src)) !== null) {
  if (m[1].length > 15) descs.add(m[1]);
}

// Parse existing PT translations using the same approach as merge script
function extractKeys(source, varName) {
  const keys = new Set();
  const startMarker = `export const ${varName}`;
  const startIdx = source.indexOf(startMarker);
  if (startIdx === -1) return keys;

  // Find the next export const or end of file to delimit
  const nextExport = source.indexOf('export const', startIdx + startMarker.length);
  const section = nextExport > 0 ? source.substring(startIdx, nextExport) : source.substring(startIdx);

  // Extract keys (line that ends with : followed by next line with value)
  const keyRe = /^\s+'((?:[^'\\]|\\.)*)'\s*:\s*$/gm;
  while ((m = keyRe.exec(section)) !== null) {
    keys.add(m[1].replace(/\\'/g, "'"));
  }
  return keys;
}

const ptTitles = extractKeys(pt, 'SUBTASK_TITLES_PT');
const ptDescs = extractKeys(pt, 'SUBTASK_DESCRIPTIONS_PT');

const missingTitles = [...titles].filter(t => !ptTitles.has(t));
const missingDescs = [...descs].filter(d => !ptDescs.has(d));

console.log(`Total titles: ${titles.size}, translated: ${ptTitles.size}, missing: ${missingTitles.length}`);
console.log(`Total descs: ${descs.size}, translated: ${ptDescs.size}, missing: ${missingDescs.length}`);

// Write missing to JSON files
fs.writeFileSync(path.join(__dirname, 'still_missing_titles.json'), JSON.stringify(missingTitles, null, 2));
fs.writeFileSync(path.join(__dirname, 'still_missing_descs.json'), JSON.stringify(missingDescs, null, 2));

// Also write a combined file grouped by what they are for easier translation
// Show first 10 of each to verify
console.log('\nFirst 10 missing titles:');
missingTitles.slice(0, 10).forEach(t => console.log(`  "${t}"`));
console.log('\nFirst 10 missing descs:');
missingDescs.slice(0, 10).forEach(d => console.log(`  "${d.substring(0, 80)}..."`));
