/**
 * Generates the complete householdTemplatesPt.ts with all translations.
 * Reads existing translations and fills in missing ones from the TRANSLATIONS map.
 * Run: node scripts/generate_pt_translations.js
 */
const fs = require('fs');
const path = require('path');

const tplFile = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'data', 'householdTemplates.ts'), 'utf8');
const ptFile = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'data', 'householdTemplatesPt.ts'), 'utf8');

// ── Extract existing translations ──
function extractExistingMap(fileContent, sectionName) {
  const parts = fileContent.split(sectionName);
  if (parts.length < 2) return {};
  const section = parts[1].split('export const')[0]; // until next export
  const map = {};
  // Match both single and double quoted keys
  const regex = /['"]([^'"]+)['"]\s*:\s*\n?\s*['"]([^'"]+)['"]/g;
  let m;
  while ((m = regex.exec(section)) !== null) {
    map[m[1]] = m[2];
  }
  return map;
}

// More robust extraction using line-by-line parsing
function extractMapLineByLine(fileContent, sectionStart) {
  const lines = fileContent.split('\n');
  const map = {};
  let inSection = false;
  let depth = 0;

  for (const line of lines) {
    if (line.includes(sectionStart)) {
      inSection = true;
      depth = 0;
      continue;
    }
    if (!inSection) continue;

    if (line.includes('{')) depth++;
    if (line.includes('}')) {
      depth--;
      if (depth <= 0) break;
    }

    // Match: 'key': 'value', or 'key':\n    'value',
    const match = line.match(/^\s*'([^']+)':\s*$/);
    if (match) {
      // Multi-line value - skip for now, handled below
      continue;
    }

    const singleLine = line.match(/^\s*'([^']+)':\s*\n?\s*'([^']*(?:\\'[^']*)*)'[,]?\s*$/);
    if (singleLine) {
      map[singleLine[1]] = singleLine[2].replace(/\\'/g, "'");
    }
  }
  return map;
}

// Even simpler: regex multiline
function extractAll(content, marker) {
  const idx = content.indexOf(marker);
  if (idx === -1) return {};
  const sub = content.substring(idx);
  // Find the closing };
  let depth = 0;
  let start = -1;
  let end = -1;
  for (let i = 0; i < sub.length; i++) {
    if (sub[i] === '{') { if (start === -1) start = i; depth++; }
    if (sub[i] === '}') { depth--; if (depth === 0) { end = i; break; } }
  }
  const block = sub.substring(start, end + 1);

  const map = {};
  // Match entries like: 'key': \n    'value',  OR  'key': 'value',
  const regex = /'((?:[^'\\]|\\.)*)'\s*:\s*\n?\s*'((?:[^'\\]|\\.)*)'/g;
  let m;
  while ((m = regex.exec(block)) !== null) {
    map[m[1].replace(/\\'/g, "'")] = m[2].replace(/\\'/g, "'");
  }
  return map;
}

const existingTitles = extractAll(ptFile, 'SUBTASK_TITLES_PT');
const existingDescs = extractAll(ptFile, 'SUBTASK_DESCRIPTIONS_PT');

console.log('Existing title translations:', Object.keys(existingTitles).length);
console.log('Existing desc translations:', Object.keys(existingDescs).length);

// ── Extract all subtasks from templates, organized by cluster ──
const clusters = [];
let currentCluster = null;
let currentTask = null;

const lines = tplFile.split('\n');
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  // Detect cluster start
  const clusterIdMatch = line.match(/^\s*id: (\d+),$/);
  if (clusterIdMatch && lines[i+1] && lines[i+1].includes('name: "')) {
    const nameMatch = lines[i+1].match(/name: "([^"]+)"/);
    if (nameMatch && lines[i+2] && lines[i+2].includes('icon:')) {
      currentCluster = { id: parseInt(clusterIdMatch[1]), name: nameMatch[1], tasks: [] };
      clusters.push(currentCluster);
    }
  }

  // Detect task start
  const taskIdMatch = line.match(/id: "(tpl-[^"]+)"/);
  if (taskIdMatch && lines[i+1] && lines[i+1].includes('name: "')) {
    const nameMatch = lines[i+1].match(/name: "([^"]+)"/);
    if (nameMatch && currentCluster) {
      currentTask = { id: taskIdMatch[1], name: nameMatch[1], subtasks: [] };
      currentCluster.tasks.push(currentTask);
    }
  }

  // Detect subtask
  const titleMatch = line.match(/^\s*title: "([^"]+)"/);
  if (titleMatch && currentTask) {
    const typeMatch = lines[i+1] ? lines[i+1].match(/type: "([^"]+)"/) : null;
    const descMatch = lines[i+2] ? lines[i+2].match(/description: "([^"]+)"/) : null;
    if (descMatch) {
      currentTask.subtasks.push({
        title: titleMatch[1],
        type: typeMatch ? typeMatch[1] : 'physical',
        description: descMatch[1],
      });
    }
  }
}

// Count
let totalSubtasks = 0;
let missingTitles = 0;
let missingDescs = 0;
for (const c of clusters) {
  for (const t of c.tasks) {
    for (const st of t.subtasks) {
      totalSubtasks++;
      if (!existingTitles[st.title]) missingTitles++;
      if (!existingDescs[st.description]) missingDescs++;
    }
  }
}

console.log(`Total subtasks: ${totalSubtasks}`);
console.log(`Missing titles: ${missingTitles}`);
console.log(`Missing descriptions: ${missingDescs}`);

// ── Output missing strings for translation ──
// Format: JSON map that can be filled in
const missingTitleMap = {};
const missingDescMap = {};

for (const c of clusters) {
  for (const t of c.tasks) {
    for (const st of t.subtasks) {
      if (!existingTitles[st.title]) {
        missingTitleMap[st.title] = `[CLUSTER ${c.id}/${t.name}] TODO`;
      }
      if (!existingDescs[st.description]) {
        missingDescMap[st.description] = `[CLUSTER ${c.id}/${t.name}] TODO`;
      }
    }
  }
}

// Output as JSON for easy editing
fs.writeFileSync(
  path.resolve(__dirname, 'missing_titles.json'),
  JSON.stringify(missingTitleMap, null, 2)
);
fs.writeFileSync(
  path.resolve(__dirname, 'missing_descs.json'),
  JSON.stringify(missingDescMap, null, 2)
);

console.log(`\nWrote ${Object.keys(missingTitleMap).length} missing titles to scripts/missing_titles.json`);
console.log(`Wrote ${Object.keys(missingDescMap).length} missing descs to scripts/missing_descs.json`);
