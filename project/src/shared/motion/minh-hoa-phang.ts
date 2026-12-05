const HINH_MINH_HOA_PHANG = ["extrude", "sphere", "box", "roundedBox", "cylinder", "cone", "tube", "torus"];
export function kiemMinhHoaPhang(data?: any, ten?: any) {
  var _a;
  if (!((_a = data.sanKhau) == null ? void 0 : _a.myThuat) || data.sanKhau.myThuat.hienSan || data.sanKhau.myThuat.boCuc !== "chu-tren") throw new Error(`${ten} c\u1EA7n b\u1ED1 c\u1EE5c chu-tren, kh\xF4ng s\xE0n v\xE0 s\xE2n kh\u1EA5u \u0111\u1EA7y \u0111\u1EE7.`);
  if (!data.mauVat.length || data.mauVat.some((m?: any) => !HINH_MINH_HOA_PHANG.includes(m.hinh) || typeof m.vatLieu !== "object")) throw new Error(`${ten} c\u1EA7n h\xECnh ph\u1EB3ng c\xF3 m\u1EA3ng m\xE0u ri\xEAng; kh\xF4ng d\xF9ng mesh/lathe/nguyen-lieu ho\u1EB7c v\u1EADt li\u1EC7u m\u1EB7c \u0111\u1ECBnh.`);
  if (!data.canh.length || data.canh.some((c?: any) => !c.khung.some((k?: any) => k.vat.filter((v?: any) => !v.trangTri && v.o > 0.1).length >= 3))) throw new Error(`M\u1ED7i c\u1EA3nh ${ten} c\u1EA7n minh h\u1ECDa c\xF3 nhi\u1EC1u b\u1ED9 ph\u1EADn nh\xECn th\u1EA5y \u0111\u01B0\u1EE3c.`);
}
