const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'), 'utf8');

const start = s.indexOf('var __webpack_modules__ = ({');
const end = s.indexOf('\n/***/ })', start);
const body = s.slice(start, end);

const re = /\/\*\*\*\/ (\d+)\n\(([^)]*)\) \{\n/g;
let m;
const mods = [];
while ((m = re.exec(body))) mods.push({ id: m[1], at: m.index, len: m[0].length });

const interesting = [9481, 4901, 6740, 2711, 9372, 2233, 2713, 5789, 4733, 9311, 2061, 1453, 3920];
for (const want of interesting) {
  const i = mods.findIndex(x => x.id === String(want));
  if (i < 0) continue;
  const startBody = mods[i].at + mods[i].len;
  const endBody = i + 1 < mods.length ? mods[i + 1].at : body.length;
  const code = body.slice(startBody, endBody);
  console.log('\n########## module ' + want + '  (' + code.length + ' bytes) ##########');
  console.log(code.slice(0, 1200));
}
