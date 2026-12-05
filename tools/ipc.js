const fs = require('fs');
const s = fs.readFileSync(__dirname + '/../recovered/main.index.js', 'utf8');
const set = new Set();
const re = /ipcMain\.(handle|on|handleOnce)\(\s*[`'"]([^`'"]+)[`'"]/g;
let m;
while ((m = re.exec(s))) set.add(m[1] + '  ->  ' + m[2]);
console.log([...set].sort().join('\n'));
console.log('TOTAL', set.size);

// also find webContents.send channels
const re2 = /\.send\(\s*[`'"]([^`'"]+)[`'"]/g;
const set2 = new Set();
while ((m = re2.exec(s))) set2.add(m[1]);
console.log('\n=== send channels ===\n' + [...set2].sort().join('\n'));
