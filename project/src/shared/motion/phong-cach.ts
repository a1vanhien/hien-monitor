const CAC_PHONG_CACH_MOTION = [{
  ma: "khoi-3d",
  ten: "Kh\u1ED1i 3D",
  phienBan: 1
}, {
  ma: "net-2d",
  ten: "N\xE9t 2D",
  phienBan: 1
}];
const phongCachMotionCua = (v?: any) => v === "net-2d" ? v : "khoi-3d";
function kiemPhongCachMotion(v?: any) {
  if (v !== void 0 && !CAC_PHONG_CACH_MOTION.some((p?: any) => p.ma === v)) throw new Error("Phong c\xE1ch h\xECnh \u1EA3nh kh\xF4ng h\u1EE3p l\u1EC7. Ch\u1ECDn l\u1EA1i trong C\xE0i \u0111\u1EB7t video.");
  return phongCachMotionCua(v);
}
function dauPhongCach(ma?: any) {
  const p = CAC_PHONG_CACH_MOTION.find((p2?: any) => p2.ma === ma);
  return {
    ma: p.ma,
    phienBan: p.phienBan
  };
}
export function docDauPhongCach(v?: any) {
  const p = v;
  if (!p || typeof p !== "object" || Array.isArray(p) || !CAC_PHONG_CACH_MOTION.some((d?: any) => d.ma === p.ma && d.phienBan === p.phienBan)) throw new Error("Phong c\xE1ch c\u1EE7a b\u1EA3n thi\u1EBFt k\u1EBF kh\xF4ng kh\u1EDBp b\u1ED9 d\u1EF1ng. Gi\u1EEF b\u1EA3n xu\u1EA5t c\u0169 v\xE0 c\u1EADp nh\u1EADt ph\u1EA7n m\u1EC1m.");
  return {
    ma: p.ma,
    phienBan: p.phienBan
  };
}
