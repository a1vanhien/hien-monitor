/**
 * Quy trình đầy đủ: sửa code -> đóng gói lại app.asar -> vá fuse -> chạy app.
 *
 * Dùng:  node tools/build.js
 *        node tools/build.js --run      (chạy app sau khi build)
 */
const { execFileSync, spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');
const TOOLS = __dirname;
const EXE = path.join(ROOT, 'app', 'Hien-monitor.exe');
const EXE_ORIG = EXE + '.orig';

function run(script, args = []) {
  console.log('\n=== ' + script + ' ===');
  execFileSync(process.execPath, [path.join(TOOLS, script), ...args], { stdio: 'inherit', cwd: ROOT });
}

function main() {
  // 1. Bảo đản có bản exe gốc để khôi phục
  if (!fs.existsSync(EXE_ORIG) && fs.existsSync(EXE)) {
    fs.copyFileSync(EXE, EXE_ORIG);
    console.log('Đã lưu bản gốc: ' + EXE_ORIG);
  }

  // 2. Đóng gói app.asar từ recovered/
  run('pack-asar.js');

  // 3. Vá fuse asar integrity (bắt buộc sau mỗi lần repack)
  run('patch-fuses.js', [EXE]);

  console.log('\n✔ Hoàn tất. Mở "' + EXE + '" để chạy.');

  if (process.argv.includes('--run')) {
    console.log('\nĐang chạy app...');
    spawn(EXE, [], { detached: true, stdio: 'ignore' }).unref();
  }
}

main();
