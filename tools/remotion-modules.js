const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'), 'utf8');

const start = s.indexOf('var __webpack_modules__ = ({');
const end = s.indexOf('\n/***/ })', start);
const body = s.slice(start, end);

const re = /\/\*\*\*\/ (\d+)\n\(([^)]*)\) \{\n/g;
let m;
const mods = [];
while ((m = re.exec(body))) {
  mods.push({ id: m[1], params: m[2], at: m.index, len: m[0].length });
}
console.log('modules found:', mods.length);

for (let i = 0; i < mods.length; i++) {
  const startBody = mods[i].at + mods[i].len;
  const endBody = i + 1 < mods.length ? mods[i + 1].at : body.length;
  const code = body.slice(startBody, endBody);
  const firstComment = (code.match(/^\/\/ .*/) || [''])[0];
  const nm = (code.match(/NAMESPACE OBJECT: (\S+)/) || [])[1];
  console.log(
    String(mods[i].id).padStart(6),
    String(code.length).padStart(9),
    (nm || firstComment || '').slice(0, 95)
  );
}
