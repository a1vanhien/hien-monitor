const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'), 'utf8');
const start = s.indexOf('var __webpack_modules__ = ({');
const body = s.slice(start);
// module chứa source app
const modRe = /\/\*\*\*\/ (\d+)\n\(([^)]*)\) \{\n/g;
const mods = [];
let m;
while ((m = modRe.exec(body))) mods.push({ id: m[1], at: m.index, len: m[0].length });
const fileRe = /;\/\/ (\.\/src\/[^\n]+)\n/g;
const marks = [];
while ((m = fileRe.exec(body))) marks.push(m.index);

let hostIdx = -1;
for (let i = 0; i < mods.length; i++) {
  const st = mods[i].at, en = i + 1 < mods.length ? mods[i + 1].at : body.length;
  const cnt = marks.filter(x => x >= st && x < en).length;
  if (cnt > marks.length * 0.5) { hostIdx = i; break; }
}
const hostStart = mods[hostIdx].at + mods[hostIdx].len;
const hostEnd = hostIdx + 1 < mods.length ? mods[hostIdx + 1].at : body.length;
const host = body.slice(hostStart, hostEnd);
console.log('host module id:', mods[hostIdx].id, 'params:', mods[hostIdx].params);
console.log('--- head 3000 chars ---');
console.log(host.slice(0, 3000));
fs.writeFileSync(path.join(__dirname, '..', 'recovered', 'motion-host-head.txt'), host.slice(0, 8000));
