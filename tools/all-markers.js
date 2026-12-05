const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(
  path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'),
  'utf8'
);
const re = /;\/\/ (\.\/[^\n]+)\n/g;
let m;
const counts = new Map();
while ((m = re.exec(s))) counts.set(m[1], (counts.get(m[1]) || 0) + 1);
const app = [...counts.entries()].filter(([k]) => k.startsWith('./src/'));
const vend = [...counts.entries()].filter(([k]) => !k.startsWith('./src/'));
console.log('app markers:', app.length, 'unique', new Set(app.map(a => a[0])).size);
console.log('vendor markers:', vend.length);
for (const [k, v] of vend) console.log('  ', v, k);
