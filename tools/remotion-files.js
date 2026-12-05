const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'), 'utf8');

// Webpack: ";// ./src/motion/Root.tsx" là ranh giới giữa các module đã concat
const re = /;\/\/ (\.\/src\/[^\n]+)\n/g;
let m;
const marks = [];
while ((m = re.exec(s))) marks.push({ file: m[1], at: m.index, end: m.index + m[0].length });
console.log('source file markers:', marks.length);
for (const x of marks) console.log('  ', x.file);
fs.writeFileSync(path.join(__dirname, '..', 'recovered', 'remotion-src-files.txt'), marks.map(x => x.file).join('\n'));
