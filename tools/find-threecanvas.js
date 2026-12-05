const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(
  path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'),
  'utf8'
);
// module 1453 = remotion/three wrapper? tim module chua 'ThreeCanvas'
const i = s.indexOf('ThreeCanvas');
console.log('ThreeCanvas at', i);
console.log(s.slice(Math.max(0, i - 3000), i + 1500));
