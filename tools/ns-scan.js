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
const ns = new Map();
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/\b([A-Za-z_$][\w$]*)\.([A-Za-z_$][\w$]*)\b/g)) {
    const k = m[1];
    if (!ns.has(k)) ns.set(k, new Set());
    ns.get(k).add(m[2]);
  }
}
// chỉ hiện namespace có nhiều member (khả năng là namespace object)
const big = [...ns.entries()].filter(([, v]) => v.size > 3).map(([k, v]) => k + ' (' + v.size + '): ' + [...v].slice(0, 12).join(', '));
console.log(big.join('\n'));
