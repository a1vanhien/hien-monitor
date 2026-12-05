const fs = require('fs');
const path = require('path');
const files = {
  main: path.join(__dirname, '..', 'recovered', 'main.index.js'),
  preload: path.join(__dirname, '..', 'recovered', 'preload.index.js'),
  renderer: path.join(__dirname, '..', 'recovered', 'renderer.index.js'),
};
const patterns = [
  /^\/\/ (src\/[^\n]+)$/gm,
  /^\/\/#region (.*)$/gm,
  /^\/\/#endregion$/gm,
  /^\/\/ (.*\.(ts|tsx|js|jsx))$/gm,
];
for (const [k, f] of Object.entries(files)) {
  const s = fs.readFileSync(f, 'utf8');
  console.log('=== ' + k + ' (' + s.length + ') ===');
  for (const re of patterns) {
    const hits = [...s.matchAll(re)].map(m => m[1] || m[0]);
    console.log('  pattern', re.source.slice(0, 40), '=>', hits.length);
    if (hits.length && hits.length < 400) console.log('   ', [...new Set(hits)].slice(0, 25).join(' | '));
  }
}
