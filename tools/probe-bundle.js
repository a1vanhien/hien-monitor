const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'), 'utf8');
// Webpack module ids: /***/ 2739  -> sometimes followed by a comment with the original path
const re = /\/\*\*\*\/ (\d+)\n\(([^)]*)\) \{/g;
let m;
const ids = [];
while ((m = re.exec(s))) ids.push({ id: m[1], params: m[2] });
console.log('modules:', ids.length);
// look for the app's own source files referenced via require() of relative paths
const re2 = /require\(["'](\.[^"']+)["']\)/g;
const rels = new Set();
while ((m = re2.exec(s))) rels.add(m[1]);
console.log('relative requires:', rels.size);
console.log([...rels].slice(0, 80).join('\n'));

// find the entry module: search for known identifiers
for (const key of ['sanKchau', 'phuDe', 'mocCau', 'canh', 'vaiTro', 'tieu-diem']) {
  const idx = s.indexOf(key);
  console.log(key, idx);
}
