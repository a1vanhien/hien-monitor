const fs = require('fs');
const path = require('path');

function probe(file, label) {
  const s = fs.readFileSync(file, 'utf8');
  console.log('=== ' + label + ' (' + s.length + ' bytes) ===');
  console.log('  use strict count :', s.split("'use strict'").length - 1);
  console.log('  "use strict" cnt :', s.split('"use strict"').length - 1);
  console.log('  __esModule      :', s.split('__esModule').length - 1);
  console.log('  Object.defineProperty(exports:', s.split('Object.defineProperty(exports').length - 1);
  console.log('  exports.        :', s.split('exports.').length - 1);
  console.log('  module.exports  :', s.split('module.exports').length - 1);
  console.log('  require(        :', s.split('require(').length - 1);
  console.log('  import(         :', s.split('import(').length - 1);
  console.log('  __vite_         :', s.split('__vite_').length - 1);
  console.log('  __rollup        :', s.split('__rollup').length - 1);
  console.log('  __webpack       :', s.split('__webpack').length - 1);
  console.log('  _interop        :', s.split('_interop').length - 1);
  console.log('  head:', JSON.stringify(s.slice(0, 160)));
  console.log();
}

const A = path.join(__dirname, '..', 'src-asar', 'out');
probe(path.join(A, 'main', 'index.js'), 'main/index.js');
probe(path.join(A, 'preload', 'index.js'), 'preload/index.js');
probe(path.join(A, 'main', 'chunks', 'three.core-DPVtk_x9.js'), 'main/chunks/three.core');
probe(path.join(A, 'renderer', 'assets', 'index-d8fd45-X.js'), 'renderer/assets/index');
