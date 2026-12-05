const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(
  path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'),
  'utf8'
);
const marker = '/***/ 6740\n';
const i = s.indexOf(marker);
console.log('module 6740 at', i);
const seg = s.slice(i, i + 3000);
console.log(seg.slice(0, 2000));
