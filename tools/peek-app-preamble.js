const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(
  path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'),
  'utf8'
);
const first = s.indexOf(';// ./src/shared/motion/khoa.ts');
// tìm đoạn preamble ngay trước đó (bắt đầu module app)
const start = s.lastIndexOf('/***/ ', first - 1);
console.log('module header at', start);
console.log(s.slice(start, start + 1500));
console.log('\n===== ngay trước marker đầu tiên =====');
console.log(s.slice(first - 800, first + 100));
