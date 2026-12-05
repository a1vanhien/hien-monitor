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
const files = walk(DIR).filter(f => /\.(ts|tsx)$/.test(f));

const declRe = /^(?:export\s+)?(?:const|let|var|function|class|async function)\s+([A-Za-z_$][\w$]*)/gm;
const owner = new Map(); // name -> [files]
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  let m;
  const seen = new Set();
  while ((m = declRe.exec(s))) {
    const n = m[1];
    if (seen.has(n)) continue;
    seen.add(n);
    if (!owner.has(n)) owner.set(n, []);
    owner.get(n).push(path.relative(DIR, f).replace(/\\/g, '/'));
  }
}
const dupes = [...owner.entries()].filter(([, v]) => v.length > 1);
console.log('files:', files.length);
console.log('distinct top-level names:', owner.size);
console.log('names declared in >1 file:', dupes.length);
for (const [n, v] of dupes.slice(0, 60)) console.log('  ', n, '=>', v.join(', '));
