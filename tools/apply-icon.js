/**
 * Thay icon ứng dụng bằng file `icon.png` do người dùng cung cấp.
 *
 * Dùng:  node tools/apply-icon.js [duong-dan-icon.png]
 *
 * Script làm 3 việc:
 *   1. Sinh `icon.ico` (đủ kích thước 16→256) để Electron dùng làm icon cửa sổ
 *      và electron-builder dùng khi đóng gói installer.
 *   2. Ghi đè logo trong renderer (`out/renderer/assets/logo-401i_GH2.png`) —
 *      đây là ảnh logo hiện trên cửa sổ app.
 *   3. Vá icon vào file exe (`app/Hien-monitor.exe`) bằng rcedit, để icon
 *      hiện đúng trên desktop / taskbar / trình quản lý tập tin.
 */

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TOOLS = __dirname;
const SRC_ICON = path.resolve(process.argv[2] || path.join(ROOT, 'icon.png'));
const BUILD_DIR = path.join(ROOT, 'build');
const BUILD_RES = path.join(ROOT, 'build-resources');
const RENDERER_LOGO = path.join(ROOT, 'src-asar', 'out', 'renderer', 'assets', 'logo-401i_GH2.png');
const EXE = path.join(ROOT, 'app', 'Hien-monitor.exe');
const RCEDIT = path.join(TOOLS, 'node_modules', 'electron-winstaller', 'vendor', 'rcedit.exe');

/** sharp nằm trong node_modules của `vanhiendev` — dùng lại để khỏi cài thêm. */
const sharp = require(path.join(ROOT, 'vanhiendev', 'node_modules', 'sharp'));

const ICO_SIZES = [16, 24, 32, 48, 64, 128, 256];

function log(msg) {
  console.log(msg);
}

/** Chuẩn hoá ảnh về PNG vuông, nền trong suốt, canh giữa. */
async function chuanHoa(input) {
  const img = sharp(input);
  const meta = await img.metadata();
  const size = Math.max(meta.width || 0, meta.height || 0);
  if (!size) throw new Error(`Ảnh không đọc được kích thước: ${input}`);
  const buf = await sharp(input)
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  return buf;
}

/**
 * Dựng ảnh BMP (DIB) cho một kích thước — dùng làm entry trong file .ico.
 *
 * Cấu trúc: BITMAPINFOHEADER (40 byte) + pixel BGRA (XOR) + mặt nạ 1bpp (AND).
 * Ảnh được lưu từ dưới lên trên nên phải đảo chiều Y.
 */
function taoDib(rgba, size) {
  const header = Buffer.alloc(40);
  header.writeUInt32LE(40, 0); // biSize
  header.writeInt32LE(size, 4); // biWidth
  header.writeInt32LE(size * 2, 8); // biHeight (XOR + AND)
  header.writeUInt16LE(1, 12); // biPlanes
  header.writeUInt16LE(32, 14); // biBitCount
  header.writeUInt32LE(0, 16); // biCompression = BI_RGB
  const rowSize = size * 4;
  const xorSize = rowSize * size;
  const andRowSize = Math.ceil(size / 32) * 4;
  const andSize = andRowSize * size;
  header.writeUInt32LE(xorSize + andSize, 20); // biSizeImage

  const xor = Buffer.alloc(xorSize);
  for (let y = 0; y < size; y++) {
    const srcRow = (size - 1 - y) * size * 4;
    const dstRow = y * rowSize;
    for (let x = 0; x < size; x++) {
      const s = srcRow + x * 4;
      const d = dstRow + x * 4;
      xor[d] = rgba[s + 2]; // B
      xor[d + 1] = rgba[s + 1]; // G
      xor[d + 2] = rgba[s]; // R
      xor[d + 3] = rgba[s + 3]; // A
    }
  }
  // Mặt nạ AND: với ảnh 32-bit có alpha thì để 0 (trong suốt dùng alpha).
  const and = Buffer.alloc(andSize);
  return Buffer.concat([header, xor, and]);
}

/**
 * Tự dựng file .ico.
 *
 * Dùng entry BMP/DIB (không dùng PNG) vì Windows Explorer và một số nơi
 * khác không đọc được entry PNG trong .ico.
 *
 * Định dạng ICO: header 6 byte + mỗi entry 16 byte + dữ liệu ảnh.
 */
function taoIco(anh) {
  const entries = [];
  const datas = [];
  let offset = 6 + 16 * anh.length;
  for (const { size, data } of anh) {
    entries.push({
      width: size >= 256 ? 0 : size,
      height: size >= 256 ? 0 : size,
      colors: 0,
      reserved: 0,
      planes: 1,
      bitCount: 32,
      bytes: data.length,
      offset,
    });
    datas.push(data);
    offset += data.length;
  }
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = icon
  header.writeUInt16LE(anh.length, 4);
  const dir = Buffer.alloc(16 * anh.length);
  entries.forEach((e, i) => {
    const o = i * 16;
    dir.writeUInt8(e.width, o);
    dir.writeUInt8(e.height, o + 1);
    dir.writeUInt8(e.colors, o + 2);
    dir.writeUInt8(e.reserved, o + 3);
    dir.writeUInt16LE(e.planes, o + 4);
    dir.writeUInt16LE(e.bitCount, o + 6);
    dir.writeUInt32LE(e.bytes, o + 8);
    dir.writeUInt32LE(e.offset, o + 12);
  });
  return Buffer.concat([header, dir, ...datas]);
}

async function main() {
  if (!fs.existsSync(SRC_ICON)) {
    console.error('✗ Không có file icon: ' + SRC_ICON);
    process.exitCode = 1;
    return;
  }
  log('→ Đọc icon: ' + SRC_ICON);
  const base = await chuanHoa(SRC_ICON);

  // --- 1. icon.ico cho Electron / electron-builder ------------------------
  fs.mkdirSync(BUILD_DIR, { recursive: true });
  fs.mkdirSync(BUILD_RES, { recursive: true });
  const anh = [];
  for (const size of ICO_SIZES) {
    const { data } = await sharp(base)
      .resize(size, size)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    anh.push({ size, data: taoDib(data, size) });
  }
  const icoPath = path.join(BUILD_DIR, 'icon.ico');
  fs.writeFileSync(icoPath, taoIco(anh));
  log(`✔ build/icon.ico (${ICO_SIZES.join(', ')}) — ${(fs.statSync(icoPath).size / 1024).toFixed(1)} KB`);

  // electron-builder (chế độ --prepackaged) đọc icon từ build-resources.
  fs.copyFileSync(icoPath, path.join(BUILD_RES, 'icon.ico'));
  fs.writeFileSync(path.join(BUILD_RES, 'icon.png'), await sharp(base).resize(256, 256).png().toBuffer());
  log('✔ build-resources/icon.ico + icon.png');

  // --- 2. Logo trong cửa sổ app (renderer) ------------------------------
  if (fs.existsSync(RENDERER_LOGO)) {
    fs.copyFileSync(RENDERER_LOGO, RENDERER_LOGO + '.bak');
    fs.writeFileSync(RENDERER_LOGO, await sharp(base).resize(500, 500).png().toBuffer());
    log('✔ out/renderer/assets/logo-401i_GH2.png (logo trên cửa sổ app)');
  }

  // --- 3. Icon trong file exe -------------------------------------------
  if (fs.existsSync(EXE) && fs.existsSync(RCEDIT)) {
    const tmpIco = path.join(TOOLS, '.icon-tmp.ico');
    fs.writeFileSync(tmpIco, taoIco(anh));
    try {
      execFileSync(RCEDIT, [EXE, '--set-icon', tmpIco], { stdio: 'inherit' });
      log('✔ Đã gắn icon mới vào app/Hien-monitor.exe');
    } catch (e) {
      console.warn('⚠ Không vá được icon vào exe: ' + e.message);
    } finally {
      fs.rmSync(tmpIco, { force: true });
    }
  } else {
    log('⚠ Bỏ qua bước vá exe (thiếu file exe hoặc rcedit).');
  }

  log('\n✔ Xong. Nhớ đóng gói lại app.asar (node tools/pack-asar.js) để áp logo mới.');
}

main().catch((e) => {
  console.error('✗ Lỗi:', e);
  process.exitCode = 1;
});
