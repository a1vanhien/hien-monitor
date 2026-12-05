const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'), 'utf8');

const probes = [
  'CONCATENATED MODULE',
  './src/',
  '../src/',
  '/src/',
  'node_modules/.pnpm',
  'webpack://',
  'webpack:///',
  'HarmonyModule',
  '__webpack_require__.r(',
];
for (const p of probes) {
  const c = s.split(p).length - 1;
  console.log(p.padEnd(28), c);
}

// dump the module-id table region
const i = s.indexOf('__webpack_modules__');
console.log('\n--- around __webpack_modules__ ---');
console.log(s.slice(i, i + 400));
