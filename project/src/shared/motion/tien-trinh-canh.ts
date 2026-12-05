import { DUONG_PHO } from "./boi-canh";
import { tuTheVatGhep } from "./vat-ghep";
function kiemDuongXe(c?: any) {
  if (!["thanh-pho", "khu-dan-cu"].includes(c.khongGian ?? "")) return;
  for (const v of c.vatGhep ?? []) {
    if (!v.vat.id.startsWith("quaternius/cars/")) continue;
    for (const m of v.moc) if (Math.abs(m.viTri[0] - DUONG_PHO.tamX) > DUONG_PHO.gioiHanTamXe || Math.abs(m.viTri[1]) > 0.03) throw new Error("Xe c\u1EA7n n\u1EB1m tr\xEAn m\u1EB7t \u0111\u01B0\u1EDDng, trong l\xE0n; kh\xF4ng \u0111i l\xEAn v\u1EC9a h\xE8 ho\u1EB7c bay.");
    for (let i = 0; i < v.moc.length - 1; i++) {
      const a = v.moc[i],
        b = v.moc[i + 1],
        dx = b.viTri[0] - a.viTri[0],
        dz = b.viTri[2] - a.viTri[2],
        dai = Math.hypot(dx, dz);
      if (dai < 0.05) continue;
      if (Math.abs(dz) < Math.abs(dx) * 4) throw new Error("\u0110\u01B0\u1EDDng ph\u1ED1 hi\u1EC7n ch\u1EA1y theo Z: xe ph\u1EA3i \u0111i t\u1EEB xa t\u1EDBi g\u1EA7n ho\u1EB7c ng\u01B0\u1EE3c l\u1EA1i, kh\xF4ng c\u1EAFt ngang m\u1EB7t \u0111\u01B0\u1EDDng.");
      for (const goc of [a.quay, b.quay]) if ((Math.sin(goc) * dx + Math.cos(goc) * dz) / dai < 0.85) throw new Error("\u0110\u1EA7u xe ph\u1EA3i h\u01B0\u1EDBng theo \u0111\u01B0\u1EDDng \u0111i; +Z ngu\u1ED3n \u0111i g\u1EA7n camera l\xE0 quay0, \u0111i xa l\xE0 quayPI.");
    }
  }
}
function doTienTrinh(v?: any) {
  const a = tuTheVatGhep(v, 0),
    b = tuTheVatGhep(v, 1),
    c = tuTheVatGhep(v, 0.25),
    d = tuTheVatGhep(v, 0.75);
  const xa = (a2?: any, b2?: any) => Math.hypot(...a2.map((x?: any, i?: any) => x - b2[i]));
  return {
    dichChuyen: xa(a.viTri, b.viTri),
    tangTyLe: (b.tyLe - a.tyLe) / v.tyLe,
    dichGiua: xa(c.viTri, d.viTri),
    tangGiua: (d.tyLe - c.tyLe) / v.tyLe
  };
}
export function docTienTrinhCanh(raw?: any, c?: any) {
  const o = raw;
  if (!o || typeof o !== "object" || Object.keys(o).some((k?: any) => !["phienBan", "kieu", "dau", "giua", "cuoi", "lyDoGiuYen"].includes(k)) || !["di-chuyen", "lon-dan", "ket-hop", "giu-yen"].includes(o.kieu) || o.phienBan !== void 0 && o.phienBan !== 2) throw new Error("Thi\u1EBFu k\u1EBF ho\u1EA1ch di\u1EC5n bi\u1EBFn \u0111\u1EA7u\u2013gi\u1EEFa\u2013cu\u1ED1i.");
  if (o.phienBan === 2) kiemDuongXe(c);
  const phienBan = o.phienBan === 2 ? {
    phienBan: 2
  } : {};
  const chu = (v?: any) => typeof v === "string" && v.trim().length >= 6 && v.length <= 400;
  if (![o.dau, o.giua, o.cuoi].every(chu)) throw new Error("Di\u1EC5n bi\u1EBFn ph\u1EA3i m\xF4 t\u1EA3 r\xF5 \u0111\u1EA7u, gi\u1EEFa v\xE0 cu\u1ED1i c\u1EA3nh.");
  if (c.mayQuay !== "co-dinh" || c.chuyenDong !== "dung-yen" || c.nenDong !== "dung-yen" || !["giu-san", "mo-dan"].includes(c.xuatHien ?? "")) throw new Error("Ph\xE9p th\u1EED di\u1EC5n bi\u1EBFn c\u1EA7n camera c\u1ED1 \u0111\u1ECBnh, n\u1EC1n/c\u1EE5m kh\xF4ng nh\xFAn xoay; v\u1EADt gi\u1EEF s\u1EB5n ho\u1EB7c m\u1EDD d\u1EA7n.");
  if (o.kieu === "giu-yen") {
    if (!chu(o.lyDoGiuYen)) throw new Error("C\u1EA3nh gi\u1EEF y\xEAn ph\u1EA3i c\xF3 l\xFD do theo n\u1ED9i dung.");
    return {
      ...phienBan,
      kieu: o.kieu,
      dau: o.dau.trim(),
      giua: o.giua.trim(),
      cuoi: o.cuoi.trim(),
      lyDoGiuYen: o.lyDoGiuYen.trim()
    };
  }
  const ds = (c.vatGhep ?? []).filter((v?: any) => v.moc.length >= 3 && v.moc.some((m?: any) => m.moc >= 0.25 && m.moc <= 0.75));
  const doDuoc = ds.map(doTienTrinh);
  const di = doDuoc.some((m?: any) => m.dichChuyen >= 0.8 && m.dichGiua >= 0.4);
  const lon = doDuoc.some((m?: any) => m.tangTyLe >= 0.25 && m.tangGiua >= 0.12);
  if (o.kieu === "di-chuyen" && !di || o.kieu === "lon-dan" && !lon || o.kieu === "ket-hop" && (!di || !lon)) throw new Error("M\u1ED1c \u0111ang t\u0129nh/qu\xE1 \xEDt ho\u1EB7c ch\u1EC9 \u0111\u1ED9ng l\xFAc v\xE0o; c\u1EA7n \xEDt nh\u1EA5t 3 m\u1ED1c, v\u1EADt \u0111i t\u1EEB \u0111\u1EA7u t\u1EDBi cu\u1ED1i \u22650.8 v\xE0 c\xF2n \u0111i \u22650.4 gi\u1EEFa25\u201375%, ho\u1EB7c t\u0103ng t\u1EC9 l\u1EC7 \u22650.25 v\xE0 \u22650.12 \u1EDF gi\u1EEFa c\u1EA3nh, \u0111\xFAng ki\u1EC3u \u0111\xE3 khai.");
  return {
    ...phienBan,
    kieu: o.kieu,
    dau: o.dau.trim(),
    giua: o.giua.trim(),
    cuoi: o.cuoi.trim()
  };
}
