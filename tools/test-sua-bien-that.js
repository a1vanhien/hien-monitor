/**
 * Kiem chung module suaBienChuaKhaiBao tren TAT CA code that cua AI
 * (7 canh trong file tra-loi-6.txt) + kiem tra khong hong code tot.
 */
const fs = require("fs");
const path = require("path");
const { suaBienChuaKhaiBao } = require("../recovered/tu-sua-bien-chua-khai-bao.js");

const thuMuc = process.argv[2];
const file = path.join(thuMuc, "code-tra-loi-6.txt");
const c = fs.readFileSync(file, "utf8");

// Lay cac maNguon trong JSON (co the co prose truoc/sau).
const ms = [...c.matchAll(/"maNguon"\s*:\s*"((?:[^"\\]|\\.)*)"/g)];
console.log("So canh tim thay:", ms.length);

const canh = ms.map((m, i) => ({
  cau: [i + 1],
  maNguon: m[1].replace(/\\"/g, '"').replace(/\\n/g, "\n").replace(/\\\\/g, "\\"),
}));

const kq = suaBienChuaKhaiBao({ canh });
console.log("\n=== DA SUA ===");
console.log("So canh sua:", kq.daSua);
for (const d of kq.chiTiet) console.log(" -", d);

// Kiem tra tung canh co chay duoc khong.
console.log("\n=== KIEM TRA CHAY ===");
// Facade do app cung cap trong sandbox — mock de test.
const FACADE = `
function nguoiQueDienAnh(o){return [{id:(o&&o.id||'n')+'-than',hinh:'box',thamSo:[.3,1.2,.02],vatLieu:{mau:'#3686B8',nham:.8,kimLoai:0,van:'tron'},viTri:[o&&o.x||0,o&&o.y||0,o&&o.z||0],goc:[0,0,0],tiLe:[1,1,1],mo:1,vaiTro:'chinh'}];}
function khopNguoiQueDienAnh(o){return {tayTrai:[-.4,-.1],tayPhai:[.4,-.1]};}
`;
let loi = 0;
for (const [i, sc] of canh.entries()) {
  try {
    const f = new Function(
      FACADE +
        sc.maNguon +
        "\n; return taoCanh({t:0,fps:30,duration:2,k:0,frame:0,mocCau:[]});",
    );
    const r = f();
    const so = Array.isArray(r?.vat) ? r.vat.length : 0;
    console.log(`canh ${i + 1}: OK (${so} vat)`);
  } catch (e) {
    loi++;
    console.log(`canh ${i + 1}: LOI ${e.name}: ${e.message}`);
  }
}
console.log(loi === 0 ? "\nTAT CA CANH CHAY DUOC." : `\n${loi} canh van loi.`);
if (loi) process.exitCode = 1;
