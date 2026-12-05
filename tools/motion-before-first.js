const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'), 'utf8');
const first = s.indexOf(';// ./src/shared/motion/khoa.ts');
console.log('first marker at', first);
console.log('--- 2500 chars before ---');
console.log(s.slice(first - 2500, first));
