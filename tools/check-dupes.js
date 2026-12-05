/**
 * Kiem tra trung ten giua cac file (pham vi phang cua webpack).
 * Trong bundle concat, ten trung se bi webpack doi ten -> can biet ten THAT.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'recovered', 'motion-src');
const index = JSON.parse(fs.readFileSync(path.join(ROOT, 'recovered', 'motion-src', '_index.json'), 'utf8'));

const declRe = /^(?:export\s+)?(?:const|let|var|function|class|async function)\s+([A-Za-z_$][\w$]*)/gm;
const byName = new Map();
for (const entry of index) {
  const f = path.join(SRC, entry.file);
  const code = fs.readFileSync(f, 'utf8');
  let m;
  const seen = new Set();
  while ((m = declRe.exec(code))) {
    if (seen.has(m[1])) continue;
    seen.add(m[1]);
    if (!byName.has(m[1])) byName.set(m[1], []);
    byName.get(m[1]).push(entry.file);
  }
}
const dupes = [...byName.entries()].filter(([, v]) => v.length > 1);
console.log('tên bị trùng giữa các file:', dupes.length);
for (const [n, v] of dupes) console.log('  ', n, '=>', v.join(' | '));
