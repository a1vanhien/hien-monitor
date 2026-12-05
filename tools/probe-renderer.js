const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'src-asar', 'out', 'renderer', 'assets', 'index-d8fd45-X.js'), 'utf8');

const re = /from\s*["']([^"']+)["']/g;
let m;
const imports = new Set();
while ((m = re.exec(s))) imports.add(m[1]);
const list = [...imports].sort();
fs.writeFileSync(path.join(__dirname, '..', 'recovered', 'renderer-imports.txt'), list.join('\n'));
console.log('imports:', list.length);

const re2 = /\/\*[\s\S]*?\*\//g;
const cmts = s.match(re2) || [];
const interesting = cmts.filter(c => !/license|copyright|@preserve|reactjs\.org|\(c\)/i.test(c));
fs.writeFileSync(path.join(__dirname, '..', 'recovered', 'renderer-comments.txt'), interesting.join('\n---\n'));
console.log('comments:', interesting.length);
