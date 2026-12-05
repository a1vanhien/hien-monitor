/**
 * Đóng gói lại app.asar sau khi bạn sửa code trong thư mục `recovered/`.
 *
 * Cách dùng:
 *   node tools/pack-asar.js                 -> đóng gói vào app/resources/app.asar
 *   node tools/pack-asar.js --out file.asar
 *
 * Yêu cầu: node_modules của app gốc nằm trong `src-asar/` (đã giải nén sẵn).
 */
const fs = require('fs');
const path = require('path');
const asar = require('@electron/asar');

const ROOT = path.join(__dirname, '..');
const RECOVERED = path.join(ROOT, 'recovered');
const SRC_ASAR = path.join(ROOT, 'src-asar');
const APP = path.join(ROOT, 'app');
const TARGET_ASAR = path.join(APP, 'resources', 'app.asar');
const STAGING = path.join(ROOT, 'asar-staging');

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

async function main() {
  const outIdx = process.argv.indexOf('--out');
  const outFile = outIdx > -1 ? path.resolve(process.argv[outIdx + 1]) : TARGET_ASAR;

  fs.rmSync(STAGING, { recursive: true, force: true });
  copyDir(SRC_ASAR, STAGING);

  const mapping = [
    ['main.index.js', 'out/main/index.js'],
    ['preload.index.js', 'out/preload/index.js'],
    ['motion-code-worker.js', 'out/main/motion-code-worker.js'],
    ['renderer.index.js', 'out/renderer/assets/index-d8fd45-X.js'],
    // Module tự sửa tham số hình học (main/index.js require tương đối)
    ['tu-sua-tham-so.js', 'out/main/tu-sua-tham-so.js'],
    // Module tự sửa biến chưa khai báo (ReferenceError)
    ['tu-sua-bien-chua-khai-bao.js', 'out/main/tu-sua-bien-chua-khai-bao.js'],
  ];
  for (const [src, dst] of mapping) {
    const p = path.join(RECOVERED, src);
    if (!fs.existsSync(p)) { console.warn('!! bỏ qua (không có): ' + src); continue; }
    const target = path.join(STAGING, dst);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(p, target);
    console.log('✔ ' + dst + '  <-  ' + src);
  }

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  if (fs.existsSync(outFile)) fs.copyFileSync(outFile, outFile + '.bak');
  fs.rmSync(outFile + '.unpacked', { recursive: true, force: true });

  // Giữ nguyên các thư mục unpack (native module) như bản gốc
  const unpackDirs = JSON.parse(
    fs.readFileSync(path.join(RECOVERED, 'unpack-dirs.json'), 'utf8')
  );
  const names = unpackDirs.map(d => d.replace(/^node_modules\//, ''));
  // minimatch cần forward-slash trên Windows
  const unpackGlob = path.join(STAGING, 'node_modules', '{' + names.join(',') + '}', '**').replace(/\\/g, '/');

  await asar.createPackageWithOptions(STAGING, outFile, {
    unpack: unpackGlob,
    globOptions: { dot: true },
  });

  console.log('\nĐã tạo: ' + outFile + '  (' + (fs.statSync(outFile).size / 1048576).toFixed(1) + ' MB)');
  console.log('Chạy thử: "' + path.join(APP, 'Hien-monitor.exe') + '"');
}

main();
