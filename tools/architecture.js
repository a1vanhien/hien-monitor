/**
 * Tóm tắt kiến trúc: liệt kê các nhóm hàm chính trong main + renderer,
 * dựa trên tên hàm gốc đã được giữ (tiếng Việt không dấu) trong bundle.
 */
const fs = require('fs');
const path = require('path');

const RECOVERED = path.join(__dirname, '..', 'recovered');

function topLevel(src) {
  const lines = src.split('\n');
  const out = [];
  lines.forEach((l, i) => {
    const m = /^  (?:async )?function ([A-Za-z_$][\w$]*)\(/.exec(l) ||
              /^  const ([A-Za-z_$][\w$]*) = (?:async )?\(/.exec(l) ||
              /^  const ([A-Za-z_$][\w$]*) = function/.exec(l);
    if (m) out.push({ name: m[1], line: i + 1 });
  });
  return out;
}

const main = fs.readFileSync(path.join(RECOVERED, 'main.index.js'), 'utf8');
const rend = fs.readFileSync(path.join(RECOVERED, 'renderer.index.js'), 'utf8');

console.log('=== MAIN: ' + topLevel(main).length + ' hàm top-level ===');
const mw = topLevel(main);
// nhóm theo tiền tố ngữ nghĩa
const groups = {};
for (const f of mw) {
  const n = f.name;
  let g = 'khác';
  if (/^(chay|dung|render|xuất|khung|boi|canh|maMau|mau)/i.test(n)) g = 'motion-render';
  else if (/^(tach|hatGiong|speaker|voice|gio)/i.test(n)) g = 'audio/tts';
  else if (/^(mo|open|dung|chrome|browser|playwright|tab)/i.test(n)) g = 'browser/AI';
  else if (/^(luu|ghi|doc|history|project|video|db|kn|setting)/i.test(n)) g = 'db/history';
  else if (/^(model|download|tai|dl)/i.test(n)) g = 'download/model';
  else if (/^(path|thuMuc|dataDir)/i.test(n)) g = 'paths';
  else if (/^(auth|login|logout|status)/i.test(n)) g = 'auth';
  groups[g] = (groups[g] || 0) + 1;
}
for (const [g, c] of Object.entries(groups).sort((a, b) => b[1] - a[1])) {
  console.log('  ' + g.padEnd(16) + c);
}

console.log('\n=== MAIN: các hàm được export (API nội bộ) ===');
const exp = fs.readFileSync(path.join(RECOVERED, 'main.index.js.exports.json'), 'utf8');
console.log(Object.keys(JSON.parse(exp)).join(', '));

console.log('\n=== RENDERER: ' + topLevel(rend).length + ' hàm top-level ===');
