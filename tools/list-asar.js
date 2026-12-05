const asar = require('@electron/asar');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const asarFile = path.join(ROOT, 'app', 'resources', 'app.asar.bak');
const files = asar.listPackage(asarFile, { isPack: false });
console.log('total entries:', files.length);
// top-level
const top = new Set();
for (const f of files) {
  const p = f.replace(/^[/\\]/, '').split(/[/\\]/);
  top.add(p[0]);
}
console.log('top-level:', [...top].sort().join('\n'));
// non node_modules entries
const app = files.filter(f => !f.replace(/^[/\\]/,'').startsWith('node_modules'));
console.log('\napp entries (' + app.length + '):');
console.log(app.slice(0, 200).join('\n'));
