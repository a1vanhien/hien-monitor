const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'), 'utf8');

// các chuỗi 'tungdv' trong bundle
const re = /tungdv[^"'`\s,)]{0,40}/gi;
const hits = new Set();
let m;
while ((m = re.exec(s))) hits.add(m[0]);
console.log('=== tungdv hits ===');
console.log([...hits].join('\n'));

// tìm Composition registration / Root
for (const key of ['calculateMetadata', 'Composition', 'registerRoot', 'defaultProps', 'fps', 'durationInFrames', 'id:']) {
  const idx = s.indexOf(key);
  console.log(key, '->', idx);
}
