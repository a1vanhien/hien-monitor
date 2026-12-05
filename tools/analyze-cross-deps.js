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

// index tên -> file
const declRe = /^(?:export\s+)?(?:const|let|var|function|class|async function)\s+([A-Za-z_$][\w$]*)/gm;
const index = new Map();
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  let m;
  const seen = new Set();
  while ((m = declRe.exec(s))) {
    if (seen.has(m[1])) continue;
    seen.add(m[1]);
    index.set(m[1], path.relative(DIR, f).replace(/\\/g, '/'));
  }
}
// tham chiếu chéo file
const usageRe = /\b([A-Za-z_$][\w$]*)\b/g;
const cross = new Map(); // file -> Set(file được import)
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  const own = new Set([...index.entries()].filter(([, v]) => v === path.relative(DIR, f).replace(/\\/g, '/')).map(([k]) => k));
  const deps = new Set();
  let m;
  while ((m = usageRe.exec(s))) {
    const n = m[1];
    const owner = index.get(n);
    if (owner && owner !== path.relative(DIR, f).replace(/\\/g, '/') && !own.has(n)) deps.add(owner);
  }
  cross.set(path.relative(DIR, f).replace(/\\/g, '/'), [...deps].sort());
}
for (const [f, deps] of cross) {
  if (deps.length) console.log(f, '<-', deps.join(', '));
}
