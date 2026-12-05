const DIEN_MAO_NHAN_VAT = ["3d", "hoat-hinh", "nguoi-que"];
function kiemNguonNhanVat(c?: any) {
  if (c.nguonNhanVatMotion !== void 0 && !["tu-dong", "theo-mau", "thu-vien"].includes(c.nguonNhanVatMotion)) throw Error("Ngu\u1ED3n nh\xE2n v\u1EADt kh\xF4ng h\u1EE3p l\u1EC7.");
  if (c.dienMaoNhanVatMotion !== void 0 && !DIEN_MAO_NHAN_VAT.includes(c.dienMaoNhanVatMotion)) throw Error("Di\u1EC7n m\u1EA1o nh\xE2n v\u1EADt kh\xF4ng h\u1EE3p l\u1EC7.");
  return {
    ...(c.nguonNhanVatMotion !== void 0 ? {
      nguonNhanVatMotion: c.nguonNhanVatMotion
    } : {}),
    ...(c.dienMaoNhanVatMotion !== void 0 ? {
      dienMaoNhanVatMotion: c.dienMaoNhanVatMotion
    } : {})
  };
}
function dauNguonNhanVat(c?: any) {
  kiemNguonNhanVat(c);
  return {
    phienBan: 1,
    nguon: "thu-vien",
    dienMao: c.dienMaoNhanVatMotion ?? "3d"
  };
}
export function docDauNguonNhanVat(v?: any) {
  if (v === void 0) return void 0;
  const d = v;
  if (!d || d.phienBan !== 1 || d.nguon !== "thu-vien" || !DIEN_MAO_NHAN_VAT.includes(d.dienMao)) throw Error("Ngu\u1ED3n nh\xE2n v\u1EADt \u0111\xE3 l\u01B0u sai phi\xEAn b\u1EA3n ho\u1EB7c di\u1EC7n m\u1EA1o.");
  return {
    phienBan: 1,
    nguon: "thu-vien",
    dienMao: d.dienMao
  };
}
