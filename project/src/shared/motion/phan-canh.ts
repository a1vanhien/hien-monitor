import { docBienTheCanhA, docDauBoMauA } from "./bo-mau-a";
import { DANH_MUC, DS_MAU } from "./danh-muc";
import { docVatKho } from "./tim-nguyen-lieu";
import { DS_MAU_NHAN, FPS } from "./khoa";
const phan_canh_chuoi = (v?: any, max?: any) => typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
const phan_canh_chuan = (s?: any) => s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
export function chiaCumDuPhong(loi?: any) {
  const tu = loi.split(/\s+/).filter(Boolean);
  const cum: any[] = [];
  let cur: any[] = [];
  for (const w of tu) {
    cur.push(w);
    if (cur.length >= 6 || /[,.:;?!]$/.test(w) && cur.length >= 2) {
      cum.push(cur.join(" "));
      cur = [];
    }
  }
  if (cur.length) {
    if (cur.length < 3 && cum.length) cum[cum.length - 1] += " " + cur.join(" ");else cum.push(cur.join(" "));
  }
  return cum;
}
export function docPhanCanh(raw?: any, cauLoi?: any) {
  const sua: any[] = [];
  const o = raw && typeof raw === "object" ? raw : {};
  const soCau = cauLoi.length;
  const laCode = o.cachTaoHinh === "ai-code";
  const laKetHop = o.cachTaoHinh === "ai-ket-hop";
  const laCauTruc = o.cachTaoHinh === "ai-cau-truc",
    laThietKe = laCode || laCauTruc;
  const boMauA = o.boMauA === void 0 ? void 0 : docDauBoMauA(o.boMauA);
  if (boMauA && laThietKe) throw new Error("B\u1EA3n thi\u1EBFt k\u1EBF B/C kh\xF4ng \u0111\u01B0\u1EE3c tr\u1ED9n metadata kho A.");
  if (boMauA && laKetHop) throw new Error("B\u1EA3n k\u1EBFt h\u1EE3p kh\xF4ng nh\u1EADn metadata kho A t\u1EF1 khai.");
  const cumRaw = Array.isArray(o.cumPhuDe) ? o.cumPhuDe : [];
  const cumPhuDe = cauLoi.map((loi?: any, i?: any) => {
    const c = Array.isArray(cumRaw[i]) ? cumRaw[i].filter((x?: any) => typeof x === "string" && !!x.trim()) : [];
    if (c.length && phan_canh_chuan(c.join(" ")) === phan_canh_chuan(loi) && c.every((x?: any) => x.split(/\s+/).length <= 8)) return c.map((x?: any) => x.trim());
    if (cumRaw.length) sua.push(`c\xE2u ${i + 1}: c\u1EE5m ph\u1EE5 \u0111\u1EC1 kh\xF4ng kh\u1EDBp c\xE2u g\u1ED1c \u21D2 c\u1EAFt d\u1EF1 ph\xF2ng`);
    return chiaCumDuPhong(loi);
  });
  const canhRaw = Array.isArray(o.canh) ? o.canh : [];
  const batDauTai = /* @__PURE__ */new Map();
  let cauCodeTiep = 1;
  canhRaw.forEach((c?: any, k?: any) => {
    var _a;
    const x = c && typeof c === "object" ? c : {};
    const codeCanh = laCode || laKetHop && x.nguon === "c";
    if (laKetHop) {
      if (x.nguon !== "a" && x.nguon !== "c") throw new Error("C\u1EA3nh k\u1EBFt h\u1EE3p c\u1EA7n ngu\u1ED3n a ho\u1EB7c c.");
      if (x.vatKho !== void 0 || x.thietKe !== void 0 || x.bienTheA !== void 0) throw new Error("C\u1EA3nh k\u1EBFt h\u1EE3p kh\xF4ng nh\u1EADn kho v\u1EADt, c\u1EA5u tr\xFAc ho\u1EB7c bi\u1EBFn th\u1EC3 t\u1EF1 khai.");
      if (x.nguon === "a" && (x.maNguon !== void 0 || !DS_MAU.includes(x.mau))) throw new Error("Ph\u1EA7n A ch\u1EC9 ch\u1ECDn ID c\u1EA3nh trong kho, kh\xF4ng nh\u1EADn m\xE3 m\u1EDBi.");
    }
    if (x.vatKho !== void 0 && (x.mau !== "bieu-tuong" || laThietKe || ((_a = boMauA == null ? void 0 : boMauA.phongCach) == null ? void 0 : _a.ma) === "net-2d")) throw new Error("V\u1EADt trong kho ch\u1EC9 d\xF9ng c\xF4ng th\u1EE9c tr\u01B0ng b\xE0y 3D.");
    const cau = (Array.isArray(x.cau) ? x.cau : [x.cau]).map(Number).filter((n?: any) => Number.isInteger(n) && n >= 1 && n <= soCau);
    if (x.bienTheA !== void 0 && !boMauA) throw new Error("Bi\u1EBFn th\u1EC3 c\u1EA3nh thi\u1EBFu phi\xEAn b\u1EA3n kho A.");
    if (boMauA) {
      if ("maNguon" in x || "thietKe" in x) throw new Error("C\u1EA3nh A \u0111\xE3 l\u01B0u kh\xF4ng \u0111\u01B0\u1EE3c ch\u1EE9a m\xE3 ho\u1EB7c c\u1EA5u tr\xFAc t\u1EF1 do.");
      if (!cau.length || !Array.isArray(x.cau) || x.cau.length !== cau.length || cau.some((n?: any, i?: any) => n !== cauCodeTiep + i)) throw new Error("B\u1EA3n thi\u1EBFt k\u1EBF A \u0111\xE3 l\u01B0u ph\u1EA3i ph\u1EE7 c\xE2u li\xEAn ti\u1EBFp theo \u0111\xFAng th\u1EE9 t\u1EF1.");
      cauCodeTiep += cau.length;
    }
    if (laThietKe || laKetHop) {
      if (codeCanh && ("mau" in x || "thietKe" in x || laKetHop && "thamSo" in x)) throw new Error("Nh\xE1nh C ch\u1EC9 nh\u1EADn m\xE3 thi\u1EBFt k\u1EBF m\u1EDBi, kh\xF4ng tr\u1ED9n c\u1EA3nh A ho\u1EB7c c\u1EA5u tr\xFAc B.");
      if (!cau.length || cau.some((n?: any, i?: any) => n !== cauCodeTiep + i) || !Array.isArray(x.cau) || x.cau.length !== cau.length) throw new Error(`C\u1EA3nh thi\u1EBFt k\u1EBF ${k + 1}: s\u1ED1 c\xE2u ph\u1EA3i li\xEAn ti\u1EBFp v\xE0 ph\u1EE7 \u0111\u1EE7 k\u1ECBch b\u1EA3n.`);
      if (codeCanh && (typeof x.maNguon !== "string" || !x.maNguon.trim() || x.maNguon.length > 3e4)) throw new Error(`C\u1EA3nh code ${k + 1}: thi\u1EBFu ho\u1EB7c qu\xE1 d\xE0i m\xE3 thi\u1EBFt k\u1EBF.`);
      if (laCauTruc && (x.maNguon !== void 0 || !x.thietKe || typeof x.thietKe !== "object" || Array.isArray(x.thietKe))) throw new Error(`C\u1EA3nh c\u1EA5u tr\xFAc ${k + 1}: c\u1EA7n thietKe, kh\xF4ng nh\u1EADn m\xE3 ngu\u1ED3n.`);
      if (laCauTruc && JSON.stringify(x.thietKe).length > 16e4) throw new Error(`C\u1EA3nh c\u1EA5u tr\xFAc ${k + 1}: b\u1EA3n thi\u1EBFt k\u1EBF qu\xE1 d\xE0i.`);
      batDauTai.set(cauCodeTiep, codeCanh || laCauTruc ? {
        mau: codeCanh ? "ai-code" : "ai-cau-truc",
        thamSo: {},
        nhanManh: x.nhanManh === true,
        ...(codeCanh ? {
          maNguon: x.maNguon
        } : {
          thietKe: x.thietKe
        })
      } : {
        mau: x.mau,
        thamSo: x.thamSo,
        nhanManh: x.nhanManh === true
      });
      cauCodeTiep += cau.length;
      return;
    }
    if (!cau.length) return void sua.push(`c\u1EA3nh ${k + 1}: kh\xF4ng c\xF3 s\u1ED1 c\xE2u h\u1EE3p l\u1EC7 \u21D2 b\u1ECF`);
    const dau = Math.min(...cau);
    if (batDauTai.has(dau)) return void sua.push(`c\u1EA3nh ${k + 1}: tr\xF9ng c\xE2u ${dau} v\u1EDBi c\u1EA3nh tr\u01B0\u1EDBc \u21D2 b\u1ECF`);
    let mau = x.mau;
    if (!DS_MAU.includes(mau)) {
      if (boMauA) throw new Error("B\u1EA3n thi\u1EBFt k\u1EBF A \u0111\xE3 l\u01B0u ch\u1EE9a c\u1EA3nh kh\xF4ng thu\u1ED9c kho.");
      sua.push(`c\u1EA3nh ${k + 1}: m\u1EABu l\u1EA1 "${String(x.mau)}" \u21D2 chu-lon`);
      mau = "chu-lon";
    }
    batDauTai.set(dau, {
      mau,
      thamSo: x.thamSo,
      nhanManh: x.nhanManh === true || mau === "chu-lon",
      ...(x.vatKho === void 0 ? {} : {
        vatKho: docVatKho(x.vatKho)
      }),
      ...(boMauA ? {
        bienTheA: docBienTheCanhA(x.bienTheA, mau, boMauA.phienBan)
      } : {})
    });
  });
  if (boMauA && (cauCodeTiep !== soCau + 1 || !canhRaw.length)) throw new Error("B\u1EA3n thi\u1EBFt k\u1EBF A \u0111\xE3 l\u01B0u ch\u01B0a ph\u1EE7 \u0111\u1EE7 l\u1EDDi \u0111\u1ECDc.");
  if ((laThietKe || laKetHop) && (cauCodeTiep !== soCau + 1 || !canhRaw.length || canhRaw.length > 16)) throw new Error("B\u1EA3n thi\u1EBFt k\u1EBF ph\u1EA3i ph\u1EE7 \u0111\u1EE7 m\u1ECDi c\xE2u v\xE0 kh\xF4ng qu\xE1 16 c\u1EA3nh.");
  if (!batDauTai.has(1)) {
    sua.push("kh\xF4ng c\u1EA3nh n\xE0o b\u1EAFt \u0111\u1EA7u \u1EDF c\xE2u 1 \u21D2 th\xEAm c\u1EA3nh chu-lon ti\xEAu \u0111\u1EC1");
    batDauTai.set(1, {
      mau: "chu-lon",
      thamSo: {
        chu: phan_canh_chuoi(o.tieuDe, 24)
      },
      nhanManh: true
    });
  }
  const dauCac = [...batDauTai.keys()].sort((a?: any, b?: any) => a - b);
  const canh = dauCac.map((dau?: any, i?: any) => {
    const c = batDauTai.get(dau);
    return {
      mau: c.mau,
      tuCau: dau - 1,
      denCau: (dauCac[i + 1] ?? soCau + 1) - 2,
      thamSo: c.mau === "ai-code" || c.mau === "ai-cau-truc" ? {} : DANH_MUC[c.mau].kep(c.thamSo),
      nhanManh: c.nhanManh,
      ...(c.maNguon ? {
        maNguon: c.maNguon
      } : {}),
      ...(c.thietKe ? {
        thietKe: c.thietKe
      } : {}),
      ...(c.bienTheA ? {
        bienTheA: c.bienTheA
      } : {}),
      ...(c.vatKho ? {
        vatKho: c.vatKho
      } : {})
    };
  });
  const mauNhan = DS_MAU_NHAN.includes(o.mauNhan) ? o.mauNhan : "vang";
  if (o.mauNhan !== mauNhan) sua.push(`mauNhan "${String(o.mauNhan)}" \u21D2 vang`);
  return {
    pc: {
      tieuDe: phan_canh_chuoi(o.tieuDe, 26) || phan_canh_chuoi(cauLoi[0], 26) || "\u2014",
      dongPhu: phan_canh_chuoi(o.dongPhu, 32),
      nhanChuDe: phan_canh_chuoi(o.nhanChuDe, 32),
      mauNhan,
      cumPhuDe,
      canh,
      ...(boMauA ? {
        boMauA
      } : {})
    },
    sua
  };
}
export function dongThoiGian(pc?: any, moc?: any) {
  const tong = Math.ceil(moc.tong * FPS);
  return pc.canh.map((c?: any, i?: any) => ({
    ...c,
    chiSo: i,
    tu: i === 0 ? 0 : Math.round(moc.cau[c.tuCau].batDau * FPS) - 6,
    den: i === pc.canh.length - 1 ? tong : Math.round(moc.cau[pc.canh[i + 1].tuCau].batDau * FPS) - 6
  }));
}
export function lichTieng(ds?: any) {
  return {
    gio: ds.slice(1).map((c?: any) => Math.max(0, c.tu - 5) / FPS),
    boom: ds.filter((c?: any) => c.nhanManh).map((c?: any) => (c.tu + 4) / FPS)
  };
}
