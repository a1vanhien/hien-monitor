import { BO_CUC, H, W } from "./khoa";
const CAC_TI_LE_MOTION = [{
  ma: "9:16",
  ten: "D\u1ECDc 9:16",
  rong: 1080,
  cao: 1920
}, {
  ma: "16:9",
  ten: "Ngang 16:9",
  rong: 1920,
  cao: 1080
}];
const tiLeMotionCua = (v?: any) => v === "16:9" ? "16:9" : "9:16";
export function kiemTiLeMotion(v?: any) {
  if (v === void 0 || CAC_TI_LE_MOTION.some((x?: any) => x.ma === v)) return tiLeMotionCua(v);
  throw new Error("T\u1EF7 l\u1EC7 khung Motion kh\xF4ng h\u1EE3p l\u1EC7. Ch\u1ECDn D\u1ECDc 9:16 ho\u1EB7c Ngang 16:9.");
}
export function khungMotion(v?: any) {
  const ngang = tiLeMotionCua(v) === "16:9";
  return {
    rong: ngang ? 1920 : W,
    cao: ngang ? 1080 : H,
    ngang,
    boCuc: ngang ? {
      tieuDeTop: 48,
      sanKhauTop: 230,
      sanKhauCao: 650,
      chuSanKhauTop: 260,
      phuDeTop: 905,
      creTop: 1040
    } : BO_CUC
  };
}
const DAU_TI_LE_MOTION = {
  api: 5,
  tiLe: CAC_TI_LE_MOTION,
  khung: "tran",
  tuThe: 2,
  dongTacNguon: 1,
  noiSuyVat: 1,
  huongDi: 2,
  nenTrong: 1
};
