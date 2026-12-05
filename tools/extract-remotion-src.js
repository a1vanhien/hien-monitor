/**
 * Tách Remotion bundle (webpack, KHÔNG minify) về lại từng file source gốc.
 *
 * Bundle giữ marker ";// ./<path>" cho MỌI module (kể cả vendor trong node_modules).
 * Ta cắt tại mọi marker => mỗi file khôi phục đúng ranh giới module gốc.
 * Chỉ giữ lại các module thuộc ./src/ ; vendor được tách riêng vào vendor/.
 */
const fs = require('fs');
const path = require('path');

const BUNDLE = path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js');
const OUT = path.join(__dirname, '..', 'recovered', 'motion-src');

function main() {
  const s = fs.readFileSync(BUNDLE, 'utf8');

  const start = s.indexOf('var __webpack_modules__ = ({');
  const end = s.indexOf('\n/***/ })', start);
  const body = s.slice(start, end);

  // mọi marker: ";// ./path\n"
  const markerRe = /;\/\/ (\.\/[^\n]+)\n/g;
  const marks = [];
  let m;
  while ((m = markerRe.exec(body))) marks.push({ file: m[1], at: m.index, len: m[0].length });
  console.log('tất cả marker:', marks.length);

  // module chứa app source
  const modRe = /\/\*\*\*\/ (\d+)\n\(([^)]*)\) \{\n/g;
  const mods = [];
  while ((m = modRe.exec(body))) mods.push({ id: m[1], at: m.index, len: m[0].length });
  const appMarks = marks.filter(x => x.file.startsWith('./src/'));
  let hostIdx = -1;
  for (let i = 0; i < mods.length; i++) {
    const st = mods[i].at, en = i + 1 < mods.length ? mods[i + 1].at : body.length;
    if (appMarks.filter(x => x.at >= st && x.at < en).length > appMarks.length * 0.5) { hostIdx = i; break; }
  }
  if (hostIdx < 0) throw new Error('không tìm thấy module chứa app source');
  console.log('host module:', mods[hostIdx].id);

  const hostStart = mods[hostIdx].at + mods[hostIdx].len;
  const hostEnd = hostIdx + 1 < mods.length ? mods[hostIdx + 1].at : body.length;
  const host = body.slice(hostStart, hostEnd);

  // marker trong host
  const local = [];
  const localRe = /;\/\/ (\.\/[^\n]+)\n/g;
  while ((m = localRe.exec(host))) local.push({ file: m[1], at: m.index, len: m[0].length });

  let app = 0, vendor = 0;
  const index = [];
  for (let i = 0; i < local.length; i++) {
    const from = local[i].at + local[i].len;
    const to = i + 1 < local.length ? local[i + 1].at : host.length;
    let code = host.slice(from, to);
    code = code.replace(/\n\/\*\*\*\/ \}\s*,?\s*$/, '');
    code = code.trimEnd() + '\n';

    const isApp = local[i].file.startsWith('./src/');
    const rel = isApp
      ? local[i].file.replace(/^\.\//, '')
      : path.join('vendor', local[i].file.replace(/^\.\//, ''));
    const dest = path.join(OUT, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, code, 'utf8');
    if (isApp) { app++; index.push({ file: local[i].file.replace(/^\.\//, ''), bytes: code.length }); }
    else vendor++;
  }
  console.log('file app:', app, '| file vendor:', vendor);
  fs.writeFileSync(path.join(OUT, '_index.json'), JSON.stringify(index, null, 2));
}

main();
