const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'recovered', 'main.index.js'), 'utf8');
const lines = s.split('\n');
const out = [];
lines.forEach((l, i) => {
  const m = /^(?:async )?function ([A-Za-z_$][\w$]*)\(|^const ([A-Za-z_$][\w$]*) = (?:async )?\(|^class ([A-Za-z_$][\w$]*)/.exec(l);
  if (m) out.push({ line: i + 1, name: m[1] || m[2] || m[3] });
});
console.log('total top-level defs:', out.length);
fs.writeFileSync(path.join(__dirname, '..', 'recovered', 'main-functions.json'), JSON.stringify(out, null, 2));
for (let i = 0; i < out.length; i += 70) {
  console.log('\n--- ' + (i + 1) + '..' + Math.min(i + 70, out.length) + ' ---');
  console.log(out.slice(i, i + 70).map(x => x.line + ':' + x.name).join('  '));
}
