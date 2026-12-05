const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'), 'utf8');

// Phần đầu module chứa app source: các dòng harmony import
const start = s.indexOf('var __webpack_modules__ = ({');
const body = s.slice(start);
const impRe = /\/\* harmony import \*\/ (var [^\n=]+) = __webpack_require__\((\d+)\);/g;
let m;
const imports = [];
while ((m = impRe.exec(body))) imports.push({ name: m[1].trim(), id: m[2] });
console.log('harmony imports:', imports.length);
console.log(imports.slice(0, 40).map(i => i.id + '  ' + i.name).join('\n'));

// Tìm module chứa source app: module có nhiều marker
const modRe = /\/\*\*\*\/ (\d+)\n\(([^)]*)\) \{\n/g;
const mods = [];
while ((m = modRe.exec(body))) mods.push({ id: m[1], at: m.index, len: m[0].length });
const fileRe = /;\/\/ (\.\/src\/[^\n]+)\n/g;
const marks = [];
while ((m = fileRe.exec(body))) marks.push(m.index);
console.log('\nmarks:', marks.length);
for (let i = 0; i < mods.length; i++) {
  const st = mods[i].at, en = i + 1 < mods.length ? mods[i + 1].at : body.length;
  const cnt = marks.filter(x => x >= st && x < en).length;
  if (cnt > 0) console.log('module', mods[i].id, 'chứa', cnt, 'marker');
}
