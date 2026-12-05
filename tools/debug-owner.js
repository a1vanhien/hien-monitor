const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'recovered', 'motion-src', 'src');
const declRe = /^(?:export\s+)?(?:const|let|var|function|class|async function)\s+([A-Za-z_$][\w$]*)/gm;
const target = process.argv[2];
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
for (const f of walk(SRC).filter(f => /\.(ts|tsx)$/.test(f))) {
  const rel = path.relative(SRC, f).replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  let m;
  while ((m = declRe.exec(code))) {
    if (m[1] === target) console.log('DECL trong', rel, '::', code.split('\n')[m[1] ? 0 : 0], '=>', m[0]);
  }
}
console.log('--- noi dung file chua ten ---');
for (const f of walk(SRC).filter(f => /\.(ts|tsx)$/.test(f))) {
  const rel = path.relative(SRC, f).replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  if (code.includes(target)) {
    const i = code.indexOf(target);
    console.log(rel, '::', JSON.stringify(code.slice(Math.max(0, i - 60), i + 60)));
  }
}
