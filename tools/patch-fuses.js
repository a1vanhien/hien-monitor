/**
 * Patch byte fuse "EnableEmbeddedAsarIntegrityValidation" trong file exe của Electron.
 *
 * Bản gốc có nhúng SHA256 của app.asar vào exe (resource ELECTRONASARINTEGRITY).
 * Khi bạn repack app.asar, hash cũ không còn khớp => app báo
 * "Integrity check failed for asar archive" và từ chối chạy.
 *
 * Cách sửa: đặt byte fuse index 4 (EnableEmbeddedAsarIntegrityValidation) = '0' (DISABLE).
 *
 * Dùng: node tools/patch-fuses.js "app/Hien-monitor.exe"
 */
const fs = require('fs');
const path = require('path');

const SENTINEL = Buffer.from('dL7pKGdnNz796PbbjQWNKmHXBZaB9tsX');
const FUSE_INDEX = {
  RunAsNode: 0,
  EnableCookieEncryption: 1,
  EnableNodeOptionsEnvironmentVariable: 2,
  EnableNodeCliInspectArguments: 3,
  EnableEmbeddedAsarIntegrityValidation: 4,
  OnlyLoadAppFromAsar: 5,
  LoadBrowserProcessSpecificV8Snapshot: 6,
  GrantFileProtocolExtraPrivileges: 7,
};

function main() {
  const exe = process.argv[2] || path.join(__dirname, '..', 'app', 'Hien-monitor.exe');
  const buf = fs.readFileSync(exe);
  const i = buf.indexOf(SENTINEL);
  if (i < 0) {
    console.error('Không tìm thấy fuse sentinel trong: ' + exe);
    process.exit(1);
  }
  const verOff = i + 32;
  const lenOff = i + 33;
  const fuseOff = i + 34;
  const ver = buf[verOff];
  const len = buf[lenOff];
  const state = buf.slice(fuseOff, fuseOff + len).toString('latin1');
  console.log('Fuse version:', ver, ' len:', len, ' state:', JSON.stringify(state));

  // Chỉ tắt integrity validation (index 4)
  if (buf[fuseOff + FUSE_INDEX.EnableEmbeddedAsarIntegrityValidation] !== 48) {
    buf[fuseOff + FUSE_INDEX.EnableEmbeddedAsarIntegrityValidation] = 48; // '0' = DISABLE
    fs.writeFileSync(exe, buf);
    console.log('✔ Đã tắt EnableEmbeddedAsarIntegrityValidation.');
  } else {
    console.log('- Fuse integrity đã DISABLE sẵn.');
  }
  console.log('  state sau patch:', JSON.stringify(buf.slice(fuseOff, fuseOff + len).toString('latin1')));
}

main();
