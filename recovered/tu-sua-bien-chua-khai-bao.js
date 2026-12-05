/**
 * Tu sua loi "Bien chua khai bao" trong ma nguon AI sinh ra.
 *
 * AI hay sinh helper function dung bien cua ham khac:
 *   const B = (id,w,h,d,x,y,z,m,r='chinh') => vat.push({ ..., vaiTro: r });
 *   const S = (id,a,x,y,z,m)             => vat.push({ ..., vaiTro: r });  // 'r' la bien ro
 *
 * Khi goi S() app nem: ReferenceError: 'r' is not defined
 *
 * Day la loi LOGIC don gian, khong phai loi y tuong — app tu sua duoc ngay
 * trong ma nguon, khong ton mot luot hoi lai AI.
 *
 * Cach sua:
 *   1. Tach ma nguon thanh cac function (arrow function va function thuong).
 *   2. Moi function co mot "scope" (tham so + bien khai bao trong than).
 *   3. Tim bien ma function DUNG nhung KHONG co trong scope cua no hay
 *      bat ky scope cha nao (scope cha = function bao quanh no).
 *   4. Doan gia tri mac dinh theo ngữ cảnh su dung (vaiTro -> 'chinh',
 *      viTri -> [0,0,0], mau -> '#888888'...) roi khai bao o scope ngoai cung
 *      (thường là taoCanh) để mọi ham deu thấy.
 *
 * Ham nay chay TRUOC khi validator, giong suaThamSoHinhHoc.
 */
module.exports = { suaBienChuaKhaiBao };

/** Ten global co san trong sandbox QuickJS — dung chung, khong bao loi. */
const GLOBAL_SAFE = new Set([
  "Math", "Object", "Array", "JSON", "Number", "String", "Boolean", "Date",
  "Infinity", "NaN", "undefined", "null", "true", "false",
  "console", "Error", "TypeError", "RangeError", "Symbol", "Map", "Set",
  "Promise", "RegExp", "Function", "isNaN", "isFinite", "parseFloat", "parseInt",
  "globalThis", "mocCau", "frame", "fps", "duration", "t", "k",
  // Facade do app cung cap cho AI trong sandbox.
  "catGiayNhanVat", "catGiayVatRieng", "catGiayDaoCu", "catGiayCamDaoCu",
  "catGiayTuoiCay", "catGiayBoiCanh", "nguoiQueDienAnh", "khopNguoiQueDienAnh",
  "diaCauMauSan", "banDoMauSan", "cayMauSan", "bieuDoMauSan",
  "dayThuatToanMauSan", "sanChienThuatMauSan", "bienHinhMauSan",
  "vachDoMauSan", "vungSoi", "__kieuMauSan", "__tuongTacCG",
]);

/** Tu khoa JS — khong bao gio la bien. */
const TU_KHOA = new Set([
  "const", "let", "var", "function", "return", "if", "else", "for", "while",
  "do", "switch", "case", "break", "continue", "new", "delete", "typeof",
  "instanceof", "in", "of", "this", "class", "extends", "super", "try", "catch",
  "finally", "throw", "void", "yield", "await", "async", "static", "get", "set",
]);

/**
 * Gia tri mac dinh theo ten bien — dung khi khong doan duoc tu ngữ cảnh.
 */
const TEN_NAM = {
  r: "chinh",
  vaiTro: "chinh",
  mau: "#888888",
  mauAo: "#3686B8",
  co: 1,
  mo: 1,
  id: "v",
  hinh: "box",
  thamSo: [1, 1, 1],
  vatLieu: { mau: "#888888", nham: 0.8, kimLoai: 0, van: "tron" },
  viTri: [0, 0, 0],
  goc: [0, 0, 0],
  tiLe: [1, 1, 1],
  nhan: 1,
  van: "tron",
  kimLoai: 0,
  x: 0, y: 0, z: 0, w: 1, h: 1, d: 1,
  p: 0, q: 0, s: 0, a: 0, b: 0, c: 0, n: 0, i: 0, j: 0,
};

/** Gia tri mac dinh theo ten truong ma bien xuat hien (ngu canh su dung). */
const THEO_TRUONG = {
  vaiTro: "chinh",
  mau: "#888888",
  mauAo: "#3686B8",
  mo: 1,
  co: 1,
  id: "v",
  hinh: "box",
  thamSo: [1, 1, 1],
  viTri: [0, 0, 0],
  goc: [0, 0, 0],
  tiLe: [1, 1, 1],
  vatLieu: { mau: "#888888", nham: 0.8, kimLoai: 0, van: "tron" },
  nham: 1,
  van: "tron",
  kimLoai: 0,
};

/* ------------------------------------------------------------------ */
/* Tien ich chuoi / comment                                            */
/* ------------------------------------------------------------------ */

/** Bo qua chuoi string, tra ve chi so dau dau backtick/double/single. */
function boQuaChuoi(src, i) {
  const q = src[i];
  for (let j = i + 1; j < src.length; j++) {
    if (src[j] === "\\") { j++; continue; }
    if (src[j] === q) return j;
    if (q === "`" && src[j] === "$" && src[j + 1] === "{") {
      const dong = timNgoac(src, j + 1);
      if (dong < 0) return src.length;
      j = dong;
    }
  }
  return src.length - 1;
}

/** Tim dau '}' tu dau '{' (bo qua chuoi/comment). */
function timNgoac(src, dau) {
  let sau = 0;
  for (let i = dau; i < src.length; i++) {
    const c = src[i];
    if (c === "'" || c === '"' || c === "`") { i = boQuaChuoi(src, i); continue; }
    if (c === "/" && src[i + 1] === "/") {
      while (i < src.length && src[i] !== "\n") i++;
      continue;
    }
    if (c === "/" && src[i + 1] === "*") {
      const cuoi = src.indexOf("*/", i + 2);
      if (cuoi < 0) return -1;
      i = cuoi + 1;
      continue;
    }
    if (c === "{") sau++;
    else if (c === "}") { sau--; if (sau === 0) return i; }
  }
  return -1;
}

/** Tim het mot bieu thuc (dung cho arrow function than expression). */
function timHetExpression(src, batDau) {
  let sau = 0;
  for (let i = batDau; i < src.length; i++) {
    const c = src[i];
    if (c === "'" || c === '"' || c === "`") { i = boQuaChuoi(src, i); continue; }
    if (c === "/" && src[i + 1] === "/") {
      while (i < src.length && src[i] !== "\n") i++;
      continue;
    }
    if (c === "/" && src[i + 1] === "*") {
      const cuoi = src.indexOf("*/", i + 2);
      if (cuoi < 0) return src.length - 1;
      i = cuoi + 1;
      continue;
    }
    if (c === "(" || c === "[" || c === "{") { sau++; continue; }
    if (c === ")" || c === "]" || c === "}") {
      if (sau === 0) return i - 1;
      sau--;
      continue;
    }
    if (sau === 0 && (c === "," || c === ";")) return i - 1;
  }
  return src.length - 1;
}

/**
 * Che chuoi/comment bang dau cach (giu do dai) de quet ma.
 * Giu nguyen ky tu newline de chi so dong khong lech.
 */
function cheKhuChuoi(src) {
  let out = "";
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === "'" || c === '"' || c === "`") {
      const cuoi = boQuaChuoi(src, i);
      for (let j = i; j <= cuoi; j++) out += src[j] === "\n" ? "\n" : " ";
      i = cuoi;
      continue;
    }
    if (c === "/" && src[i + 1] === "/") {
      while (i < src.length && src[i] !== "\n") { out += " "; i++; }
      out += " ";
      continue;
    }
    if (c === "/" && src[i + 1] === "*") {
      const cuoi = src.indexOf("*/", i + 2);
      const den = cuoi < 0 ? src.length : cuoi + 1;
      for (let j = i; j < den; j++) out += src[j] === "\n" ? "\n" : " ";
      i = den - 1;
      continue;
    }
    out += c;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Tach function                                                       */
/* ------------------------------------------------------------------ */

/**
 * Tach ma nguon thanh cac function.
 * Tra ve [{ ten, thamSo, dauThan, cuoiThan, coThan }].
 * coThan = false nghia arrow function co than expression (khong co { }).
 */
function tachHam(src) {
  const ham = [];
  // Arrow function co ngoac: `const F = (a,b) => ...`
  const reArrow =
    /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?\(([^)]*)\)\s*=>\s*/g;
  let m;
  while ((m = reArrow.exec(src))) {
    const sau = reArrow.lastIndex;
    if (src[sau] === "{") {
      const dauThan = sau;
      const cuoiThan = timNgoac(src, dauThan);
      if (cuoiThan < 0) continue;
      ham.push({
        ten: m[1], thamSo: m[2],
        dauThan, cuoiThan, coThan: true,
        dauKhaiBao: m.index, cuoiKhaiBao: cuoiThan,
      });
    } else {
      const ket = timHetExpression(src, sau);
      ham.push({
        ten: m[1], thamSo: m[2],
        dauThan: sau - 1, cuoiThan: ket, coThan: false,
        dauKhaiBao: m.index, cuoiKhaiBao: ket,
      });
    }
  }
  // Arrow function MOT tham so khong ngoac: `const F = x => ...`
  const reArrow1 =
    /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?([A-Za-z_$][\w$]*)\s*=>\s*/g;
  while ((m = reArrow1.exec(src))) {
    const sau = reArrow1.lastIndex;
    if (src[sau] === "{") {
      const dauThan = sau;
      const cuoiThan = timNgoac(src, dauThan);
      if (cuoiThan < 0) continue;
      ham.push({
        ten: m[1], thamSo: m[2],
        dauThan, cuoiThan, coThan: true,
        dauKhaiBao: m.index, cuoiKhaiBao: cuoiThan,
      });
    } else {
      const ket = timHetExpression(src, sau);
      ham.push({
        ten: m[1], thamSo: m[2],
        dauThan: sau - 1, cuoiThan: ket, coThan: false,
        dauKhaiBao: m.index, cuoiKhaiBao: ket,
      });
    }
  }
  const reFn = /(?:^|[\s;{}()=,(])function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*\{/g;
  while ((m = reFn.exec(src))) {
    const dauThan = reFn.lastIndex - 1;
    const cuoiThan = timNgoac(src, dauThan);
    if (cuoiThan < 0) continue;
    ham.push({
      ten: m[1], thamSo: m[2],
      dauThan, cuoiThan, coThan: true,
      dauKhaiBao: m.index, cuoiKhaiBao: cuoiThan,
    });
  }
  return ham;
}

/** Lay cac ten bien duoc binding tu danh sach tham so (co ho tro destructure). */
function tenTuThamSo(chuoiThamSo) {
  const tap = new Set();
  const s = String(chuoiThamSo || "");
  // Bo ngoac ngoai cua destructure: ({a,b}) -> {a,b}
  const than = s.replace(/^\s*\{/, "{").replace(/\}\s*$/, "}");
  const re = /([A-Za-z_$][\w$]*)\s*(?::\s*([A-Za-z_$][\w$]*))?/g;
  let m;
  // Chi xet cac truong gan voi dau phay hoac mo ngoac.
  const reTruc = /([A-Za-z_$][\w$]*)\s*(?::\s*([A-Za-z_$][\w$]*))?/g;
  while ((m = reTruc.exec(than))) {
    const ten = m[2] || m[1];
    if (/^[A-Za-z_$][\w$]*$/.test(ten)) tap.add(ten);
  }
  return tap;
}

/** Lay danh sach bien duoc khai bao trong mot khoi code (theo scope). */
function bienKhaiBaoTrong(than) {
  const tap = new Set();
  const sach = cheKhuChuoi(than);
  let m;
  let re = /\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)/g;
  while ((m = re.exec(sach))) tap.add(m[1]);
  re = /\b(?:const|let|var)\s*\{([^}]*)\}/g;
  while ((m = re.exec(sach)))
    for (const t of m[1].split(",")) {
      const ten = t.split(":").pop().split("=")[0].trim();
      if (/^[A-Za-z_$][\w$]*$/.test(ten)) tap.add(ten);
    }
  re = /\bfunction\s*\*?\s*([A-Za-z_$][\w$]*)\s*\(/g;
  while ((m = re.exec(sach))) tap.add(m[1]);
  re = /\bfor\s*\(\s*(?:const|let|var)?\s*([A-Za-z_$][\w$]*)/g;
  while ((m = re.exec(sach))) tap.add(m[1]);
  re = /\bcatch\s*\(\s*([A-Za-z_$][\w$]*)/g;
  while ((m = re.exec(sach))) tap.add(m[1]);
  re = /\bclass\s+([A-Za-z_$][\w$]*)/g;
  while ((m = re.exec(sach))) tap.add(m[1]);
  return tap;
}

/* ------------------------------------------------------------------ */
/* Tim bien chua khai bao                                              */
/* ------------------------------------------------------------------ */

/**
 * Tra ve danh sach bien duoc DUNG trong `than` nhung khong phai khoa
 * object, khong phai thuoc tinh (sau dau cham) va khong phai tu khoa.
 *
 * `boKhu` la danh sach khoang [dau,cuoi] can che (dung de bo qua vung
 * khai bao cua ham con khi quet ham cha).
 */
function bienDungTrong(than, boKhu) {
  const sach = cheKhuChuoi(than);
  const che = (tu, den) => {
    for (const [a, b] of boKhu || []) {
      if (tu >= a && tu <= b) return true;
    }
    return false;
  };
  const ketQua = [];
  const thay = new Set();
  let m;
  // Identifier dung lam gia tri: sau dau cham -> thuoc tinh, bo qua.
  // Truoc identifier: ky tu khac hoac bat dau.
  const re = /(^|[^.\w$])([A-Za-z_$][\w$]*)/g;
  while ((m = re.exec(sach))) {
    const viTri = m.index + m[1].length;
    if (che(viTri, viTri)) continue;
    const ten = m[2];
    if (TU_KHOA.has(ten) || GLOBAL_SAFE.has(ten) || thay.has(ten)) continue;
    const truoc = m[1];
    const sau = sach[m.index + m[0].length];
    // Khoa object: ten duoc theo dau phay hoac mo ngoac, sau la dau hai cham.
    if ((truoc === "," || truoc === "{") && sau === ":") {
      thay.add(ten);
      continue;
    }
    thay.add(ten);
    ketQua.push({ ten, index: viTri });
  }
  return ketQua;
}

/** Doan gia tri mac dinh cho bien dua tren truong ma no xuat hien. */
function doanGiaTri(src, ten) {
  // Truong ngay truoc bien: `vaiTro:r` -> vaiTro
  const re = new RegExp("([A-Za-z_$][\\w$]*)\\s*:\\s*" + ten + "\\b");
  const m = re.exec(src);
  if (m && THEO_TRUONG[m[1]] !== undefined) return THEO_TRUONG[m[1]];
  return TEN_NAM[ten] !== undefined ? TEN_NAM[ten] : 0;
}

/* ------------------------------------------------------------------ */
/* Sua                                                                 */
/* ------------------------------------------------------------------ */

/**
 * Sua ma nguon: khai bao bien chua khai bao o scope ngoai cung.
 * Tra ve { daSua, chiTiet }.
 */
function suaBienChuaKhaiBao(phanCanh) {
  if (!phanCanh || !Array.isArray(phanCanh.canh)) return { daSua: 0, chiTiet: [] };
  const chiTiet = [];
  for (const canh of phanCanh.canh) {
    if (!canh || typeof canh.maNguon !== "string") continue;
    const goc = canh.maNguon;
    const src = goc;

    const ham = tachHam(src);
    if (!ham.length) continue;

    // Scope cha: ham bao quanh ham nào (theo vị trí).
    const scopeCha = (h) =>
      ham.filter((x) => x !== h && x.dauThan < h.dauThan && h.cuoiThan <= x.cuoiThan);

    // Tap bien khai bao cua moi ham + cac scope cha.
    const tapCua = new Map();
    for (const h of ham) {
      const tap = new Set(tenTuThamSo(h.thamSo));
      for (const t of bienKhaiBaoTrong(src.slice(h.dauThan, h.cuoiThan + 1))) tap.add(t);
      for (const cha of scopeCha(h))
        for (const t of tenTuThamSo(cha.thamSo)) tap.add(t);
      for (const cha of scopeCha(h))
        for (const t of bienKhaiBaoTrong(src.slice(cha.dauThan, cha.cuoiThan + 1))) tap.add(t);
      tapCua.set(h, tap);
    }

    // Gom bien chua khai bao.
    const thieu = new Map();
    for (const h of ham) {
      const tap = tapCua.get(h);
      const than = src.slice(h.dauThan, h.cuoiThan + 1);
      // Che vung khai bao cua ham con (con la scope rieng, bien cua no khong
      // phai bien cua ham cha).
      const boKhu = ham
        .filter((x) => x !== h && x.dauThan >= h.dauThan && x.cuoiThan <= h.cuoiThan)
        .map((x) => [x.dauKhaiBao - h.dauThan, x.cuoiKhaiBao - h.dauThan]);
      for (const d of bienDungTrong(than, boKhu)) {
        if (tap.has(d.ten)) continue;
        if (!thieu.has(d.ten)) thieu.set(d.ten, h);
      }
    }
    if (!thieu.size) continue;

    // Scope ngoai cung: ham taoCanh (ten chua 'taoCanh') hoac ham lon nhat.
    const gocHam =
      ham.find((h) => /taoCanh/i.test(h.ten)) ||
      ham.reduce((a, b) => (a.dauThan <= b.dauThan ? a : b));

    // Khong khai bao trung ten voi bien da co o scope goc.
    const daCo = new Set(tenTuThamSo(gocHam.thamSo));
    for (const t of bienKhaiBaoTrong(src.slice(gocHam.dauThan, gocHam.cuoiThan + 1)))
      daCo.add(t);

    const khai = [];
    const ghiChu = [];
    for (const [ten] of thieu) {
      if (daCo.has(ten)) continue;
      const giaTri = doanGiaTri(src, ten);
      khai.push(`const ${ten}=${JSON.stringify(giaTri)};`);
      ghiChu.push(ten);
    }
    if (!khai.length) continue;

    // Chen vao dau than cua ham goc.
    const viTri = gocHam.coThan ? gocHam.dauThan + 1 : gocHam.dauThan + 1;
    const moi = src.slice(0, viTri) + khai.join("") + src.slice(viTri);
    canh.maNguon = moi;
    chiTiet.push(
      `cảnh ${(canh.cau?.[0] ?? "?") + 1}: thêm ${khai.length} biến chưa khai báo (${ghiChu.join(", ")})`,
    );
  }
  return { daSua: chiTiet.length, chiTiet };
}
