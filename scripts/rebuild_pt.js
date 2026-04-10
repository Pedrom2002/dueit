#!/usr/bin/env node
/**
 * Rebuild householdTemplatesPt.ts with ALL translations.
 *
 * Strategy:
 * 1. Parse householdTemplates.ts to get every English title + description
 * 2. Collect ALL available PT translations (existing file + script files)
 * 3. Use exact match, then normalized match (strip dashes, special chars)
 * 4. Output the complete file + report on what's still missing
 */

const fs = require('fs');
const path = require('path');

const TEMPLATES_PATH = path.join(__dirname, '..', 'src', 'data', 'householdTemplates.ts');
const PT_PATH = path.join(__dirname, '..', 'src', 'data', 'householdTemplatesPt.ts');

const templatesSrc = fs.readFileSync(TEMPLATES_PATH, 'utf8');
const ptSrc = fs.readFileSync(PT_PATH, 'utf8');

// ── Extract English keys from templates ──
function extractDoubleQuoted(src, field) {
  const re = new RegExp(`${field}:\\s*"((?:[^"\\\\]|\\\\.)*)"`, 'g');
  const results = [];
  let m;
  while ((m = re.exec(src)) !== null) results.push(m[1]);
  return results;
}

const allTitles = extractDoubleQuoted(templatesSrc, 'title');
const allDescs = extractDoubleQuoted(templatesSrc, 'description').filter(d => d.length > 15);

// Deduplicate
const uniqueTitles = [...new Set(allTitles)];
const uniqueDescs = [...new Set(allDescs)];
console.log(`Templates: ${uniqueTitles.length} unique titles, ${uniqueDescs.length} unique descriptions`);

// ── Collect ALL translation sources ──
function parseJsFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const src = fs.readFileSync(filePath, 'utf8');
  const map = {};
  const re = /(['"])((?:(?!\1)[^\\]|\\.)*)(\1)\s*:\s*\n?\s*(['"])((?:(?!\4)[^\\]|\\.)*)(\4)/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    const key = m[2].replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    const val = m[5].replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    map[key] = val;
  }
  return map;
}

function parseTsSection(src, varName) {
  const map = {};
  const start = src.indexOf(`export const ${varName}`);
  if (start === -1) return map;
  const nextExport = src.indexOf('export const', start + 20);
  const section = nextExport > 0 ? src.substring(start, nextExport) : src.substring(start);

  // Match key: value pairs
  const re = /['"]([^'"]+)['"]\s*:\s*\n?\s*['"]([^'"]+)['"]/g;
  let m;
  while ((m = re.exec(section)) !== null) {
    map[m[1]] = m[2];
  }
  return map;
}

// Existing translations from current PT file
const existingTitles = parseTsSection(ptSrc, 'SUBTASK_TITLES_PT');
const existingDescs = parseTsSection(ptSrc, 'SUBTASK_DESCRIPTIONS_PT');
console.log(`Existing: ${Object.keys(existingTitles).length} titles, ${Object.keys(existingDescs).length} descs`);

// New translations from script files (original + batch files)
const translationFiles = {
  titles: [
    'pt_title_translations.js',
    'pt_titles_batch_0.js',
    'pt_titles_batch_1.js',
    'pt_titles_batch_2.js',
    'pt_titles_batch_3.js',
  ],
  descs: [
    'pt_desc_translations_c1_c6.js',
    'pt_desc_translations_c4_c12.js',
    'pt_desc_translations_c13_c38.js',
    'pt_descs_batch_0.js',
    'pt_descs_batch_1.js',
    'pt_descs_batch_2.js',
    'pt_descs_batch_3.js',
  ],
};

let allNewTitles = {};
for (const f of translationFiles.titles) {
  const fp = path.join(__dirname, f);
  if (fs.existsSync(fp)) {
    const parsed = parseJsFile(fp);
    console.log(`  ${f}: ${Object.keys(parsed).length} entries`);
    allNewTitles = { ...allNewTitles, ...parsed };
  }
}

let allNewDescs = {};
for (const f of translationFiles.descs) {
  const fp = path.join(__dirname, f);
  if (fs.existsSync(fp)) {
    const parsed = parseJsFile(fp);
    console.log(`  ${f}: ${Object.keys(parsed).length} entries`);
    allNewDescs = { ...allNewDescs, ...parsed };
  }
}

console.log(`Script files total: ${Object.keys(allNewTitles).length} titles, ${Object.keys(allNewDescs).length} descs`);

// Merge all translation pools
const allTitleTranslations = { ...existingTitles, ...allNewTitles };
const allDescTranslations = { ...existingDescs, ...allNewDescs };

console.log(`Pool: ${Object.keys(allTitleTranslations).length} title translations, ${Object.keys(allDescTranslations).length} desc translations`);

// ── Matching ──
function normalize(s) {
  return s.replace(/\s+/g, ' ').replace(/[–—]/g, '-').replace(/['']/g, "'").replace(/[""]/g, '"').trim().toLowerCase();
}

function findMatch(englishKey, pool) {
  // Exact match
  if (pool[englishKey]) return pool[englishKey];

  // Normalized match
  const normKey = normalize(englishKey);
  for (const [poolKey, poolVal] of Object.entries(pool)) {
    if (normalize(poolKey) === normKey) return poolVal;
  }

  // Prefix match (first 60 chars normalized)
  const prefix = normKey.substring(0, 60);
  for (const [poolKey, poolVal] of Object.entries(pool)) {
    if (normalize(poolKey).substring(0, 60) === prefix) return poolVal;
  }

  // More aggressive: strip all punctuation and numbers for matching
  const stripped = normKey.replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();
  if (stripped.length > 30) {
    for (const [poolKey, poolVal] of Object.entries(pool)) {
      const poolStripped = normalize(poolKey).replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();
      if (poolStripped === stripped) return poolVal;
    }
  }

  return null;
}

// Match titles
const finalTitles = {};
const missingTitles = [];
for (const title of uniqueTitles) {
  const match = findMatch(title, allTitleTranslations);
  if (match) {
    finalTitles[title] = match;
  } else {
    missingTitles.push(title);
  }
}

// Match descriptions
const finalDescs = {};
const missingDescs = [];
for (const desc of uniqueDescs) {
  const match = findMatch(desc, allDescTranslations);
  if (match) {
    finalDescs[desc] = match;
  } else {
    missingDescs.push(desc);
  }
}

console.log(`\nMatched: ${Object.keys(finalTitles).length}/${uniqueTitles.length} titles, ${Object.keys(finalDescs).length}/${uniqueDescs.length} descs`);
console.log(`Still missing: ${missingTitles.length} titles, ${missingDescs.length} descs`);

// ── Write missing strings for translation ──
if (missingTitles.length > 0 || missingDescs.length > 0) {
  fs.writeFileSync(
    path.join(__dirname, 'still_missing_titles.json'),
    JSON.stringify(missingTitles, null, 2)
  );
  fs.writeFileSync(
    path.join(__dirname, 'still_missing_descs.json'),
    JSON.stringify(missingDescs, null, 2)
  );
  console.log('Written: still_missing_titles.json, still_missing_descs.json');
}

// ── Rebuild the PT file ──
// Keep header (cluster names + task names) from existing file
const subtaskStart = ptSrc.indexOf('/** Subtask title translations');
if (subtaskStart === -1) {
  console.error('Could not find SUBTASK section marker');
  process.exit(1);
}
const header = ptSrc.substring(0, subtaskStart);

function escapeTs(s) {
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

let output = header;

// SUBTASK_TITLES_PT
output += '/** Subtask title translations keyed by English title */\n';
output += 'export const SUBTASK_TITLES_PT: Record<string, string> = {\n';
for (const [key, val] of Object.entries(finalTitles)) {
  output += `  '${escapeTs(key)}':\n    '${escapeTs(val)}',\n`;
}
output += '};\n\n';

// SUBTASK_DESCRIPTIONS_PT
output += '/** Subtask description translations keyed by English description */\n';
output += 'export const SUBTASK_DESCRIPTIONS_PT: Record<string, string> = {\n';
for (const [key, val] of Object.entries(finalDescs)) {
  output += `  '${escapeTs(key)}':\n    '${escapeTs(val)}',\n`;
}
output += '};\n';

fs.writeFileSync(PT_PATH, output, 'utf8');
console.log(`\nWrote ${PT_PATH} (${output.split('\n').length} lines)`);
