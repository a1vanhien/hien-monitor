const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'recovered', 'main.index.js'), 'utf8');
const lines = s.split('\n');
const re = /ipcMain\.(handle|on|handleOnce)\(\s*[`'"]([^`'"]+)[`'"]/g;
let m;
const res = [];
while ((m = re.exec(s))) {
  res.push({ line: s.slice(0, m.index).split('\n').length, kind: m[1], chan: m[2] });
}
res.sort((a, b) => a.line - b.line);
for (const r of res) {
  console.log(String(r.line).padStart(6) + '  ' + r.kind.padEnd(6) + '  ' + r.chan);
}
fs.writeFileSync(path.join(__dirname, '..', 'recovered', 'ipc-map.json'), JSON.stringify(res, null, 2));
console.log('\nTOTAL', res.length);
