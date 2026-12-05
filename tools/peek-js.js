const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(
  path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'),
  'utf8'
);
const i = s.indexOf('/***/ 6740\n');
const j = s.indexOf('\n/***/ ', i + 10);
const seg = s.slice(i, j);
// tìm định nghĩa của `js`
const m = seg.match(/\n\s*function js\b[^\n]*\n[\s\S]{0,600}/);
console.log('--- js def ---');
console.log(m ? m[0] : 'không tìm thấy hàm js');
const m2 = seg.match(/\n\s*(?:const|var|let) js\b[\s\S]{0,400}/);
console.log('--- js var ---');
console.log(m2 ? m2[0] : 'không có');
console.log('--- exports chứa js? ---');
console.log(seg.match(/js:\s*\(\/\* binding \*\/\s*\w+\)/g));
