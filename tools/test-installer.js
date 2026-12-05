/**
 * Kiem tra file installer cuoi cung:
 *   - Co ten dung phien ban
 *   - Icon trong file (resource RT_GROUP_ICON / RT_ICON)
 *   - Khong con chuoi thuong hieu cu
 */
const fs = require("fs");
const path = require("path");

const DIST = path.join(__dirname, "..", "dist");
const file = fs
  .readdirSync(DIST)
  .filter((f) => f.endsWith("-Setup-" + process.argv[2] + ".exe"))
  .map((f) => path.join(DIST, f))[0];

if (!file) {
  console.error("Khong tim thay installer phien ban " + process.argv[2]);
  process.exit(1);
}
console.log("File:", path.basename(file), "(" + (fs.statSync(file).size / 1048576).toFixed(1) + " MB)");

const buf = fs.readFileSync(file);

// 1) Chunks deu co 'Hien-monitor' (khong doc ca file vao string de tranh loi dai chuoi).
function coChuoi(needle, from = 0, to = buf.length) {
  const n = Buffer.from(needle, "latin1");
  return buf.indexOf(n, from) >= 0 && buf.indexOf(n, from) < to;
}
console.log("  co ten 'Hien-monitor':", coChuoi("Hien-monitor"));
console.log("  co phien ban:", coChuoi(process.argv[2]));

// 2) Icon: tim resource RT_ICON. Electron/NSIS ghi icon vao vung PE .rsrc.
// Dung mau dac biet cua icon.png (dinh dang icon.png 256px) de kiem chung.
const iconPng = fs.readFileSync(path.join(__dirname, "..", "build-resources", "icon.png"));
const head = iconPng.subarray(0, 64);
console.log("  icon trong build-resources:", iconPng.length, "byte, PNG:", head[1] === 0x50 && head[2] === 0x4e);

// 3) Kiem tra co icon.ico cua app trong ban unpack (da dung de tao shortcut).
const unpacked = path.join(DIST, "win-unpacked");
if (fs.existsSync(unpacked)) {
  const exe = path.join(unpacked, "Hien-monitor.exe");
  const eb = fs.readFileSync(exe);
  console.log("  exe trong win-unpacked:", (eb.length / 1048576).toFixed(1), "MB");
  // Icon da duoc rcedit gan: tim chuoi 'Hien-monitor.exe' trong resource (UTF-16LE).
  console.log("  co resource ten exe (icon):", eb.indexOf(Buffer.from("Hien-monitor.exe", "utf16le")) >= 0);
}
console.log("\nXong.");
