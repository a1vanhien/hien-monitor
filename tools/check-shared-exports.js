const fs = require('fs');
const path = require('path');
const MAIN = path.join(__dirname, '..', 'recovered', 'main.index.js');
const MSRC = path.join(__dirname, '..', 'recovered', 'motion-src', 'src', 'shared');

const main = fs.readFileSync(MAIN, 'utf8');
const exported = [...main.matchAll(/exports\.([A-Za-z_$][\w$]*)\s*=/g)].map(m => m[1]);

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
const files = walk(MSRC);
const blob = files.map(f => fs.readFileSync(f, 'utf8')).join('\n');
console.log('shared files:', files.length, 'bytes:', blob.length);
console.log('\n=== exported main names tìm thấy trong shared/ ===');
for (const n of exported) {
  const re = new RegExp('\\b' + n.replace('$', '\\$') + '\\b');
  if (re.test(blob)) console.log('  ✔', n);
}
console.log('\n=== không tìm thấy ===');
console.log(exported.filter(n => !new RegExp('\\b' + n.replace('$', '\\$') + '\\b').test(blob)).join(', '));
