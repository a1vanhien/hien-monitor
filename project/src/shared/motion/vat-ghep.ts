import { memHoaTienDo } from "./may-quay";
import { docVatKho } from "./tim-nguyen-lieu";
import { docDongTacNguon } from "./dong-tac-nguon";
const API_GHEP_VAT = 1;
export function tuTheVatGhep(v?: any, t?: any) {
  const k = Math.max(0, Math.min(1, t));
  const i = Math.max(0, v.moc.findIndex((m?: any, i2?: any) => i2 < v.moc.length - 1 && k <= v.moc[i2 + 1].moc));
  const a = v.moc[i],
    b = v.moc[i + 1],
    tien = (k - a.moc) / (b.moc - a.moc),
    p = v.noiSuy === "deu" ? tien : memHoaTienDo(tien);
  const noi = (x?: any, y?: any) => x + (y - x) * p;
  return {
    viTri: [0, 1, 2].map((j?: any) => noi(a.viTri[j], b.viTri[j])),
    quay: noi(a.quay, b.quay),
    tyLe: v.tyLe * noi(a.tyLe, b.tyLe)
  };
}
export function docVatGhep(raw?: any) {
  if (!Array.isArray(raw) || !raw.length || raw.length > 5) throw new Error("C\u1EA5u tr\xFAc c\u1EA7n t\u1EEB 1 \u0111\u1EBFn 5 v\u1EADt.");
  return raw.map((v?: any, i?: any) => {
    if (!v || typeof v !== "object" || Object.keys(v).some((k?: any) => !["vat", "tyLe", "neo", "moc", "dongTac", "noiSuy"].includes(k))) throw new Error("V\u1EADt gh\xE9p c\xF3 tr\u01B0\u1EDDng l\u1EA1.");
    if (v.noiSuy !== void 0 && !["deu", "mem"].includes(v.noiSuy)) throw new Error("C\xE1ch n\u1ED9i suy v\u1EADt kh\xF4ng h\u1EE3p l\u1EC7.");
    if (!Number.isFinite(v.tyLe) || v.tyLe < 0.1 || v.tyLe > 4) throw new Error("K\xEDch th\u01B0\u1EDBc v\u1EADt gh\xE9p ngo\xE0i gi\u1EDBi h\u1EA1n.");
    if (v.neo !== void 0 && (!Number.isInteger(v.neo) || v.neo < 0 || v.neo >= i)) throw new Error("\u0110i\u1EC3m neo ph\u1EA3i l\xE0 v\u1EADt \u0111\xE3 khai b\xE1o tr\u01B0\u1EDBc, kh\xF4ng t\u1EA1o v\xF2ng.");
    if (!Array.isArray(v.moc) || v.moc.length < 2 || v.moc.length > 5) throw new Error("M\u1ED7i v\u1EADt c\u1EA7n 2 \u0111\u1EBFn 5 m\u1ED1c chuy\u1EC3n \u0111\u1ED9ng.");
    const moc = v.moc.map((m?: any, j?: any) => {
      if (!m || Object.keys(m).some((k?: any) => !["moc", "viTri", "quay", "tyLe"].includes(k)) || !Number.isFinite(m.moc) || m.moc < 0 || m.moc > 1 || j > 0 && m.moc <= v.moc[j - 1].moc) throw new Error("M\u1ED1c v\u1EADt ph\u1EA3i t\u0103ng trong kho\u1EA3ng 0\u20131.");
      if (!Array.isArray(m.viTri) || m.viTri.length !== 3 || !m.viTri.every(Number.isFinite) || Math.abs(m.viTri[0]) > 4 || m.viTri[1] < 0 || m.viTri[1] > 5 || Math.abs(m.viTri[2]) > 3) throw new Error("V\u1ECB tr\xED v\u1EADt gh\xE9p ngo\xE0i v\xF9ng d\u1EF1ng.");
      if (!Number.isFinite(m.quay) || Math.abs(m.quay) > Math.PI * 4 || !Number.isFinite(m.tyLe) || m.tyLe < 0.05 || m.tyLe > 1) throw new Error("G\xF3c ho\u1EB7c t\u1EC9 l\u1EC7 chuy\u1EC3n \u0111\u1ED9ng kh\xF4ng h\u1EE3p l\u1EC7.");
      return {
        moc: m.moc,
        viTri: [...m.viTri],
        quay: m.quay,
        tyLe: m.tyLe
      };
    });
    if (moc[0].moc !== 0 || moc.at(-1).moc !== 1) throw new Error("M\u1ED1c ph\u1EA3i ph\u1EE7 t\u1EEB 0 \u0111\u1EBFn 1.");
    if (v.neo !== void 0 && (raw[v.neo].dongTac !== void 0 || raw[v.neo].moc.some((m?: any) => JSON.stringify(m.viTri) !== JSON.stringify(raw[v.neo].moc[0].viTri) || m.quay !== raw[v.neo].moc[0].quay || m.tyLe !== 1))) throw new Error("V\u1EADt \u0111\u1EE1 ph\u1EA3i \u0111\u1EE9ng y\xEAn khi c\xF3 v\u1EADt g\u1EAFn tr\xEAn.");
    const vat = docVatKho(v.vat),
      dongTac = docDongTacNguon(v.dongTac, vat.tep);
    if (dongTac !== void 0 && moc.some((m?: any) => m.tyLe !== 1)) throw new Error("V\u1EADt c\xF3 \u0111\u1ED9ng t\xE1c ngu\u1ED3n ph\u1EA3i gi\u1EEF t\u1EC9 l\u1EC7 m\u1ED1c b\u1EB1ng 1.");
    return {
      vat,
      tyLe: v.tyLe,
      ...(v.neo === void 0 ? {} : {
        neo: v.neo
      }),
      ...(dongTac === void 0 ? {} : {
        dongTac
      }),
      ...(v.noiSuy === void 0 ? {} : {
        noiSuy: v.noiSuy
      }),
      moc
    };
  });
}
