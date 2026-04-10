const c = require('../coverage/coverage-summary.json');
const files = Object.entries(c)
  .filter(([k]) => k !== 'total')
  .map(([file, data]) => ({
    file: file.replace(/.*Torg[/\\]/, ''),
    s: data.statements.pct,
    b: data.branches.pct,
    f: data.functions.pct,
    u: data.statements.total - data.statements.covered,
    total: data.statements.total,
  }))
  .sort((a, b) => a.s - b.s);

files.forEach(f =>
  console.log(
    String(f.s).padStart(6) + '%s ' +
    String(f.b).padStart(6) + '%b ' +
    'unc:' + String(f.u).padStart(4) + '/' + String(f.total).padStart(4) + '  ' +
    f.file
  )
);

console.log('\nTotal uncovered statements:', files.reduce((s, f) => s + f.u, 0));
console.log('Total statements:', files.reduce((s, f) => s + f.total, 0));
