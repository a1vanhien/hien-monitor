/**
 * Buoc 1: dua ve dang ES module de tao import statements.
 *
 * Bundle webpack noi tat ca app source vao mot scope phang (ModuleConcatenation).
 * Ta bien moi tep thanh mot "module" rieng:
 *   - giu nguyen code
 *   - ghi chu index: ten nao -> tep nao
 * Sau do buoc 2 se sinh import/export giua cac tep.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'recovered', 'motion-src', 'src');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

function main() {
  const files = walk(SRC).filter(f => /\.(ts|tsx)$/.test(f));
  const index = {};
  for (const f of files) {
    const rel = path.relative(SRC, f).replace(/\\/g, '/');
    const code = fs.readFileSync(f, 'utf8');
    const names = [];
    const re = /^(?:export\s+)?(?:const|let|var|function|class|async function)\s+([A-Za-z_$][\w$]*)/gm;
    let m;
    const seen = new Set();
    while ((m = re.exec(code))) {
      if (seen.has(m[1])) continue;
      seen.add(m[1]);
      names.push(m[1]);
    }
    index[rel] = names;
  }
  fs.writeFileSync(path.join(ROOT, 'recovered', 'motion-index.json'), JSON.stringify(index, null, 2));
  console.log('đã lập index cho', Object.keys(index).length, 'file');
}

main();
