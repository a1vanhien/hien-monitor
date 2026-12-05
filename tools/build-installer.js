/**
 * Đóng gói bản cài đặt NSIS cho Hien-monitor.
 *
 * VÌ SAO KHÔNG DÙNG `electron-builder` THEO CÁCH THÔNG THƯỜNG
 * -----------------------------------------------------------
 * Bản gốc được đóng gói từ TypeScript (`project/src`), nhưng mã nguồn đó
 * chỉ là bundle đã beautify — build lại từ nó sẽ tạo ra một app KHÁC
 * hẳn (mất toàn bộ native module đã giải nén sẵn, mất tài nguyên video
 * mẫu, v.v.). Vì vậy app đã được repack thủ công vào `app/` (xem
 * `tools/build.js`), và script này chỉ đóng gói thư mục đó thành installer.
 *
 * Các bước:
 *   1. Copy `app/` → `dist/win-unpacked/`.
 *   2. Chạy `electron-builder --prepackaged dist/win-unpacked`.
 *
 * Dùng:  node tools/build-installer.js
 */

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TOOLS = __dirname;
const APP = path.join(ROOT, 'app');
const DIST = path.join(ROOT, 'dist');
const WIN_UNPACKED = path.join(DIST, 'win-unpacked');
const CONFIG = path.join(ROOT, 'electron-builder.yml');

/** Copy đệ quy, giữ nguyên cấu trúc. */
function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

function main() {
  if (!fs.existsSync(APP)) {
    console.error('✗ Không có thư mục app/ — hãy chạy `node tools/build.js` trước.');
    process.exitCode = 1;
    return;
  }

  const exe = path.join(APP, 'Hien-monitor.exe');
  if (!fs.existsSync(exe)) {
    console.error('✗ Không có app/Hien-monitor.exe — hãy chạy `node tools/build.js` trước.');
    process.exitCode = 1;
    return;
  }

  // --- 1. Chuẩn bị thư mục đóng gói -------------------------------------
  console.log('→ Chuẩn bị dist/win-unpacked …');
  fs.rmSync(WIN_UNPACKED, { recursive: true, force: true });
  copyDir(APP, WIN_UNPACKED);

  // File log của bản gốc không cần thiết trong bản phát hành.
  fs.rmSync(path.join(WIN_UNPACKED, 'debug.log'), { force: true });

  // Bản sao `.orig` của exe chỉ dùng để vá fuse trong lúc dev — không được
  // đưa vào bản phát hành (nó làm tăng dung lượng installer ~180 MB).
  for (const entry of fs.readdirSync(WIN_UNPACKED)) {
    if (entry.endsWith('.exe.orig') || entry.endsWith('.orig')) {
      fs.rmSync(path.join(WIN_UNPACKED, entry), { force: true });
      console.log(`   (bỏ qua ${entry})`);
    }
  }

  // --- 2. Đóng gói ------------------------------------------------------
  console.log('\n→ Chạy electron-builder --prepackaged …\n');

  // Gọi trực tiếp entry-point JS thay vì tệp `.cmd` — đường dẫn dự án có
  // khoảng trắng ("hien monitor") và `.cmd` sẽ bị `cmd.exe` cắt sai.
  const builderCli = path.join(TOOLS, 'node_modules', 'electron-builder', 'out', 'cli', 'cli.js');

  execFileSync(
    process.execPath,
    [builderCli, '--prepackaged', WIN_UNPACKED, '--config', CONFIG],
    { cwd: ROOT, stdio: 'inherit' },
  );

  // --- 3. Báo cáo -------------------------------------------------------
  console.log('\n✔ Đã đóng gói xong. Các tệp trong dist/:');
  for (const entry of fs.readdirSync(DIST)) {
    const full = path.join(DIST, entry);
    if (fs.statSync(full).isFile()) {
      console.log(`   ${entry}  (${(fs.statSync(full).size / 1048576).toFixed(1)} MB)`);
    }
  }
}

main();
