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
const blob = files.map(f => fs.readFileSync(f, 'utf8')).join('\n');

// esm.X
const esm = new Set([...blob.matchAll(/\besm\.([A-Za-z_$][\w$]*)/g)].map(m => m[1]));
console.log('esm.* (' + esm.size + '):', [...esm].sort().join(', '));

// React.createElement
console.log('\nReact.* :', [...new Set([...blob.matchAll(/\bReact\.([A-Za-z_$][\w$]*)/g)].map(m => m[1]))].sort().join(', '));

// three namespace: find how three is referenced
const threeSyms = new Set([...blob.matchAll(/\b([A-Z][A-Za-z0-9]*)\.[A-Z][A-Za-z0-9]*\b/g)].map(m => m[1]));
console.log('\nCap-ish namespaces:', [...threeSyms].sort().join(', '));

// esm usage patterns
console.log('\nesm call sites sample:');
const calls = new Set([...blob.matchAll(/\besm\.([A-Za-z_$][\w$]*)\(/g)].map(m => m[1]));
console.log([...calls].sort().join(', '));
