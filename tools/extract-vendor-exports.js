/**
 * Thu thập danh sách export của các module vendor (remotion, three) từ bundle webpack.
 */
const fs = require('fs');
const path = require('path');

const s = fs.readFileSync(
  path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'),
  'utf8'
);

// module 6740 = remotion ESM index : có __webpack_require__.d(__webpack_exports__, { ... })
function harmonyExportsOf(moduleId) {
  const marker = '/***/ ' + moduleId + '\n';
  const i = s.indexOf(marker);
  if (i < 0) throw new Error('không thấy module ' + moduleId);
  const dIdx = s.indexOf('__webpack_require__.d(__webpack_exports__, {', i);
  if (dIdx < 0) return [];
  const open = s.indexOf('{', dIdx);
  let depth = 0, j = open;
  for (; j < s.length; j++) {
    if (s[j] === '{') depth++;
    else if (s[j] === '}') {
      depth--;
      if (depth === 0) break;
    }
  }
  const body = s.slice(open + 1, j);
  const names = [...body.matchAll(/(?:^|\n)\s*(?:\/\*[^*]*\*\/\s*)*([A-Za-z_$][\w$]*)\s*:/g)].map(m => m[1]);
  return names;
}

// three: namespace object trong module 2739
function threeExports() {
  const i = s.indexOf('var three_module_namespaceObject = {}');
  const dIdx = s.indexOf('__webpack_require__.d(three_module_namespaceObject, {', i);
  const open = s.indexOf('{', dIdx);
  let depth = 0, j = open;
  for (; j < s.length; j++) {
    if (s[j] === '{') depth++;
    else if (s[j] === '}') {
      depth--;
      if (depth === 0) break;
    }
  }
  const body = s.slice(open + 1, j);
  return [...body.matchAll(/^\s*([A-Za-z_$][\w$]*)\s*:/gm)].map(m => m[1]);
}

const remotion = harmonyExportsOf(6740);
const three = threeExports();
fs.writeFileSync(path.join(__dirname, '..', 'recovered', 'remotion-exports.json'), JSON.stringify(remotion, null, 2));
fs.writeFileSync(path.join(__dirname, '..', 'recovered', 'three-exports.json'), JSON.stringify(three, null, 2));
console.log('remotion exports:', remotion.length);
console.log('three exports:', three.length);
console.log('remotion sample:', remotion.slice(0, 30).join(', '));
