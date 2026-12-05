/**
 * Tái dựng cấu trúc project gốc từ các bundle đã giải nén.
 *
 * - Remotion: bundle KHÔNG minify, giữ marker ";// ./src/..." ⇒ khôi phục 122 file gần nguyên vẹn
 * - Main/Preload/Renderer: đã minify (mất tên biến cục bộ) ⇒ dựng lại cây thư mục + đặt lại tên export đã biết
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const RECOVERED = path.join(ROOT, 'recovered');
const PROJECT = path.join(ROOT, 'project');

function cp(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

function cpDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dst, e.name);
    if (e.isDirectory()) cpDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function main() {
  // 1) Remotion source (đã tách sẵn vào recovered/motion-src/src/...)
  const motionSrc = path.join(RECOVERED, 'motion-src', 'src');
  if (fs.existsSync(motionSrc)) {
    cpDir(motionSrc, path.join(PROJECT, 'src'));
    console.log('✔ src/ (Remotion): ' + fs.readdirSync(path.join(PROJECT, 'src')).join(', '));
  }

  // 2) Main / Preload / Renderer
  const map = [
    ['main.index.js', 'src/main/index.ts'],
    ['preload.index.js', 'src/preload/index.ts'],
    ['renderer.index.js', 'src/renderer/assets/index.tsx'],
  ];
  for (const [src, dst] of map) {
    const p = path.join(RECOVERED, src);
    if (!fs.existsSync(p)) continue;
    cp(p, path.join(PROJECT, dst));
    console.log('✔ ' + dst);
  }
  cp(path.join(RECOVERED, 'motion-code-worker.js'), path.join(PROJECT, 'src/main/motion-code-worker.js'));
  console.log('✔ src/main/motion-code-worker.js');

  // 3) file khai báo gốc
  cp(path.join(ROOT, 'src-asar', 'package.json'), path.join(PROJECT, 'package.json'));
  console.log('✔ package.json');
}

main();
