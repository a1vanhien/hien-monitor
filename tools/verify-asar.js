/**
 * Kiểm tra app.asar sau khi đóng gói lại.
 *
 * 1. Xác nhận các chuỗi thương hiệu cũ ĐÃ BIẾN MẤT.
 * 2. Xác nhận các chuỗi mới CÓ MẶT.
 * 3. Liệt kê những chỗ còn sót lại (khoá localStorage được giữ nguyên
 *    theo chủ đích — xem `tools/rebrand.js`).
 *
 * Dùng:  node tools/verify-asar.js
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const asar = require('@electron/asar');

const ROOT = path.join(__dirname, '..');
const ASAR = path.join(ROOT, 'app', 'resources', 'app.asar');

/**
 * Chuỗi KHÔNG được còn xuất hiện.
 *
 * `tungdv-motion` không nằm ở đây: tên thư mục dữ liệu người dùng cũ được
 * giữ lại có chủ đích, để `migrateUserDataDir()` nhận biết thư mục cần
 * chuyển sang `Hien-monitor` khi chạy lần đầu.
 */
const FORBIDDEN = ['TungDV Motion', 'tungdvmotion', 'https://tungdv.com'];

/** Chuỗi BẮT BUỘC phải xuất hiện — theo từng file. */
const REQUIRED = {
  'out/main/index.js': [
    'Hien-monitor',
    'hienmonitor',
    'https://vanhiendev.ap.vn',
    '/api/desktop/auth',
    '/api/me/entitlements',
    '/api/public/posts',
    '/api/version/',
  ],
  'out/preload/index.js': [],
  'out/renderer/assets/index-d8fd45-X.js': ['Hien-monitor', 'vanhiendev.ap.vn'],
  'out/renderer/index.html': ['Hien-monitor', 'https://vanhiendev.ap.vn'],
};

/**
 * Chuỗi được phép còn lại.
 *
 *  - `tungdv.motion.*` / `tungdv.guideRail.*` / `tungdv.canhKhung.*` — khoá
 *    cài đặt trong localStorage của bản cũ, giữ nguyên để không mất tuỳ chọn.
 *  - `tungdv.db` — tên file SQLite cũ, dùng để nhận biết dữ liệu cần
 *    migrate sang `hien-monitor.db`.
 *  - `tungdv-motion` — tên thư mục dữ liệu người dùng cũ, dùng để nhận biết
 *    thư mục cần chuyển sang `Hien-monitor` khi chạy lần đầu.
 */
const ALLOWED = [
  'tungdv.motion.',
  'tungdv.guideRail.',
  'tungdv.canhKhung.',
  'tungdv.db',
  'tungdv-motion',
];

/**
 * Giải nén asar ra thư mục tạm và trả về nội dung các file cần kiểm tra.
 *
 * `asar.extractFile` trên Windows không phân giải được đường dẫn sâu bên
 * trong, nên archive được giải nén toàn bộ (chỉ mất vài giây) và các file
 * được đọc từ đĩa.
 */
function extractTargets(files) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hien-verify-'));
  asar.extractAll(ASAR, tmp);

  const result = new Map();
  for (const file of files) {
    const full = path.join(tmp, ...file.split('/'));
    result.set(file, fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : null);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  return result;
}

function main() {
  if (!fs.existsSync(ASAR)) {
    console.error('✗ Không có ' + ASAR);
    process.exitCode = 1;
    return;
  }

  const files = [
    'out/main/index.js',
    'out/preload/index.js',
    'out/renderer/assets/index-d8fd45-X.js',
    'out/renderer/index.html',
  ];

  let failed = false;
  const contents = extractTargets(files);

  for (const file of files) {
    const text = contents.get(file);

    if (text === null) {
      console.error(`✗ Không đọc được ${file}`);
      failed = true;
      continue;
    }

    console.log(`\n--- ${file}`);

    for (const needle of FORBIDDEN) {
      const count = text.split(needle).length - 1;
      if (count > 0) {
        console.error(`  ✗ vẫn còn "${needle}" (${count} lần)`);
        failed = true;
      }
    }

    for (const needle of REQUIRED[file] ?? []) {
      if (!text.includes(needle)) {
        console.error(`  ✗ thiếu "${needle}"`);
        failed = true;
      }
    }

    // Những chỗ "tungdv" còn sót — chỉ được là khoá được bảo vệ.
    const leftovers = new Set();
    let index = -1;
    while ((index = text.indexOf('tungdv', index + 1)) !== -1) {
      const slice = text.slice(index, index + 40);
      if (!ALLOWED.some((a) => slice.startsWith(a))) leftovers.add(slice.split(/[^\w.-]/)[0]);
    }
    if (leftovers.size > 0) {
      console.log(`  ⚠ còn sót: ${[...leftovers].join(', ')}`);
    } else {
      console.log('  ✔ không còn chuỗi thương hiệu cũ');
    }
  }

  console.log(failed ? '\n✗ Kiểm tra thất bại.' : '\n✔ Kiểm tra đạt.');
  if (failed) process.exitCode = 1;
}

main();
