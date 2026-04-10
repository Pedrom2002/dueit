const fs = require('fs');
const tpl = fs.readFileSync('src/data/householdTemplates.ts', 'utf8');
const pt = fs.readFileSync('src/data/householdTemplatesPt.ts', 'utf8');

// Subtask descriptions
const descs = new Set();
const descRegex = /description: "([^"]+)"/g;
let m;
while ((m = descRegex.exec(tpl)) !== null) descs.add(m[1]);

const ptSection = pt.split('SUBTASK_DESCRIPTIONS_PT')[1] || '';
const ptDescs = new Set();
const ptRegex2 = /'([^']+)':/g;
while ((m = ptRegex2.exec(ptSection)) !== null) ptDescs.add(m[1]);

let missingDesc = 0;
for (const d of descs) { if (!ptDescs.has(d)) missingDesc++; }

console.log('Total unique descriptions:', descs.size);
console.log('Translated descriptions:', ptDescs.size);
console.log('Missing descriptions:', missingDesc);
