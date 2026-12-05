import { DANH_MUC, DS_MAU } from "./danh-muc";
import { docDauPhongCach } from "./phong-cach";
const API_MAU_A = 1;
const PHIEN_BAN_KHO_A = 2;
const HAT_GIONG_TOI_DA = 2147483647;
const BO_MAU_A = {
  ma: "giai-thich-3d",
  ten: "\u0110\u1ED3 ho\u1EA1 3D",
  api: API_MAU_A,
  phienBan: PHIEN_BAN_KHO_A,
  soCanh: DS_MAU.length
};
const CO_DOI_CHIEU = ["chong", "so-nhay", "so-sanh", "can-bang", "vong-lap", "bac-thang", "chu-lon", "bieu-tuong", "dam-dong", "khinh-khi-cau", "thap-rui-ro", "domino", "binh-tich-luy"];
const META_CANH_A = DS_MAU.reduce((ds?: any, mau?: any) => {
  ds[mau] = {
    phienBan: mau === "khinh-khi-cau" ? 2 : 1,
    chieu: CO_DOI_CHIEU.includes(mau) ? [1, -1] : [1]
  };
  return ds;
}, {});
function chuanHoaHatGiongMotion(v?: any) {
  return typeof v === "number" && Number.isFinite(v) ? Math.min(HAT_GIONG_TOI_DA, Math.max(0, Math.trunc(v))) : 0;
}
function kiemHatGiongMotion(v?: any) {
  if (v === void 0) return 0;
  if (typeof v !== "number" || !Number.isInteger(v) || v < 0 || v > HAT_GIONG_TOI_DA) throw new Error("Bi\u1EBFn th\u1EC3 h\xECnh \u1EA3nh kh\xF4ng h\u1EE3p l\u1EC7. Ch\u1ECDn l\u1EA1i bi\u1EBFn th\u1EC3 r\u1ED3i th\u1EED l\u1EA1i.");
  return v;
}
export function hatGiongTuChuoi(chuoi?: any) {
  let h = 2166136261;
  for (let i = 0; i < chuoi.length; i++) h = Math.imul(h ^ chuoi.charCodeAt(i), 16777619);
  return h >>> 0;
}
export const khoaNgauNhienA = (hatGiong?: any, khoa?: any) => hatGiong === void 0 ? khoa : `${hatGiong}:${khoa}`;
function taoBienTheCanhA(hatGiong?: any, mau?: any, chiSo?: any, mayQuay?: any) {
  const seed = hatGiongTuChuoi(`${hatGiong}|${mau}|${chiSo}`),
    meta = META_CANH_A[mau];
  const pha = mayQuay ? hatGiongTuChuoi(`${mayQuay.coSo}|${mau}|${chiSo}`) + mayQuay.luot : seed;
  return {
    phienBan: meta.phienBan,
    hatGiong: seed,
    chieu: meta.chieu[pha % meta.chieu.length]
  };
}
const obj = (v?: any) => {
  if (!v || typeof v !== "object" || Array.isArray(v)) throw new Error("B\u1EA3n thi\u1EBFt k\u1EBF kho c\u1EA3nh kh\xF4ng h\u1EE3p l\u1EC7.");
  return v;
};
const seed32 = (v?: any) => {
  if (typeof v !== "number" || !Number.isInteger(v) || v < 0 || v > 4294967295) throw new Error("Seed b\u1EA3n thi\u1EBFt k\u1EBF kh\xF4ng h\u1EE3p l\u1EC7.");
  return v;
};
export function docDauBoMauA(v?: any) {
  const o = obj(v);
  if (o.api !== API_MAU_A || o.ma !== BO_MAU_A.ma || !Number.isInteger(o.phienBan) || o.phienBan < 1 || o.phienBan > PHIEN_BAN_KHO_A) throw new Error("B\u1EA3n thi\u1EBFt k\u1EBF kh\xF4ng kh\u1EDBp phi\xEAn b\u1EA3n kho c\u1EA3nh. Gi\u1EEF b\u1EA3n xu\u1EA5t c\u0169 v\xE0 c\u1EADp nh\u1EADt \u0111\xFAng b\u1ED9 m\u1EABu \u0111\u1EC3 xu\u1EA5t l\u1EA1i.");
  return {
    api: API_MAU_A,
    ma: BO_MAU_A.ma,
    phienBan: o.phienBan,
    hatGiongYeuCau: kiemHatGiongMotion(o.hatGiongYeuCau),
    hatGiong: seed32(o.hatGiong),
    ...(o.phongCach === void 0 ? {} : {
      phongCach: docDauPhongCach(o.phongCach)
    })
  };
}
export function docBienTheCanhA(v?: any, mau?: any, phienBanKho: any = PHIEN_BAN_KHO_A) {
  const o = obj(v),
    meta = META_CANH_A[mau];
  if (DANH_MUC[mau].tuKho > phienBanKho || !Number.isInteger(o.phienBan) || o.phienBan < 1 || o.phienBan > meta.phienBan || !meta.chieu.includes(o.chieu)) throw new Error(`Bi\u1EBFn th\u1EC3 c\u1EA3nh ${mau} kh\xF4ng kh\u1EDBp b\u1ED9 m\u1EABu \u0111\xE3 l\u01B0u.`);
  return {
    phienBan: o.phienBan,
    hatGiong: seed32(o.hatGiong),
    chieu: o.chieu
  };
}
