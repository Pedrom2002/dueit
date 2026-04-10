const fs = require('fs');
const cp = require('child_process');
const raw = cp.execSync('npx xlsx-cli "Household_Management_Database_COMPLETE.xlsx"', { encoding: 'utf8', cwd: 'c:/Users/P02/Downloads/Torg' });
const lines = raw.split('\n').slice(2);
const tasks = new Map();
for (const line of lines) {
  const cols = line.split(',');
  const clusterId = (cols[0] || '').trim();
  const clusterName = (cols[1] || '').trim();
  const taskName = (cols[2] || '').trim();
  const freq = (cols[3] || '').trim();
  const ageRange = (cols[12] || '').trim();
  if (clusterId === '' || taskName === '') continue;
  const key = clusterId + '|' + taskName;
  if (!tasks.has(key)) {
    tasks.set(key, { clusterId, clusterName, taskName, freq, ageRange });
  }
}
const arr = [...tasks.values()];
console.log('Total unique tasks:', arr.length);

const clusters = new Map();
for (const t of arr) {
  if (!clusters.has(t.clusterId)) clusters.set(t.clusterId, { name: t.clusterName, tasks: [] });
  clusters.get(t.clusterId).tasks.push(t);
}

let catalog = '';
for (const [id, c] of clusters) {
  catalog += id + '. ' + c.name + ': ';
  catalog += c.tasks.map(t => {
    let s = t.taskName + ' (' + t.freq;
    if (t.ageRange && t.ageRange !== 'All ages') s += ', ' + t.ageRange;
    s += ')';
    return s;
  }).join(' | ');
  catalog += '\n';
}

fs.writeFileSync('scripts/task_catalog.txt', catalog);
console.log('Catalog size:', catalog.length, 'chars');
console.log('\nFirst 800 chars:\n');
console.log(catalog.substring(0, 800));
