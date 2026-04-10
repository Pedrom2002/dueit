const data = JSON.parse(require('fs').readFileSync(0, 'utf-8'));
const byFile = {};
const byRule = {};
for (const f of data) {
  if (!f.messages.length) continue;
  const short = f.filePath.split('Torg').pop().replace(/\\/g, '/').replace(/^\//, '');
  byFile[short] = f.messages
    .filter(m => m.severity === 2)
    .map(m => `${m.line}:${m.column} [${m.ruleId}] ${m.message}`);
  for (const m of f.messages) {
    if (m.severity !== 2) continue;
    byRule[m.ruleId] = (byRule[m.ruleId] || 0) + 1;
  }
}
console.log('=== By Rule ===');
for (const [r, c] of Object.entries(byRule).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${c}  ${r}`);
}
console.log('\n=== By File (' + Object.keys(byFile).filter(f => byFile[f].length).length + ' files) ===');
for (const [f, msgs] of Object.entries(byFile)) {
  if (!msgs.length) continue;
  console.log('\n' + f);
  for (const m of msgs) console.log('  ' + m);
}
