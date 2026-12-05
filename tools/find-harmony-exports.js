const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, '..', 'recovered', 'motion-src', 'src');
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
const files = walk(DIR);
let n = 0;
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  const m = s.match(/harmony export[^\n]*/g);
  if (m) {
    console.log(path.relative(DIR, f).replace(/\\/g, '/'));
    console.log('   ', m.map(x => x.replace('/* harmony export */', '').trim()).join(' | '));
    n++;
  }
}
console.log('files with harmony export:', n, '/', files.length);
