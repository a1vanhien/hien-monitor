const fs = require('fs');
const path = require('path');

function exportsOf(file) {
  const s = fs.readFileSync(file, 'utf8');
  const re = /exports\.([A-Za-z_$][\w$]*)\s*=\s*([A-Za-z_$][\w$]*)\s*;/g;
  let m;
  const out = [];
  while ((m = re.exec(s))) out.push({ exported: m[1], local: m[2] });
  return { s, out };
}

for (const f of ['main.index.js', 'preload.index.js']) {
  const { s, out } = exportsOf(path.join(__dirname, '..', 'recovered', f));
  console.log('=== ' + f + ' : ' + out.length + ' exports ===');
  console.log(out.map(x => x.exported + ' <- ' + x.local).join('\n'));
  console.log();
}
