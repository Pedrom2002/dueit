/**
 * Extracts all missing subtask titles and descriptions from householdTemplates.ts
 * that don't have PT translations yet, organized by cluster.
 */
const fs = require('fs');
const path = require('path');

const tpl = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'data', 'householdTemplates.ts'), 'utf8');
const pt = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'data', 'householdTemplatesPt.ts'), 'utf8');

// Extract existing PT titles
const ptTitleSection = pt.split('SUBTASK_TITLES_PT')[1].split('SUBTASK_DESCRIPTIONS_PT')[0];
const existingTitles = new Set();
const ptKeyRegex = /'([^']+)':/g;
let m;
while ((m = ptKeyRegex.exec(ptTitleSection)) !== null) existingTitles.add(m[1]);

// Extract existing PT descriptions
const ptDescSection = pt.split('SUBTASK_DESCRIPTIONS_PT')[1] || '';
const existingDescs = new Set();
const ptDescRegex = /'([^']+)':/g;
while ((m = ptDescRegex.exec(ptDescSection)) !== null) existingDescs.add(m[1]);

// Parse templates to get cluster -> task -> subtask structure
const clusterRegex = /\{\s*\n\s*id: (\d+),\s*\n\s*name: "([^"]+)"/g;
const taskRegex = /id: "(tpl-[^"]+)",\s*\n\s*name: "([^"]+)"/g;
const subtaskBlockRegex = /title: "([^"]+)",\s*\n\s*type: "[^"]+",\s*\n\s*description: "([^"]+)"/g;

// Get all subtasks with their cluster context
let currentCluster = null;
let currentTask = null;
const missingByCluster = {};

const lines = tpl.split('\n');
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  const clusterMatch = line.match(/id: (\d+),/);
  if (clusterMatch && lines[i+1] && lines[i+1].includes('name: "')) {
    const nameMatch = lines[i+1].match(/name: "([^"]+)"/);
    if (nameMatch) {
      currentCluster = { id: parseInt(clusterMatch[1]), name: nameMatch[1] };
    }
  }

  const taskMatch = line.match(/id: "(tpl-[^"]+)"/);
  if (taskMatch && lines[i+1] && lines[i+1].includes('name: "')) {
    const nameMatch = lines[i+1].match(/name: "([^"]+)"/);
    if (nameMatch) currentTask = { id: taskMatch[1], name: nameMatch[1] };
  }

  const titleMatch = line.match(/title: "([^"]+)"/);
  if (titleMatch && lines[i+2] && lines[i+2].includes('description: "')) {
    const descMatch = lines[i+2].match(/description: "([^"]+)"/);
    if (descMatch && currentCluster) {
      const title = titleMatch[1];
      const desc = descMatch[1];
      const missingTitle = !existingTitles.has(title);
      const missingDesc = !existingDescs.has(desc);

      if (missingTitle || missingDesc) {
        const key = `${currentCluster.id}`;
        if (!missingByCluster[key]) {
          missingByCluster[key] = {
            clusterName: currentCluster.name,
            items: []
          };
        }
        missingByCluster[key].items.push({
          task: currentTask ? currentTask.name : '?',
          title,
          desc,
          missingTitle,
          missingDesc,
        });
      }
    }
  }
}

// Output organized by cluster
let output = '';
let totalMissingTitles = 0;
let totalMissingDescs = 0;

for (const [clusterId, data] of Object.entries(missingByCluster).sort((a, b) => parseInt(a[0]) - parseInt(b[0]))) {
  output += `\n=== CLUSTER ${clusterId}: ${data.clusterName} ===\n`;
  for (const item of data.items) {
    if (item.missingTitle) {
      output += `  TITLE: ${item.title}\n`;
      totalMissingTitles++;
    }
    if (item.missingDesc) {
      output += `  DESC: ${item.desc}\n`;
      totalMissingDescs++;
    }
  }
}

console.log(`Missing titles: ${totalMissingTitles}`);
console.log(`Missing descriptions: ${totalMissingDescs}`);
fs.writeFileSync(path.resolve(__dirname, 'missing_pt_strings.txt'), output);
console.log('Written to scripts/missing_pt_strings.txt');
