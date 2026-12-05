const MAU_BAN_VE_3D = "xe-co-gothic";
const BAN_VE_3D_API = 2;
export const HUONG_DAN_BAN_VE_3D = `PHONG C\xC1CH B\u1EA2N V\u1EBC K\u1EF8 THU\u1EACT 3D, kh\xF4ng ph\u1EA3i m\u1ED9t m\u1EABu \u0111\u1ED3 v\u1EADt c\u1ED1 \u0111\u1ECBnh. AI ph\u1EA3i thi\u1EBFt k\u1EBF h\xECnh M\u1EDAI theo k\u1ECBch b\u1EA3n: m\xE1y \u1EA3nh, \u0111\xE8n, nh\xE0, d\u1EE5ng c\u1EE5, m\xE1y m\xF3c, c\u1EA5u tr\xFAc ho\u1EB7c \u0111\u1ED3 v\u1EADt t\u01B0\u01A1ng \u1EE9ng v\u1EDBi n\u1ED9i dung. Kh\xF4ng d\xF9ng xe/\u0111\u1EA7u l\xE2u/ki\u1EC3u Gothic n\u1EBFu l\u1EDDi kh\xF4ng nh\u1EAFc. C\xE1c v\xED d\u1EE5 tr\xEAn ch\u1EC9 minh h\u1ECDa ph\u1EA1m vi, kh\xF4ng ph\u1EA3i danh s\xE1ch b\u1EAFt bu\u1ED9c ho\u1EB7c kho m\u1EABu c\xF3 s\u1EB5n.
Ng\xF4n ng\u1EEF chung: m\xF4 h\xECnh 3D chi ti\u1EBFt v\u1EDBi t\u1EF7 l\u1EC7, b\u1ED9 ph\u1EADn v\xE0 m\u1ED1i n\u1ED1i h\u1EE3p l\xFD; v\u1EADt li\u1EC7u kim lo\u1EA1i x\u01B0\u1EDBc/b\u1EA1c/\u0111\u1ED3ng, g\u1ED7 c\xF3 v\xE2n v\xE0 m\u1EA3ng m\xE0u s\u01A1n theo \u0111\u1ED1i t\u01B0\u1EE3ng. Kh\xF4ng \xE9p m\u1ECDi v\u1EADt th\xE0nh kim lo\u1EA1i ho\u1EB7c trang tr\xED c\u1ED5 \u0111i\u1EC3n khi n\u1ED9i dung kh\xF4ng h\u1EE3p. N\u1EC1n gi\u1EA5y kem #e8dfcb v\xE0 l\u01B0\u1EDBi/khung do app gi\u1EEF; h\xECnh l\xE0 ch\xEDnh, ph\u1EE5 \u0111\u1EC1 h\u1ED7 tr\u1EE3. Kh\xF4ng t\u1EF1 d\u1EF1ng l\u1EA1i n\u1EC1n, l\u01B0\u1EDBi, ch\u1EEF, khung ho\u1EB7c nh\xE3n c\u1EE7a app.
Thi\u1EBFt k\u1EBF \xEDt nh\u1EA5t30\u2013100b\u1ED9 ph\u1EADn c\xF3 ngh\u0129a cho m\u1ED9t c\u1EE5m ch\xEDnh, d\xF9ng h\xECnh h\u1ECDc bo/v\xE1t, extrude/lathe cho \u0111\u01B0\u1EDDng cong v\xE0 c\xE1c chi ti\u1EBFt th\u1EF1c nh\u01B0 tr\u1EE5c/kh\u1EDBp/ren/vi\u1EC1n/\u1ED1c/b\xE1nh r\u0103ng khi ph\xF9 h\u1EE3p. Kh\xF4ng ch\u1EC9 v\xE0i kh\u1ED1i h\u1ED9p t\u01B0\u1EE3ng tr\u01B0ng. Gi\u1EEF gi\u1EDBi h\u1EA1n API180v\u1EADt v\xE01600\u0111i\u1EC3m; kh\xF4ng th\xEAm chi ti\u1EBFt v\xF4 ngh\u0129a \u0111\u1EC3 \u0111\u1EE7 s\u1ED1 l\u01B0\u1EE3ng. B\u1EC1 m\u1EB7t v\u1EADt li\u1EC7u d\u1EA1ng \u0111\u1ED1i t\u01B0\u1EE3ng \u0111\u1EE7mau/nham/kimLoai/van; roughnesskimlo\u1EA1i .22.. .45, s\u01A1n .35.. .6, g\u1ED7 .6.. .9; m\xE0u c\xF3 ch\u1EE7 \u0111\xEDch. roundedBox b\xE1n k\xEDnh <=n\u1EEDa c\u1EA1nh nh\u1ECF nh\u1EA5t; \u1EA9n v\u1EADt b\u1EB1ng mo, kh\xF4ng thamSo0.
M\u1ED7i h\xE0nh \u0111\u1ED9ng ph\u1EA3i gi\u1EA3i th\xEDch \u0111\xFAng l\u1EDDi: thao t\xE1c kh\u1EDBp/b\u1ED9 ph\u1EADn, thay \u0111\u1ED5i tr\u1EA1ng th\xE1i, l\u1EAFp ho\u1EB7c t\xE1ch nh\xF3m khi l\u1EDDi c\xF3 n\xF3i. M\u1ED9t c\u1EA3nh c\xF3 th\u1EC3 theo nhi\u1EC1u c\xE2u li\xEAn quan, gi\u1EEF c\xF9ng nh\u1EADn di\u1EC7n/m\xE0u/v\u1ECB tr\xED chi ti\u1EBFt. Kh\xF4ng \u0111\u1ED5i v\u1EADt m\u1ED7i c\xE2u ch\u1EC9 v\xEC sang c\xE2u m\u1EDBi. Kh\xF4ng t\u1EF1 t\xE1ch \u0111\u1ED3 n\u1EBFu l\u1EDDi kh\xF4ng nh\u1EAFc; kh\xF4ng b\xF3p m\xE9o ki\u1EBFn th\u1EE9c/s\u1EF1 ki\u1EC7n \u0111\u1EC3 th\xEAm chuy\u1EC3n \u0111\u1ED9ng. B\u1ED9 ph\u1EADn n\u1ED1i ph\u1EA3i ch\u1EA1m nhau, kh\xF4ng xuy\xEAn v\u1EADt; b\xE1nh c\xF9ng v\u1EADn t\u1ED1c b\u1EC1 m\u1EB7t ph\u1EA3i quay \u0111\xFAng chi\u1EC1u v\xE0 theo b\xE1n k\xEDnh.
G\xF3c m\xE1y ba ph\u1EA7n t\u01B0 nh\xECn r\xF5 to\xE0n b\u1ED9, c\u1EADn c\u1EA3nh c\xF3 l\xFD do v\xE0 chuy\u1EC3n m\xE1y nh\u1EB9. App c\u0103n khung theo di\u1EC5n bi\u1EBFn, camera gi\u1EEF h\u01B0\u1EDBng \u0111\u1EC3 \u0111\u1ECDc \u0111\u01B0\u1EE3c h\xECnh. \u0110\xE1nh vaiTro tieu-diem cho \u0111\u1EA7y \u0111\u1EE7 ch\u1EE7 th\u1EC3, trang-tri ch\u1EC9 c\xE1c chi ti\u1EBFt n\u1EC1n. sanKhau.nen/san/myThuat.nenPhu=#e8dfcb, myThuat={phienBan:1,nenPhu:'#e8dfcb',boCuc:'chu-tren',hienSan:false,suong:false,viTriDen:[-3,8,5],denNen:.8}. Kh\xF4ng d\u1EF1ng b\u1EC7 tr\u01B0ng b\xE0y r\u1ED9ng ho\u1EB7c n\u1EC1n l\u1EDBn l\xE0m v\u1EADt ch\xEDnh nh\u1ECF. Gi\u1EEF \u0111\xFAng l\u1EDDi \u0111\u1ECDc; kh\xF4ng t\u1EA3i model/\u1EA3nh/URL ho\u1EB7c vi\u1EBFt code ngo\xE0i h\u1EE3p \u0111\u1ED3ng.`;
export function duLieuBanVe3D(data?: any) {
  if (!data.sanKhau) throw Error("Phong c\xE1ch b\u1EA3n v\u1EBD3D c\u1EA7n thi\u1EBFt k\u1EBF \u0111\u1EA7y \u0111\u1EE7 s\xE2n kh\u1EA5u v\xE0 h\xECnh.");
  return {
    ...data,
    sanKhau: {
      ...data.sanKhau,
      nen: "#e8dfcb",
      san: "#e8dfcb",
      denChinh: "#fff2de",
      denVien: "#e1ecff",
      cuongDo: 2.4,
      myThuat: {
        phienBan: 1,
        nenPhu: "#e8dfcb",
        boCuc: "chu-tren",
        hienSan: false,
        suong: false,
        viTriDen: [-3, 8, 5],
        denNen: 0.8
      }
    }
  };
}
