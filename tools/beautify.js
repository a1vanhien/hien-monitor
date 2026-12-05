/**
 * Beautify các file đã giải nén từ app.asar bằng prettier (giữ nguyên semantics).
 */
const fs = require('fs');
const path = require('path');
const prettier = require('prettier');

const RECOVERED = path.join(__dirname, '..', 'recovered');
const SRC_ASAR = path.join(__dirname, '..', 'src-asar');

const jobs = [
  { src: path.join(SRC_ASAR, 'out', 'main', 'index.js'), out: path.join(RECOVERED, 'main.index.js') },
  { src: path.join(SRC_ASAR, 'out', 'preload', 'index.js'), out: path.join(RECOVERED, 'preload.index.js') },
  { src: path.join(SRC_ASAR, 'out', 'main', 'motion-code-worker.js'), out: path.join(RECOVERED, 'motion-code-worker.js') },
  { src: path.join(SRC_ASAR, 'out', 'renderer', 'assets', 'index-d8fd45-X.js'), out: path.join(RECOVERED, 'renderer.index.js') },
];

async function main() {
  for (const j of jobs) {
    const code = fs.readFileSync(j.src, 'utf8');
    const formatted = await prettier.format(code, {
      parser: 'babel',
      printWidth: 110,
      tabWidth: 2,
      singleQuote: false,
      bracketSpacing: false,
      arrowParens: 'always',
    });
    fs.writeFileSync(j.out, formatted);
    console.log('✔ ' + path.basename(j.out) + '  ' + (formatted.length / 1024).toFixed(0) + ' KB');
  }
}

main();
