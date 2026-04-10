#!/usr/bin/env node
/**
 * Merge all PT translation sources into householdTemplatesPt.ts
 *
 * Sources:
 *   - Existing translations in householdTemplatesPt.ts (parsed at runtime)
 *   - scripts/pt_title_translations.js        (new subtask title translations)
 *   - scripts/pt_desc_translations_c1_c6.js   (new description translations)
 *   - scripts/pt_desc_translations_c4_c12.js  (new description translations)
 *   - scripts/pt_desc_translations_c13_c38.js (new description translations)
 *
 * Strategy:
 *   1. Extract ALL English subtask titles and descriptions from householdTemplates.ts
 *   2. Collect existing PT translations from householdTemplatesPt.ts
 *   3. Merge new translations (new wins on conflict)
 *   4. Only keep translations whose English key actually exists in templates
 *   5. Regenerate the SUBTASK_TITLES_PT and SUBTASK_DESCRIPTIONS_PT sections
 */

const fs = require('fs');
const path = require('path');

// ── 1. Parse householdTemplates.ts to get all English keys ──

const templatesPath = path.join(__dirname, '..', 'src', 'data', 'householdTemplates.ts');
const templatesSource = fs.readFileSync(templatesPath, 'utf8');

// Extract all subtask titles
const allTitles = new Set();
const titleRegex = /title:\s*['"`](.*?)['"`]/g;
let m;
while ((m = titleRegex.exec(templatesSource)) !== null) {
  allTitles.add(m[1]);
}

// Extract all subtask descriptions
const allDescs = new Set();
const descRegex = /description:\s*['"`](.*?)['"`]/g;
while ((m = descRegex.exec(templatesSource)) !== null) {
  // Skip very short ones that might be task-level descriptions
  if (m[1].length > 10) {
    allDescs.add(m[1]);
  }
}

console.log(`Templates: ${allTitles.size} unique titles, ${allDescs.size} unique descriptions`);

// ── 2. Parse existing PT translations from householdTemplatesPt.ts ──

const ptPath = path.join(__dirname, '..', 'src', 'data', 'householdTemplatesPt.ts');
const ptSource = fs.readFileSync(ptPath, 'utf8');

function extractTsMap(source, varName) {
  const map = {};
  // Find the section for this variable
  const startMarker = `export const ${varName}: Record<string, string> = {`;
  const startIdx = source.indexOf(startMarker);
  if (startIdx === -1) {
    console.error(`Could not find ${varName} in PT file`);
    return map;
  }

  // Find matching closing brace
  let depth = 0;
  let inString = false;
  let stringChar = '';
  let escaped = false;
  let sectionStart = source.indexOf('{', startIdx);

  for (let i = sectionStart; i < source.length; i++) {
    const ch = source[i];
    if (escaped) { escaped = false; continue; }
    if (ch === '\\') { escaped = true; continue; }
    if (inString) {
      if (ch === stringChar) inString = false;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      inString = true;
      stringChar = ch;
      continue;
    }
    if (ch === '{') depth++;
    if (ch === '}') {
      depth--;
      if (depth === 0) {
        const section = source.substring(sectionStart, i + 1);
        // Use a simple regex to extract key-value pairs
        // Matches 'key': 'value' or "key": "value" patterns across lines
        const pairRegex = /(['"`])((?:(?!\1)[^\\]|\\.)*)(\1)\s*:\s*\n?\s*(['"`])((?:(?!\4)[^\\]|\\.)*)(\4)/g;
        let pm;
        while ((pm = pairRegex.exec(section)) !== null) {
          const key = pm[2].replace(/\\'/g, "'").replace(/\\"/g, '"');
          const val = pm[5].replace(/\\'/g, "'").replace(/\\"/g, '"');
          map[key] = val;
        }
        break;
      }
    }
  }

  return map;
}

const existingTitles = extractTsMap(ptSource, 'SUBTASK_TITLES_PT');
const existingDescs = extractTsMap(ptSource, 'SUBTASK_DESCRIPTIONS_PT');

console.log(`Existing translations: ${Object.keys(existingTitles).length} titles, ${Object.keys(existingDescs).length} descriptions`);

// ── 3. Load new translations from script files (parse as text to avoid escaping issues) ──

function parseJsTranslationFile(filePath) {
  const src = fs.readFileSync(filePath, 'utf8');
  const map = {};
  // Match patterns like:  'key': \n    'value',  or  "key": \n    "value",
  const pairRegex = /(['"])((?:(?!\1)[^\\]|\\.)*)(\1)\s*:\s*\n?\s*(['"])((?:(?!\4)[^\\]|\\.)*)(\4)/g;
  let pm;
  while ((pm = pairRegex.exec(src)) !== null) {
    const key = pm[2].replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    const val = pm[5].replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    map[key] = val;
  }
  return map;
}

const newTitles = parseJsTranslationFile(path.join(__dirname, 'pt_title_translations.js'));
const newDescsC1 = parseJsTranslationFile(path.join(__dirname, 'pt_desc_translations_c1_c6.js'));
const newDescsC4 = parseJsTranslationFile(path.join(__dirname, 'pt_desc_translations_c4_c12.js'));
const newDescsC13 = parseJsTranslationFile(path.join(__dirname, 'pt_desc_translations_c13_c38.js'));

console.log(`New title translations: ${Object.keys(newTitles).length}`);
console.log(`New desc translations: C1-6=${Object.keys(newDescsC1).length}, C4-12=${Object.keys(newDescsC4).length}, C13-38=${Object.keys(newDescsC13).length}`);

// ── 4. Merge translations (new wins) ──

const mergedTitles = { ...existingTitles, ...newTitles };
const mergedDescs = { ...existingDescs, ...newDescsC1, ...newDescsC4, ...newDescsC13 };

// ── 5. Match against actual template keys ──

// For titles, do exact match
const finalTitles = {};
let titleMatched = 0, titleUnmatched = 0;
for (const [key, val] of Object.entries(mergedTitles)) {
  if (allTitles.has(key)) {
    finalTitles[key] = val;
    titleMatched++;
  } else {
    titleUnmatched++;
  }
}

// For descriptions, try exact match first, then fuzzy
const finalDescs = {};
let descMatched = 0, descUnmatched = 0;
const unmatchedDescKeys = [];

for (const [key, val] of Object.entries(mergedDescs)) {
  if (allDescs.has(key)) {
    finalDescs[key] = val;
    descMatched++;
  } else {
    // Try fuzzy match: normalize whitespace and check first 80 chars
    const normKey = key.replace(/\s+/g, ' ').trim();
    let found = false;
    for (const realKey of allDescs) {
      const normReal = realKey.replace(/\s+/g, ' ').trim();
      // Check if one starts with the other (for truncated keys)
      if (normReal.startsWith(normKey.substring(0, 80)) || normKey.startsWith(normReal.substring(0, 80))) {
        if (!finalDescs[realKey]) {
          finalDescs[realKey] = val;
          descMatched++;
          found = true;
          break;
        }
      }
    }
    if (!found) {
      descUnmatched++;
      unmatchedDescKeys.push(key.substring(0, 80));
    }
  }
}

console.log(`\nTitle matches: ${titleMatched} matched, ${titleUnmatched} unmatched`);
console.log(`Desc matches: ${descMatched} matched, ${descUnmatched} unmatched`);
console.log(`\nFinal: ${Object.keys(finalTitles).length} titles, ${Object.keys(finalDescs).length} descriptions`);
console.log(`Missing titles: ${allTitles.size - Object.keys(finalTitles).length}`);
console.log(`Missing descs: ${allDescs.size - Object.keys(finalDescs).length}`);

// ── 6. Rebuild the PT file ──

// Keep CLUSTER_NAMES_PT and TASK_NAMES_PT as-is from existing file
const clusterNamesEnd = ptSource.indexOf('export const TASK_NAMES_PT');
const taskNamesEnd = ptSource.indexOf('export const SUBTASK_TITLES_PT');
const headerSection = ptSource.substring(0, taskNamesEnd);

function escapeForTs(s) {
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

// Build SUBTASK_TITLES_PT
let titlesSection = "export const SUBTASK_TITLES_PT: Record<string, string> = {\n";

// Group by template for readability — or just dump alphabetically
// Let's organize by iterating templates in order
const clusterRegex = /id:\s*(\d+),\s*\n\s*name:\s*'([^']+)'/g;
const clusters = [];
while ((m = clusterRegex.exec(templatesSource)) !== null) {
  clusters.push({ id: parseInt(m[1]), name: m[2] });
}

// Extract tasks with their cluster and subtasks
const taskBlocks = templatesSource.split(/\{\s*id:\s*'tpl-/);
const titlesByCluster = {};

for (const title of Object.keys(finalTitles)) {
  // Find which cluster this title belongs to by scanning templates
  titlesByCluster[title] = true;
}

// Just output all titles sorted
const sortedTitleKeys = Object.keys(finalTitles).sort();
for (const key of sortedTitleKeys) {
  titlesSection += `  '${escapeForTs(key)}':\n    '${escapeForTs(finalTitles[key])}',\n`;
}
titlesSection += "};\n";

// Build SUBTASK_DESCRIPTIONS_PT
let descsSection = "\n/** Subtask description translations keyed by English description */\n";
descsSection += "export const SUBTASK_DESCRIPTIONS_PT: Record<string, string> = {\n";

const sortedDescKeys = Object.keys(finalDescs).sort();
for (const key of sortedDescKeys) {
  descsSection += `  '${escapeForTs(key)}':\n    '${escapeForTs(finalDescs[key])}',\n`;
}
descsSection += "};\n";

// Combine
const output = headerSection + titlesSection + "\n" + descsSection;

fs.writeFileSync(ptPath, output, 'utf8');

console.log(`\nWrote ${ptPath}`);
console.log(`Total lines: ~${output.split('\n').length}`);

// Write unmatched desc keys for debugging
if (unmatchedDescKeys.length > 0) {
  fs.writeFileSync(
    path.join(__dirname, 'unmatched_desc_keys.txt'),
    unmatchedDescKeys.join('\n'),
    'utf8'
  );
  console.log(`\nUnmatched desc keys written to scripts/unmatched_desc_keys.txt`);
}
