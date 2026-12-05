/**
 * Đổi thương hiệu toàn bộ app từ "TungDV Motion" sang "Hien-monitor".
 *
 * Dùng:  node tools/rebrand.js           (áp thay đổi vào recovered/ + src-asar/)
 *        node tools/rebrand.js --check   (chỉ báo cáo, không ghi file)
 *
 * VÌ SAO CÓ SCRIPT NÀY
 * -------------------
 * Bundle gốc (Electron 33 + Vite) đã minify, nhưng đã được beautify sẵn
 * trong `recovered/`. Chuỗi thương hiệu nằm rải rác hơn 130 chỗ, nên sửa
 * tay rất dễ sót. Script áp các quy tắc theo THỨ TỰ — thứ tự rất quan
 * trọng, ví dụ `tungdv-motion` phải được thay TRƯỚC `tungdvmotion`, nếu
 * không sẽ sinh ra `hien-monitormotion`.
 *
 * NHỮNG GÌ CỐ TÌNH GIỮ NGUYÊN
 * ---------------------------
 *  - `tungdv.motion.*`, `tungdv.guideRail.*`, `tungdv.canhKhung.*` — khoá
 *    cài đặt trong localStorage. Giữ nguyên để không mất cấu hình cũ.
 *  - `__tungdvAo`, `data-tungdv-da-thay` — cờ nội bộ, vô hại.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CHECK_ONLY = process.argv.includes('--check');

/** Hub mới — nơi app gọi API đăng nhập / quyền sử dụng. */
const HUB_URL = 'https://vanhiendev.ap.vn';

/** Scheme URL tùy chỉnh (protocol client) — app nhận token qua scheme này. */
const SCHEME = 'hienmonitor';

/** Định danh ứng dụng gửi lên hub (`?app=`). */
const APP_ID = 'hien-monitor';

/**
 * Quy tắc thay thế — áp theo đúng thứ tự mảng này.
 *
 * Mỗi quy tắc: [pattern, replacement]. Pattern là chuỗi thuần (không regex)
 * để tránh rủi ro escape nhầm.
 */
const RULES = [
  // --- 1. Định danh kỹ thuật (phải trước mọi quy tắc branding) ----------
  ['https://tungdv.com', HUB_URL],
  ['TUNGDV_HUB_URL', 'HIEN_HUB_URL'],
  ['tungdvmotion', SCHEME],
  ['tungdv-motion', APP_ID],
  ['TungDVMotion-Data', 'HienMonitor-Data'],
  ['TungDVMotion', 'HienMonitor'],
  ['TungDVStudio', 'HienMonitor'],
  ['tungdv-motion-thu', 'hien-monitor-thu'],
  // Tên file SQLite của bản cũ — dùng để nhận diện dữ liệu cần migrate.
  ['tungdv.db', 'hien-monitor.db'],

  // --- 2. Tên hiển thị ----------------------------------------------------
  ['TungDV Motion', 'Hien-monitor'],
  ['TungDV Studio Pro', 'Hien-monitor'],
  ['TungDVStudio Pro', 'Hien-monitor'],

  // --- 3. Còn lại: chuỗi thương hiệu rời -------------------------------
  // Cần tránh đụng các khoá `tungdv.motion.*` / `tungdv.guideRail.*` /
  // `tungdv.canhKhung.*` trong localStorage — chúng được bảo vệ bởi
  // PROTECTED_KEYS bên dưới.
  ['TungDV', 'Hien Monitor'],
  ['tungdv.com', 'vanhiendev.ap.vn'],
  ['tungdv', 'hien'],
];

/**
 * Các chuỗi KHÔNG được đụng tới.
 *
 * Chúng là khoá cài đặt trong localStorage của bản cũ — đổi tên sẽ khiến
 * người dùng mất toàn bộ tuỳ chọn đã lưu.
 */
const PROTECTED = [
  'tungdv.motion.',
  'tungdv.guideRail.',
  'tungdv.canhKhung.',
];

/** File nguồn (đã beautify) cần thay đổi. */
const TARGETS = [
  'recovered/main.index.js',
  'recovered/renderer.index.js',
  'recovered/preload.index.js',
  'src-asar/out/renderer/index.html',
];

/** Thay mọi chuỗi bị bảo vệ bằng khoá tạm, rồi khôi phục lại sau khi. */
function applyRules(text) {
  let result = text;

  // 1. Che các chuỗi bảo vệ.
  const stash = [];
  for (const key of PROTECTED) {
    while (result.includes(key)) {
      const index = result.indexOf(key);
      const placeholder = `__HIEN_PROTECTED_${stash.length}__`;
      stash.push(result.slice(index, index + key.length));
      result = result.slice(0, index) + placeholder + result.slice(index + key.length);
    }
  }

  // 2. Áp các quy tắc.
  for (const [from, to] of RULES) {
    result = result.split(from).join(to);
  }

  // 3. Khôi phục.
  stash.forEach((original, index) => {
    result = result.split(`__HIEN_PROTECTED_${index}__`).join(original);
  });

  return result;
}

/** Đếm số lần xuất hiện của một chuỗi. */
function count(text, needle) {
  return text.split(needle).length - 1;
}

function main() {
  let totalChanges = 0;

  for (const rel of TARGETS) {
    const file = path.join(ROOT, rel);
    if (!fs.existsSync(file)) {
      console.warn(`!! bỏ qua (không có): ${rel}`);
      continue;
    }

    const before = fs.readFileSync(file, 'utf8');
    const after = applyRules(before);

    if (before === after) {
      console.log(`– ${rel}: không có gì để đổi`);
      continue;
    }

    const diff =
      count(before, 'TungDV') + count(before, 'tungdv') -
      (count(after, 'TungDV') + count(after, 'tungdv'));

    totalChanges += diff;

    console.log(`✔ ${rel}: đã đổi ${diff} chỗ thương hiệu`);

    if (!CHECK_ONLY) {
      fs.writeFileSync(file, after, 'utf8');
    }
  }

  console.log(
    CHECK_ONLY
      ? `\n(kiểm tra) tổng cộng ${totalChanges} chỗ sẽ được đổi.`
      : `\n✔ Hoàn tất — ${totalChanges} chỗ thương hiệu đã được đổi.`,
  );
}

main();
