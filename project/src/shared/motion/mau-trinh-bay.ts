import { CAC_MAU_YOUTUBE, huongDanMauYoutube } from "./mau-youtube";
import { CAC_PHONG_CACH_DAC_BIET, huongDanPhongCachDacBiet } from "./phong-cach-dac-biet";
import { MAU_XE_GOTHIC } from "./xe-gothic";
import { HUONG_DAN_BAN_VE_3D } from "./ban-ve-ky-thuat-3d";
import { HUONG_DAN_NET_TAY, KIEU_NET_TAY } from "./minh-hoa-net-tay";
import { HUONG_DAN_NGUOI_QUE, MAU_NGUOI_QUE, THONG_TIN_NGUOI_QUE } from "./nguoi-que";
import { HUONG_DAN_NGUOI_QUE_DIEN_ANH, MAU_NGUOI_QUE_DIEN_ANH, THONG_TIN_NGUOI_QUE_DIEN_ANH } from "./nguoi-que-dien-anh";
import { HUONG_DAN_CAT_GIAY, KIEU_CAT_GIAY } from "./cat-giay-minh-hoa";
import { CAC_MAU_THU_CONG, LOI_KE_THU_CONG } from "./mau-thu-cong";
import { CAC_MAU_BIEN_TAP, LOI_KE_BIEN_TAP } from "./mau-bien-tap";
/* unused harmony import specifier */
var mau_trinh_bay_huongDanNguyenLieuPhang;
const CAC_MAU_TRINH_BAY = [...CAC_MAU_YOUTUBE.map((m?: any) => ({
  ma: m.id,
  ten: m.ten,
  moTa: m.moTa,
  yeuCau: huongDanMauYoutube(m)
})), ...CAC_PHONG_CACH_DAC_BIET.map((m?: any) => ({
  ma: m.id,
  ten: m.ten,
  moTa: m.moTa,
  yeuCau: huongDanPhongCachDacBiet(m.id)
})), {
  ma: MAU_XE_GOTHIC,
  ten: "B\u1EA3n v\u1EBD k\u1EF9 thu\u1EADt 3D",
  moTa: "T\u1EF1 thi\u1EBFt k\u1EBF ch\u1EE7 th\u1EC3 theo n\u1ED9i dung, gi\u1EEF ch\u1EA5t li\u1EC7u v\xE0 c\xE1ch tr\xECnh b\xE0y k\u1EF9 thu\u1EADt.",
  yeuCau: HUONG_DAN_BAN_VE_3D
}, {
  ma: KIEU_NET_TAY,
  ten: "Minh h\u1ECDa n\xE9t tay",
  moTa: "N\xE9t m\u1EF1c v\xE0 m\xE0u t\xF4 nh\u1EB9 k\u1EC3 chuy\u1EC7n tr\xEAn gi\u1EA5y kem.",
  yeuCau: HUONG_DAN_NET_TAY
}, {
  ma: MAU_NGUOI_QUE,
  ten: THONG_TIN_NGUOI_QUE.ten,
  moTa: THONG_TIN_NGUOI_QUE.moTa,
  yeuCau: HUONG_DAN_NGUOI_QUE
}, {
  ma: MAU_NGUOI_QUE_DIEN_ANH,
  ten: THONG_TIN_NGUOI_QUE_DIEN_ANH.ten,
  moTa: THONG_TIN_NGUOI_QUE_DIEN_ANH.moTa,
  yeuCau: HUONG_DAN_NGUOI_QUE_DIEN_ANH
}, {
  ma: KIEU_CAT_GIAY,
  ten: "Minh h\u1ECDa c\u1EAFt gi\u1EA5y",
  moTa: "H\xECnh gi\u1EA5y m\xE0u k\u1EC3 chuy\u1EC7n, ph\u1EE5 \u0111\u1EC1 g\u1ECDn b\xEAn d\u01B0\u1EDBi.",
  yeuCau: HUONG_DAN_CAT_GIAY
}, {
  ma: "bien-tap-dac-biet",
  ten: "Bi\xEAn t\u1EADp chuy\u1EC3n \u0111\u1ED9ng",
  moTa: "Ch\u1EEF l\u1EDBn v\xE0 th\u1EBB n\u1ED9i dung theo thi\u1EBFt k\u1EBF c\xF3 s\u1EB5n.",
  yeuCau: "D\xF9ng b\u1EA3n bi\xEAn t\u1EADp c\xF3 ki\u1EC3m, kh\xF4ng t\u1EA1o m\xE3 h\xECnh h\u1ECDc m\u1EDBi."
}, {
  ma: "tu-do",
  ten: "AI s\xE1ng t\u1EA1o t\u1EF1 do",
  moTa: "AI t\u1EF1 ngh\u0129 c\xE1ch minh h\u1ECDa theo n\u1ED9i dung.",
  yeuCau: "T\u1EF1 quy\u1EBFt \u0111\u1ECBnh ng\xF4n ng\u1EEF tr\xECnh b\xE0y ph\xF9 h\u1EE3p to\xE0n b\xE0i, kh\xF4ng gi\u1EDBi h\u1EA1n ho\u1EB7c lu\xE2n phi\xEAn ba ki\u1EC3u. S\xE1ng t\u1EA1o h\u1EC7 v\u1EADt/\u1EA9n d\u1EE5, b\u1ED1i c\u1EA3nh v\xE0 di\u1EC5n bi\u1EBFn ri\xEAng; kh\xF4ng b\u1ECBa s\u1ED1 li\u1EC7u, kh\xF4ng ch\u1EC9 \u0111\u1ED5i m\xE0u/g\xF3c m\xE1y."
}, {
  ma: "mo-hinh",
  ten: "M\xF4 h\xECnh k\u1EC3 chuy\u1EC7n",
  moTa: "\u0110\u1ED3 v\u1EADt c\xF3 ch\u1EA5t li\u1EC7u, c\xF9ng kh\xF4ng gian v\xE0 di\u1EC5n bi\u1EBFn li\xEAn t\u1EE5c.",
  yeuCau: "D\xF9ng \u0111\u1ED3 v\u1EADt 3D d\u1EC5 nh\u1EADn di\u1EC7n l\xE0m \u1EA9n d\u1EE5 c\xF3 quan h\u1EC7; gi\u1EEF c\xF9ng kh\xF4ng gian, di\u1EC5n bi\u1EBFn theo l\u1EDDi. V\u1EADt li\u1EC7u g\u1ED7/g\u1ED1m/v\u1EA3i/kim lo\u1EA1i h\u1EE3p l\xFD, \xE1nh s\xE1ng m\u1EC1m; tr\xE1nh h\xECnh kh\u1ED1i tr\u1EEBu t\u01B0\u1EE3ng thay cho m\u1ECDi v\u1EADt."
}, {
  ma: "so-do",
  ten: "S\u01A1 \u0111\u1ED3 quy tr\xECnh",
  moTa: "C\xE1c b\u01B0\u1EDBc, d\xF2ng ch\u1EA3y v\xE0 quan h\u1EC7 \u0111\u01B0\u1EE3c th\u1EC3 hi\u1EC7n b\u1EB1ng kh\u1ED1i v\xE0 \u0111\u01B0\u1EDDng n\u1ED1i.",
  yeuCau: "Tr\xECnh b\xE0y nh\u01B0 s\u01A1 \u0111\u1ED3 gi\u1EA3i th\xEDch chuy\xEAn nghi\u1EC7p: c\xE1c tr\u1EA1m/kh\u1ED1i ph\xE2n bi\u1EC7t r\xF5, \u0111\u01B0\u1EDDng n\u1ED1i/m\u0169i t\xEAn v\xE0 t\xEDn hi\u1EC7u ch\u1EA1y tu\u1EA7n t\u1EF1 \u0111\u1EC3 th\u1EA5y nguy\xEAn nh\xE2n-k\u1EBFt qu\u1EA3. G\xF3c m\xE1y ch\xEDnh di\u1EC7n ho\u1EB7c h\u01A1i nghi\xEAng, b\u1ED1 c\u1EE5c g\u1ECDn; kh\xF4ng d\u1EF1ng c\xE2y/ch\u1EADu/\u0111\u1EC1n ho\u1EB7c v\u1EADt trang tr\xED thay cho s\u01A1 \u0111\u1ED3. D\xF9ng v\u1EADt/bi\u1EC3u t\u01B0\u1EE3ng h\xECnh h\u1ECDc d\u1EC5 hi\u1EC3u; ph\u1EE5 \u0111\u1EC1 chung di\u1EC5n gi\u1EA3i \xFD, kh\xF4ng t\u1EF1 vi\u1EBFt text trong code."
}, {
  ma: "du-lieu",
  ten: "Bi\u1EC3u \u0111\u1ED3 v\xE0 t\xEDch l\u0169y",
  moTa: "So s\xE1nh, xu h\u01B0\u1EDBng, t\xEDch l\u0169y v\xE0 thay \u0111\u1ED5i theo th\u1EDDi gian.",
  yeuCau: "Tr\xECnh b\xE0y b\u1EB1ng tr\u1EE5c, c\u1ED9t/\u0111\u01B0\u1EDDng, c\xE1c \u0111\u01A1n v\u1ECB t\xEDch l\u0169y v\xE0 chuy\u1EC3n \u0111\u1ED9ng \u0111\u1EA7u s\xE1ng. \u0110i\u1EC3m nh\xECn ch\xEDnh di\u1EC7n, l\xE0m r\xF5 t\u0103ng d\u1EA7n/so s\xE1nh theo l\u1EDDi; kh\xF4ng d\xF9ng c\xE2y/ch\u1EADu/\u0111\u1EC1n l\xE0m v\u1EADt ch\xEDnh. Ch\u1EC9 th\u1EC3 hi\u1EC7n con s\u1ED1 k\u1ECBch b\u1EA3n cung c\u1EA5p; n\u1EBFu kh\xF4ng c\xF3 s\u1ED1 th\xEC d\xF9ng s\u01A1 \u0111\u1ED3 \u0111\u1ECBnh t\xEDnh, kh\xF4ng b\u1ECBa m\u1EE9c l\xE3i hay s\u1ED1 li\u1EC7u. Kh\xF4ng t\u1EF1 vi\u1EBFt text trong code."
}, {
  ma: "ho-so",
  ten: "H\u1ED3 s\u01A1 k\u1EBFt n\u1ED1i",
  moTa: "Th\u1EBB minh h\u1ECDa v\xE0 d\u1EEF ki\u1EC7n tr\xEAn b\xE0n bi\xEAn t\u1EADp.",
  yeuCau: "Thi\u1EBFt k\u1EBF h\xECnh minh h\u1ECDa nh\u01B0 c\xE1c m\u1EA3nh c\u1EAFt c\xF3 chi\u1EC1u s\xE2u m\u1ECFng, m\xE0u gi\u1EA5y/\u0111\u1ECF g\u1EA1ch/xanh m\u1EF1c, nh\xECn g\u1EA7n ch\xEDnh di\u1EC7n. H\xECnh ph\u1EA3i thay \u0111\u1ED5i \u0111\u1EC3 gi\u1EA3i th\xEDch l\u1EDDi: n\u1ED1i, t\xE1ch, b\u1ED5 sung ho\u1EB7c l\xE0m r\xF5 quan h\u1EC7 th\u1EADt; kh\xF4ng ch\u1EC9 x\u1EBFp th\u1EBB tr\u1ED1ng. Khung h\u1ED3 s\u01A1, tr\xEDch l\u1EDDi v\xE0 \u0111\u01B0\u1EDDng li\xEAn h\u1EC7 theo m\u1ED1c c\xE2u do app d\u1EF1ng; kh\xF4ng v\u1EBD ch\u1EEF trong code. Kh\xF4ng s\xE0n/b\u1EC7, b\u1ED1 c\u1EE5c chu-tren."
}, {
  ma: "ban-ve",
  ten: "B\u1EA3n v\u1EBD c\u1EA5u tr\xFAc",
  moTa: "B\u1ED9 ph\u1EADn, m\u1EB7t c\u1EAFt v\xE0 l\u1EAFp gh\xE9p theo l\u1EDDi.",
  yeuCau: "Thi\u1EBFt k\u1EBF h\xECnh c\xF3 c\xE1c b\u1ED9 ph\u1EADn nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c, n\u1EC1n s\xE1ng k\u1EF9 thu\u1EADt, v\u1EADt li\u1EC7u nh\xE1m m\xE0u xanh m\u1EF1c/xanh ng\u1ECDc/cam. Ch\u1ECDn t\xE1ch l\u1EDBp, nh\xECn xuy\xEAn, t\xF4 ti\xEAu \u0111i\u1EC3m ho\u1EB7c l\u1EAFp gh\xE9p ph\xF9 h\u1EE3p \xFD ngh\u0129a; gi\u1EEF v\u1ECB tr\xED v\xE0 ID b\u1ED9 ph\u1EADn gi\u1EEFa c\xE1c c\xE2u, kh\xF4ng \xE9p m\u1ECDi v\u1EADt th\xE0nh ba l\u1EDBp. D\xF9ng segment l\xE0m \u0111\u01B0\u1EDDng c\u1EA5u tr\xFAc, mo \u0111\u1EC3 l\u1ED9 ph\u1EA7n b\xEAn trong. Kh\xF4ng b\u1ECBa c\u1EA5u t\u1EA1o hay k\xEDch th\u01B0\u1EDBc; kh\xE1i ni\u1EC7m tr\u1EEBu t\u01B0\u1EE3ng ch\u1EC9 d\xF9ng s\u01A1 \u0111\u1ED3 \u0111\u1ECBnh t\xEDnh r\xF5 ngh\u0129a. App d\u1EF1ng l\u01B0\u1EDBi/khung b\u1EA3n v\u1EBD; kh\xF4ng v\u1EBD ch\u1EEF trong code. Kh\xF4ng s\xE0n, b\u1ED1 c\u1EE5c chu-tren."
}, {
  ma: "giao-dien",
  ten: "Giao di\u1EC7n s\u1ED1",
  moTa: "T\xE0i li\u1EC7u, th\xF4ng tin v\xE0 thay \u0111\u1ED5i tr\u1EA1ng th\xE1i.",
  yeuCau: "Thi\u1EBFt k\u1EBF minh h\u1ECDa ph\u1EB3ng ho\u1EB7c 2.5D r\xF5 ngh\u0129a nh\u01B0 v\u1EADt ph\u1EA9m th\xF4ng tin, th\u1EBB c\xF4ng vi\u1EC7c, \u0111\u01B0\u1EDDng truy\u1EC1n ho\u1EB7c t\xECnh hu\u1ED1ng tr\xEAn m\xE0n h\xECnh. T\u1EA1o di\u1EC5n bi\u1EBFn ch\u1ECDn, s\u1EAFp x\u1EBFp, ph\xE2n t\xE1ch, n\u1ED1i ho\u1EB7c \u0111\u1ED5i tr\u1EA1ng th\xE1i c\xF3 c\u0103n c\u1EE9 trong l\u1EDDi. Kh\xF4ng t\u1EF1 t\u1EA1o ph\u1EA3n h\u1ED3i tin nh\u1EAFn, \u0111\xE1nh d\u1EA5u ho\xE0n th\xE0nh hay s\u1ED1 \u0111\u1EBFm n\u1EBFu l\u1EDDi kh\xF4ng x\xE1c nh\u1EADn. App d\u1EF1ng c\u1EEDa s\u1ED5 v\xE0 ch\u1EEF tr\xEDch nguy\xEAn l\u1EDDi, kh\xF4ng d\u1EF1ng ch\u1EEF/thanh gi\u1EA3 trong code. N\u1EC1n s\xE1ng trung t\xEDnh, kh\xF4ng s\xE0n/b\u1EC7, b\u1ED1 c\u1EE5c chu-tren."
}, {
  ma: "giay-cat",
  ten: "Sa b\xE0n c\u1EAFt l\u1EDBp",
  moTa: "S\xE2n kh\u1EA5u gi\u1EA5y nhi\u1EC1u t\u1EA7ng v\xE0 m\u1EA3ng c\u1EAFt m\u1ECFng.",
  yeuCau: "D\u1EF1ng t\xECnh hu\u1ED1ng b\u1EB1ng c\xE1c silhouette gi\u1EA5y m\u1ECFng, KH\xD4NG m\xF4 h\xECnh nh\u1EF1a/c\u01A1 kh\xED. T\u1EF1 v\u1EBD \u0111\u01B0\u1EDDng vi\u1EC1n hinh extrude d\xE0y .04.. .12 cho ng\u01B0\u1EDDi/v\u1EADt/c\u1EA3nh t\u1EEB \u0111a gi\xE1c; chia \xEDt nh\u1EA5t ba t\u1EA7ng xa-g\u1EA7n theo Z (v\xED d\u1EE5 z=-.7,0,.6), c\xF3 m\u1EA3ng ti\u1EC1n c\u1EA3nh v\xE0 h\u1EADu c\u1EA3nh vaiTro trang-tri, ch\u1EE7 th\u1EC3 vaiTro tieu-diem \u0111\u1EE7 l\u1EDBn. Nh\xE1m .9, kimLoai=0, m\xE0u kem/xanh r\xEAu/\u0111\u1EA5t nung, camera g\u1EA7n ch\xEDnh di\u1EC7n. C\xE1c t\u1EA7ng tr\u01B0\u1EE3t nh\u1EB9 kh\xE1c t\u1ED1c \u0111\u1ED9 nh\u01B0ng v\u1EADt trong c\xF9ng c\u1EE5m ph\u1EA3i gi\u1EEF quan h\u1EC7. Di\u1EC5n bi\u1EBFn l\xE0m r\xF5 l\u1EDDi, kh\xF4ng ch\u1EC9 tr\u01B0\u1EE3t to\xE0n c\u1EA3nh. App c\xF3 vi\u1EC1n s\xE2n kh\u1EA5u gi\u1EA5y, kh\xF4ng t\u1EF1 d\u1EF1ng h\u1ED9p th\u1EBB/c\u1EEDa s\u1ED5. Kh\xF4ng s\xE0n, chu-tren, suong=false, nen/nenPhu s\xE1ng c\xF9ng m\xE0u."
}, {
  ma: "phac-thao",
  ten: "S\u1ED5 tay ph\xE1c th\u1EA3o",
  moTa: "N\xE9t m\u1EF1c v\u1EBD d\u1EA7n v\xE0 d\u1EA1 quang tr\xEAn gi\u1EA5y.",
  yeuCau: "App CHUY\u1EC2N h\xECnh h\u1ECDc \u0111\xE3 ki\u1EC3m sang N\xC9T SVG v\xE0 v\u1EBD d\u1EA7n, kh\xF4ng d\xF9ng \xE1nh s\xE1ng/kh\u1ED1i 3D b\xF3ng. Thi\u1EBFt k\u1EBF bi\u1EC3u t\u01B0\u1EE3ng ph\u1EB3ng t\u1EEB extrude r\u1EA5t m\u1ECFng (.02.. .06), tube/segment, v\xF2ng cylinder/sphere d\u1EB9t; tr\xE1nh m\xF4 h\xECnh chi ti\u1EBFt nhi\u1EC1u m\u1EB7t/c\u01A1 kh\xED. G\xF3c camera CH\xCDNH DI\u1EC6N [0,2,12] nh\xECn [0,2,0], v\u1EADt c\xF9ng m\u1EB7t ph\u1EB3ng XY, kh\xF4ng nghi\xEAng ho\u1EB7c xoay \u0111\u1EC3 khoe chi\u1EC1u s\xE2u. D\xF9ng m\xE0u m\u1EF1c #263b43, \u0111\u1ECF g\u1EA1ch #a64232, xanh r\xEAu #356756. Ch\u1EE7 th\u1EC3 hi\u1EC7n tu\u1EA7n t\u1EF1 theo mocCau b\u1EB1ng mo/tiLe; gi\u1EEF c\xE1c n\xE9t/\xFD c\u0169 \u0111\u1EBFn cu\u1ED1i c\u1EA3nh, n\u1ED1i th\xEAm h\xECnh m\u1EDBi \u0111\u1EC3 gi\u1EA3i th\xEDch. Kh\xF4ng v\u1EBD ch\u1EEF. Kh\xF4ng t\u1EA1o n\u1EC1n b\u1EB1ng geometry; app c\xF3 gi\u1EA5y ch\u1EA5m. Kh\xF4ng s\xE0n, chu-tren, suong=false; nen v\xE0 nenPhu c\xF9ng #f7f4eb."
}, {
  ma: "cuon-tranh",
  ten: "Cu\u1ED9n tranh li\xEAn ho\xE0n",
  moTa: "C\xE1c c\u1EE5m h\xECnh n\u1ED1i nhau tr\xEAn m\u1ED9t d\u1EA3i tranh.",
  yeuCau: "B\u1EAET BU\u1ED8C m\u1ED7i c\xE2u \u0111\xFAng m\u1ED9t c\u1EA3nh: canh[i].cau=[i+1], kh\xF4ng g\u1ED9p nhi\u1EC1u c\xE2u trong m\u1ED9t c\u1EA3nh. App \u0111\u1EB7t c\xE1c c\u1EA3nh c\u1EA1nh nhau v\xE0 lia li\xEAn t\u1EE5c theo \u0111\u01B0\u1EDDng d\u1EABn: ngang \u0111i tr\xE1i sang ph\u1EA3i, d\u1ECDc \u0111i t\u1EEB tr\xEAn xu\u1ED1ng. M\u1ED7i c\u1EA3nh l\xE0 m\u1ED9t c\u1EE5m minh h\u1ECDa ph\u1EB3ng ho\u1EB7c 2.5D KH\xD4NG khung/b\u1EC7/s\xE0n/c\u1EEDa s\u1ED5, c\xF9ng m\xE0u v\xE0 t\u1EF7 l\u1EC7 h\xECnh xuy\xEAn b\xE0i. H\xECnh \u1EDF \u0111\u1EA7u/cu\u1ED1i ph\u1EA3i ho\xE0n ch\u1EC9nh, kh\xF4ng t\u1EEB tr\u1ED1ng/bay ra kh\u1ECFi khung: app c\u1EA7n gi\u1EEF h\xECnh cu\u1ED1i khi cu\u1ED9n qua. N\u1ED9i dung m\u1ED7i c\u1EE5m v\u1EABn c\xF3 di\u1EC5n bi\u1EBFn gi\u1EA3i th\xEDch, kh\xF4ng ch\u1EC9 m\u1ED9t bi\u1EC3u t\u01B0\u1EE3ng l\u1EAFc/xoay. Gi\u1EEF h\u1EC7 v\u1EADt li\xEAn quan gi\u1EEFa c\xE2u, kh\xF4ng b\u1ECBa d\u1EEF ki\u1EC7n. Kh\xF4ng t\u1EF1 t\u1EA1o \u0111\u01B0\u1EDDng d\u1EABn l\u1EDBn: app v\u1EBD \u0111\u01B0\u1EDDng n\u1ED1i xuy\xEAn su\u1ED1t. Camera g\u1EA7n ch\xEDnh di\u1EC7n, nen v\xE0 nenPhu c\xF9ng #f3f1e8, kh\xF4ng s\xE0n, chu-tren, suong=false."
}, {
  ma: "chieu-bong",
  ten: "B\xE0n \u0111\xE8n chi\u1EBFu b\xF3ng",
  moTa: "V\u1EADt, ngu\u1ED3n s\xE1ng v\xE0 h\xECnh b\xF3ng k\u1EC3 chuy\u1EC7n.",
  yeuCau: "D\xF9ng kho nguy\xEAn li\u1EC7u ph\u1EB3ng, v\u1EADt nh\u1ECF s\xE1ng r\xF5 \u1EDF ti\u1EC1n c\u1EA3nh, b\xF3ng ph\xF3ng to ph\xEDa sau. Ch\u1ECDn nguyenLieu.bong kh\xE1c ch\u1EE7 th\u1EC3 khi l\u1EDDi c\xF3 \u1EA9n d\u1EE5; phongBong v\xE0 den thay \u0111\u1ED5i theo mocCau \u0111\u1EC3 t\u1EA1o/thu \xE1p l\u1EF1c, \u0111\u1EC3 l\u1ED9 ho\u1EB7c che m\u1ED9t v\u1EADt. Kh\xF4ng g\u1ECDi \u0111\xE2y l\xE0 m\xF4 ph\u1ECFng v\u1EADt l\xFD th\u1EADt. Kh\xF4ng \u0111\u1EC3 b\xF3ng ch\u1EC9 trang tr\xED. N\u1EC1n/nenPhu #303949, ch\u1EEF s\xE1ng t\u01B0\u01A1ng ph\u1EA3n; kh\xF4ng s\xE0n 3D, chu-tren, suong=false."
}, {
  ma: "cat-dan",
  ten: "T\u1EA1p ch\xED c\u1EAFt d\xE1n",
  moTa: "M\u1EA3ng h\xECnh c\u1EAFt vi\u1EC1n gi\u1EA5y v\xE0 nh\u1ECBp bi\xEAn t\u1EADp.",
  yeuCau: "D\xF9ng kho h\xECnh ph\u1EB3ng t\xE1ch b\u1ED9 ph\u1EADn, kh\xF4ng x\u1EBFp h\xECnh v\xE0o th\u1EBB/h\u1ED9p b\u1EB1ng nhau. Gi\u1EEF m\u1EA3nh ch\u1EE7 l\u1EF1c xuy\xEAn c\xE2u; t\xE1ch/gh\xE9p, m\u1EDF n\u1EAFp, xoay kim ho\u1EB7c gom c\xE1c v\u1EADt theo \u0111\xFAng ngh\u0129a. App b\u1ECDc vi\u1EC1n tr\u1EAFng v\xE0 b\xF3ng ng\u1EAFn, l\u01B0\u1EE3ng t\u1EED v\u1ECB tr\xED/g\xF3c12nh\u1ECBp/gi\xE2y; d\xF9ng t theo mocCau v\u1EABn gi\u1EEF \u0111\xFAng l\u1EDDi. Kh\xF4ng v\u1EBD ch\u1EEF/s\u1ED1 gi\u1EA3. N\u1EC1n/nenPhu #f4ead7; chu-tren, kh\xF4ng s\xE0n/s\u01B0\u01A1ng."
}, {
  ma: "net-sang",
  ten: "Tia s\xE1ng & \u0110\u01B0\u1EDDng d\u1EABn",
  moTa: "N\xE9t s\xE1ng t\u1EA1o th\xE0nh ng\u01B0\u1EDDi v\xE0 \u0111\u1ED3 v\u1EADt.",
  yeuCau: "B\u1EA3n th\xE2n n\xE9t t\u1EA1o ra h\xECnh ng\u01B0\u1EDDi/\u0111\u1ED3 v\u1EADt nh\u1EADn di\u1EC7n r\xF5. D\xF9ng net:[tu,den] theo mocCau \u0111\u1EC3 r\xFAt h\xECnh tr\u01B0\u1EDBc v\xE0 v\u1EBD h\xECnh ti\u1EBFp; kh\xF4ng ch\u1EC9 h\u1EA1t ch\u1EA1y tr\xEAn d\xE2y. C\xF3 th\u1EC3 gi\u1EEF h\xECnh ch\xEDnh r\u1ED3i r\xFAt/v\u1EBD b\u1ED9 ph\u1EADn b\u1ECB t\xE1c \u0111\u1ED9ng. Kh\xF4ng h\u1EE9a morph tr\u1EF1c ti\u1EBFp: v1 r\xFAt v\xE0 v\u1EBD l\u1EA1i c\xE1c n\xE9t c\xF3 s\u1EB5n, ch\u1EA5p nh\u1EADn nhi\u1EC1u nh\xE1nh thay v\xEC \xE9p m\u1ED9t n\xE9t l\xE0m m\u1EA5t d\xE1ng. Ch\u1ECDn m\xE0u n\xE9t s\xE1ng #f6f7eb/#2ec4b6/#ff7659. N\u1EC1n/nenPhu #0d131a, chu-tren, kh\xF4ng s\xE0n/s\u01B0\u01A1ng."
}, {
  ma: "kinh-lup",
  ten: "K\xEDnh l\xFAp soi chi ti\u1EBFt",
  moTa: "B\u1EE9c tranh in m\u1EDD v\xE0 k\xEDnh l\xFAp soi \u0111\xFAng \u0111i\u1EC1u \u0111ang k\u1EC3.",
  yeuCau: 'D\u1EF1ng M\u1ED8T b\u1EE9c tranh t\xECnh hu\u1ED1ng \u0111\u1EA7y \u0111\u1EE7 3\u20138 v\u1EADt c\xF3 quan h\u1EC7, gi\u1EEF xuy\xEAn c\xE1c c\xE2u. App in m\u1EDD c\u1EA3 b\u1EE9c tranh v\xE0 t\u1EF1 v\u1EBD k\xEDnh l\xFAp tr\u01B0\u1EE3t t\u1EDBi v\u1EADt \u0111ang c\xF3 vaiTro:"tieu-diem": trong k\xEDnh ph\xF3ng to v\xE0 hi\u1EC7n m\xE0u th\u1EADt; ch\u1ED7 \u0111\xE3 soi xong gi\u1EEF v\xF2ng d\u1EA5u. Theo mocCau, ch\u1EC9 \u0111\u1EB7t vaiTro:"tieu-diem" cho v\u1EADt/b\u1ED9 ph\u1EADn l\u1EDDi \u0111ang nh\u1EAFc (th\u01B0\u1EDDng m\u1ED9t v\u1EADt m\u1ED9t l\xFAc), c\xE1c v\u1EADt kh\xE1c "chinh"; kh\xF4ng \u0111\u1EC3 m\u1ECDi v\u1EADt tieu-diem c\xF9ng l\xFAc. Khi l\u1EDDi n\xF3i v\u1EC1 chi ti\u1EBFt, t\xE1ch \u0111\xFAng b\u1ED9 ph\u1EADn \u0111\xF3 \u0111\u1EC3 k\xEDnh soi v\xE0o. V\u1EADt trong k\xEDnh ph\u1EA3i thay \u0111\u1ED5i c\xF3 ngh\u0129a (m\u1EDF n\u1EAFp, xoay kim, t\xE1ch m\u1EA3nh, l\u1ED9 v\u1EADt \u1EA9n ph\xEDa sau) ch\u1EE9 kh\xF4ng ch\u1EC9 \u0111\u01B0\u1EE3c ph\xF3ng to; kh\xF4ng t\u1EF1 ph\xF3ng to b\u1EB1ng tiLe \u0111\u1EC3 gi\u1EA3 k\xEDnh. C\xE1c v\u1EADt n\u1EB1m t\xE1ch nhau \u0111\u1EE7 xa \u0111\u1EC3 k\xEDnh soi ri\xEAng t\u1EEBng v\u1EADt. N\u1EC1n/nenPhu #eef0ea; chu-tren, kh\xF4ng s\xE0n/s\u01B0\u01A1ng.'
}, {
  ma: "truyen-tranh",
  ten: "D\u1EA3i truy\u1EC7n tranh",
  moTa: "N\xE9t m\u1EF1c, ch\u1EA5m tram v\xE0 c\xE1c \xF4 di\u1EC5n bi\u1EBFn.",
  yeuCau: "H\xECnh ph\u1EB3ng ki\u1EC3u truy\u1EC7n tranh: app vi\u1EC1n m\u1EF1c \u0111en, \u0111\u1ED5 ch\u1EA5m tram, t\u1EF1 v\u1EBD \u0111\u01B0\u1EDDng t\u1ED1c \u0111\u1ED9 khi v\u1EADt di chuy\u1EC3n nhanh v\xE0 tia b\u1EADt khi v\u1EADt m\u1EDBi xu\u1EA5t hi\u1EC7n gi\u1EEFa c\u1EA3nh. Khi sang c\xE2u m\u1EDBi trong c\xF9ng c\u1EA3nh, app \u0111\xF3ng b\u0103ng khung cu\u1ED1i c\xE2u tr\u01B0\u1EDBc th\xE0nh \xF4 truy\u1EC7n nh\u1ECF (gi\u1EEF t\u1ED1i \u0111a hai \xF4) \u0111\u1EC3 ng\u01B0\u1EDDi xem th\u1EA5y tr\u01B0\u1EDBc\u2013sau. V\xEC v\u1EADy g\u1ED9p 2\u20134 c\xE2u li\xEAn quan v\xE0o m\u1ED9t c\u1EA3nh; cu\u1ED1i m\u1ED7i c\xE2u ph\u1EA3i d\u1EEBng \u1EDF m\u1ED9t b\u1ED1 tr\xED KH\xC1C r\xF5 c\xE2u tr\u01B0\u1EDBc (v\u1EADt \u0111\u1ED5i ch\u1ED7, b\u1ED9 ph\u1EADn bung ra, nh\xE2n v\u1EADt \u0111\u1ED5i t\u01B0 th\u1EBF) \u0111\u1EC3 \xF4 c\u0169 k\u1EC3 \u0111\u01B0\u1EE3c di\u1EC5n bi\u1EBFn. Chuy\u1EC3n \u0111\u1ED9ng ki\u1EC3u nhanh r\u1ED3i d\u1EEBng h\u1EB3n (\u0111i t\u1EDBi v\u1ECB tr\xED r\u1ED3i \u0111\u1EE9ng), kh\xF4ng tr\xF4i \u0111\u1EC1u su\u1ED1t c\xE2u. Kh\xF4ng v\u1EBD ch\u1EEF, bong b\xF3ng tho\u1EA1i hay t\u1EEB t\u01B0\u1EE3ng thanh. N\u1EC1n/nenPhu #fbf5e6; chu-tren, kh\xF4ng s\xE0n/s\u01B0\u01A1ng."
}, {
  ma: "mua-roi",
  ten: "S\xE2n kh\u1EA5u m\xFAa r\u1ED1i",
  moTa: "Con r\u1ED1i treo d\xE2y tr\xEAn s\xE2n kh\u1EA5u m\xE0n nhung.",
  yeuCau: 'App v\u1EBD m\xE0n nhung, s\xE0n g\u1ED7, \u0111\xE8n r\u1ECDi v\xE0 D\xC2Y TREO t\u1EEB thanh \u0111i\u1EC1u khi\u1EC3n xu\u1ED1ng m\u1ED7i v\u1EADt vaiTro "chinh"/"tieu-diem"; v\u1EADt vaiTro "trang-tri" l\xE0 \u0111\u1EA1o c\u1EE5 \u0111\u1EE9ng y\xEAn tr\xEAn s\xE0n, kh\xF4ng c\xF3 d\xE2y. H\u1EE3p v\u1EDBi chuy\u1EC7n \u0111i\u1EC1u g\xEC \u0111ang \u0111i\u1EC1u khi\u1EC3n, chi ph\u1ED1i ho\u1EB7c k\xE9o \u0111\u1EA9y h\xE0nh vi. T\xE1ch b\u1ED9 ph\u1EADn (tay, \u0111\u1EA7u, kim, n\u1EAFp) v\xE0 xoay quanh pivot \u0111\u1EC3 con r\u1ED1i c\u1EED \u0111\u1ED9ng theo l\u1EDDi; di chuy\u1EC3n c\xF3 nh\u1ECBp nh\xFAn nh\u1EB9 nh\u01B0 \u0111\u01B0\u1EE3c gi\u1EADt d\xE2y, kh\xF4ng bay t\u1EF1 do. \u0110\u1EB7t nh\xE2n v\u1EADt \u1EDF n\u1EEDa d\u01B0\u1EDBi s\xE2n kh\u1EA5u \u0111\u1EC3 d\xE2y c\xF3 ch\u1ED7. \u1EA8n d\u1EE5 ph\u1EA3i b\xE1m l\u1EDDi: kh\xF4ng t\u1EF1 th\xEAm k\u1EBB gi\u1EADt d\xE2y ho\u1EB7c n\u1EA1n nh\xE2n khi k\u1ECBch b\u1EA3n kh\xF4ng n\xF3i. N\u1EC1n/nenPhu #2a1d1f, ch\u1EEF s\xE1ng t\u01B0\u01A1ng ph\u1EA3n; chu-tren, kh\xF4ng s\xE0n 3D, suong=false.'
}, {
  ma: "bang-chuyen",
  ten: "B\u0103ng chuy\u1EC1n \xFD t\u01B0\u1EDFng",
  moTa: "T\u1EEBng \xFD d\u1EEBng \u1EDF m\u1ED9t tr\u1EA1m quan s\xE1t tr\xEAn b\u0103ng chuy\u1EC1n.",
  yeuCau: "App t\u1EF1 v\u1EBD b\u0103ng chuy\u1EC1n v\xE0 con l\u0103n, chuy\u1EC3n to\xE0n b\u1ED9 h\xECnh ra/v\xE0o tr\u1EA1m khi sang c\xE2u trong c\xF9ng c\u1EA3nh. G\u1ED9p c\xE1c c\xE2u li\xEAn quan v\xE0o m\u1ED9t c\u1EA3nh; m\u1ED7i c\xE2u l\xE0 m\u1ED9t b\u01B0\u1EDBc ho\u1EB7c m\u1ED9t t\xECnh hu\u1ED1ng \u0111\u01B0\u1EE3c quan s\xE1t. Gi\u1EEF v\u1EADt trong v\xF9ng trung t\xE2m, h\xE0nh \u0111\u1ED9ng t\u1EA1i ch\u1ED7 khi l\u1EDDi \u0111\u1ECDc, KH\xD4NG t\u1EF1 \u0111\u1EA9y c\u1EA3 c\u1EE5m ch\u1EA1y ngang v\xEC app \u0111\xE3 l\xE0m ph\u1EA7n \u0111\u01B0a qua tr\u1EA1m. Cu\u1ED1i c\xE2u \u0111\u1EC3 h\xECnh r\xF5 tr\u01B0\u1EDBc khi \u0111i ra. D\xF9ng h\xECnh to\xE0n b\u1ED9 ho\u1EB7c b\u1ED9 ph\u1EADn c\xF3 quan h\u1EC7; kh\xF4ng v\u1EBD b\u0103ng chuy\u1EC1n l\u1EA7n n\u1EEFa. Kh\xF4ng bi\u1EBFn \xFD li\u1EC7t k\xEA th\xE0nh quan h\u1EC7 nguy\xEAn nh\xE2n n\u1EBFu l\u1EDDi kh\xF4ng n\xF3i. N\u1EC1n/nenPhu #edf3f6, chu-tren, kh\xF4ng s\xE0n/s\u01B0\u01A1ng."
}, {
  ma: "vong-xoay",
  ten: "V\xF2ng xoay kh\xE1m ph\xE1",
  moTa: "C\xE1c ch\u1EE7 th\u1EC3 thay nhau ra ph\xEDa tr\u01B0\u1EDBc tr\xEAn m\u1ED9t v\xF2ng xoay.",
  yeuCau: "App t\u1EF1 \u0111\u1EB7t c\xE1c ch\u1EE7 th\u1EC3 tr\xEAn v\xF2ng xoay c\xF3 chi\u1EC1u s\xE2u, \u0111\u01B0a v\u1EADt vaiTro tieu-diem ra ph\xEDa tr\u01B0\u1EDBc v\xE0 gi\u1EEF v\u1EADt kh\xE1c nh\u1ECF h\u01A1n ph\xEDa sau. D\xF9ng 2\u20134 ch\u1EE7 th\u1EC3 TO\xC0N B\u1ED8 (nguyenLieu.phan=toan-bo), m\u1ED7i ch\u1EE7 th\u1EC3 m\u1ED9t id b\u1EC1n xuy\xEAn c\xE1c c\xE2u; kh\xF4ng t\xE1ch t\u1EEBng tay/ch\xE2n th\xE0nh v\u1EADt \u0111\u1ED9c l\u1EADp v\xEC s\u1EBD b\u1ECB \u0111\u1EB7t sang ch\u1ED7 kh\xE1c tr\xEAn v\xF2ng. Gi\u1EEF 2\u20134 ch\u1EE7 th\u1EC3 hi\u1EC7n t\u1EEB \u0111\u1EA7u t\u1EDBi cu\u1ED1i; theo mocCau ch\u1EC9 \u0111\u1EB7t \u0111\xFAng M\u1ED8T v\u1EADt tieu-diem \u0111ang \u0111\u01B0\u1EE3c nh\u1EAFc, c\xE1c v\u1EADt c\xF2n l\u1EA1i chinh. B\u1ED1 tr\xED viTri c\xE1c v\u1EADt t\xE1ch nhau nh\u01B0ng gi\u1EEF \u1ED5n \u0111\u1ECBnh; KH\xD4NG t\u1EF1 quay ho\u1EB7c di chuy\u1EC3n to\xE0n c\u1EE5m v\xF2ng v\xEC app \u0111\xE3 l\xE0m. C\xF3 th\u1EC3 xoay b\u1ED9 ph\u1EADn b\u1EB1ng c\xE1ch ch\u1ECDn to\xE0n h\xECnh kh\xE1c ph\xF9 h\u1EE3p, kh\xF4ng gi\u1EA3 s\u1ED1 li\u1EC7u ho\u1EB7c th\u1EE9 h\u1EA1ng. H\u1EE3p l\u1EA7n l\u01B0\u1EE3t kh\xE1m ph\xE1 c\xE1c kh\xEDa c\u1EA1nh. N\u1EC1n/nenPhu #eff4ef, chu-tren, kh\xF4ng s\xE0n/s\u01B0\u01A1ng."
}, {
  ma: "sach-lat",
  ten: "S\xE1ch l\u1EADt k\u1EC3 chuy\u1EC7n",
  moTa: "H\xECnh s\u1ED1ng tr\xEAn trang, l\u1EADt trang khi sang \xFD m\u1EDBi.",
  yeuCau: "App v\u1EBD s\xE1ch v\xE0 t\u1EF1 l\u1EADt trang khi sang c\xE2u trong c\xF9ng c\u1EA3nh: trang \u0111ang l\u1EADt gi\u1EEF khung cu\u1ED1i c\xE2u tr\u01B0\u1EDBc, trang d\u01B0\u1EDBi l\xE0 h\xECnh \u0111ang di\u1EC5n bi\u1EBFn c\u1EE7a c\xE2u m\u1EDBi. G\u1ED9p c\xE1c c\xE2u li\xEAn quan, m\u1ED7i c\xE2u c\xF3 m\u1ED9t b\u1ED1 tr\xED ho\u1EB7c tr\u1EA1ng th\xE1i m\u1EDBi r\xF5 r\xE0ng (tr\u01B0\u1EDBc/sau, g\u1EB7p v\u1EA5n \u0111\u1EC1/gi\u1EA3i quy\u1EBFt). Gi\u1EEF c\xF9ng id cho nh\xE2n v\u1EADt/\u0111\u1ED3 xuy\xEAn c\xE2u; thay tr\u1EA1ng th\xE1i theo mocCau th\u1EF1c. Kh\xF4ng t\u1EF1 v\u1EBD s\xE1ch/trang/ch\u1EEF ho\u1EB7c t\u1EF1 xoay to\xE0n c\u1EE5m gi\u1EA3 l\u1EADt v\xEC app \u0111\xE3 l\xE0m. Kh\xF4ng chia m\u1ED7i c\xE2u th\xE0nh c\u1EA3nh ri\xEAng n\u1EBFu ch\xFAng thu\u1ED9c c\xF9ng m\u1ED9t di\u1EC5n bi\u1EBFn; m\u1ED9t c\u1EA3nh m\u1ED9t c\xE2u v\u1EABn c\xF3 trang nh\u01B0ng kh\xF4ng c\xF3 l\u1EA7n l\u1EADt b\xEAn trong. N\u1EC1n/nenPhu #f5f0e6, chu-tren, kh\xF4ng s\xE0n/s\u01B0\u01A1ng."
}, {
  ma: "hoat-hinh",
  ten: "Ho\u1EA1t h\xECnh nh\xE2n v\u1EADt",
  moTa: "Nh\xE2n v\u1EADt m\xE0u, n\xE9t vi\u1EC1n v\xE0 di\u1EC5n xu\u1EA5t theo c\xE2u chuy\u1EC7n.",
  yeuCau: "Ch\u1EC9 m\u1ED9t gi\u1ECDng k\u1EC3 xuy\xEAn b\xE0i; nh\xE2n v\u1EADt di\u1EC5n l\u1EA1i l\u1EDDi k\u1EC3, kh\xF4ng nh\xE9p mi\u1EC7ng hay \u0111\u1ED1i tho\u1EA1i nhi\u1EC1u gi\u1ECDng. \u0110\xE2y l\xE0 PHIM HO\u1EA0T H\xCCNH k\u1EC3 chuy\u1EC7n, kh\xF4ng b\u1EAFt k\u1ECBch b\u1EA3n th\xE0nh b\xE0i gi\u1EA3ng, infographic, bi\u1EC3u \u0111\u1ED3 ho\u1EB7c l\u1EDDi khuy\xEAn. Di\u1EC5n \u0111\xFAng s\u1EF1 ki\u1EC7n, c\u1EA3m x\xFAc v\xE0 h\xE0nh \u0111\u1ED9ng trong l\u1EDDi: \u0111\u1EDDi th\u01B0\u1EDDng, h\xE0i, phi\xEAu l\u01B0u, ng\u1EE5 ng\xF4n \u0111\u1EC1u \u0111\u01B0\u1EE3c. Thi\u1EBFt k\u1EBF nh\xE2n v\u1EADt m\u1EDBi b\u1EB1ng h\xECnh h\u1ECDc API2, kh\xF4ng b\u1ECB gi\u1EDBi h\u1EA1n kho h\xECnh ph\u1EB3ng20v\u1EADt. M\u1ED7i nh\xE2n v\u1EADt c\xF3 \u0111\u1EA7u/th\xE2n/m\u1EAFt/tay/ch\xE2n ho\u1EB7c b\u1ED9 ph\u1EADn ph\xF9 h\u1EE3p lo\xE0i; gi\u1EEF t\u1EF7 l\u1EC7, qu\u1EA7n \xE1o/m\xE0u v\xE0 ID nh\u1EA5t qu\xE1n to\xE0n b\xE0i. T\u1EF1 t\xEDnh kh\u1EDBp vai/khu\u1EF7u/c\u1ED5 ch\xE2n \u0111\u1EC3 b\u1ED9 ph\u1EADn kh\xF4ng r\u1EDDi th\xE2n; d\xF9ng segment n\u1ED1i \u0111i\u1EC3m th\u1EADt. Ch\xE2n c\xF3 ch\u1ED7 \u0111\u1EE9ng, \u0111\u1ED3 c\u1EA7m theo b\xE0n tay. D\xF9ng mocCau th\u1EF1c \u0111\u1EC3 nh\xE2n v\u1EADt l\xE0m h\xE0nh \u0111\u1ED9ng \u0111\u01B0\u1EE3c n\xF3i t\u1EDBi, c\xF3 chu\u1EA9n b\u1ECB/h\xE0nh \u0111\u1ED9ng/d\u1EEBng; kh\xF4ng ch\u1EC9 xoay c\u1EA3 ng\u01B0\u1EDDi ho\u1EB7c tr\u01B0\u1EE3t h\xECnh \u0111\u1EE9ng. Gi\u1EEF c\xE1c c\xE2u li\xEAn quan trong c\xF9ng c\u1EA3nh, kh\xF4ng \u0111\u1ED5i nh\xE2n v\u1EADt m\u1ED7i c\xE2u. N\u1EBFu c\xF3 tho\u1EA1i, di\u1EC5n ph\u1EA3n \u1EE9ng nh\u01B0ng kh\xF4ng t\u1EF1 b\u1ECBa l\u1EDDi, kh\xF4ng h\u1EE9a nh\xE9p mi\u1EC7ng hay gi\u1ECDng ri\xEAng t\u1EEBng vai. App v\u1EBD ch\u1EA5t li\u1EC7u m\xE0u ph\u1EB3ng c\xF3 vi\u1EC1n ngo\xE0i, kh\xF4ng v\u1EBD khung th\u1EBB/b\u1EC7 tr\u01B0ng b\xE0y/bi\u1EC3u \u0111\u1ED3. M\xE0u t\u01B0\u01A1i v\u1EEBa ph\u1EA3i, nh\xE1m cao, kh\xF4ng kim lo\u1EA1i. Camera g\u1EA7n ch\xEDnh di\u1EC7n, \u0111\u1EE7 l\u1EDBn \u0111\u1EC3 th\u1EA5y bi\u1EC3u c\u1EA3m v\xE0 t\u01B0\u01A1ng t\xE1c; b\u1ED1i c\u1EA3nh \u0111\u01A1n gi\u1EA3n vaiTro trang-tri, nh\xE2n v\u1EADt chinh. Ch\u1ECDn n\u1EC1n/nenPhu s\xE1ng ph\xF9 h\u1EE3p c\xE2u chuy\u1EC7n, chu-tren, hienSan=false, suong=false. Kh\xF4ng t\u1EF1 t\u1EA1o text/URL ho\u1EB7c th\xEAm s\u1EF1 ki\u1EC7n ngo\xE0i l\u1EDDi."
}, {
  ma: "dat-nan",
  ten: "Ho\u1EA1t h\xECnh \u0111\u1EA5t n\u1EB7n",
  moTa: "T\u1EA1o h\xECnh tr\xF2n m\u1EC1m v\xE0 chuy\u1EC3n \u0111\u1ED9ng theo nh\u1ECBp t\u1EEBng b\u01B0\u1EDBc.",
  yeuCau: "Ch\u1EC9 m\u1ED9t gi\u1ECDng k\u1EC3 xuy\xEAn b\xE0i; nh\xE2n v\u1EADt di\u1EC5n l\u1EA1i l\u1EDDi k\u1EC3, kh\xF4ng nh\xE9p mi\u1EC7ng hay \u0111\u1ED1i tho\u1EA1i nhi\u1EC1u gi\u1ECDng. K\u1EC3 PHIM NG\u1EAEN b\u1EB1ng nh\xE2n v\u1EADt v\xE0 h\xE0nh \u0111\u1ED9ng \u0111\xFAng k\u1ECBch b\u1EA3n, kh\xF4ng \xE9p th\xE0nh gi\u1EA3i th\xEDch ki\u1EBFn th\u1EE9c. D\xF9ng sphere/roundedBox/lathe ho\u1EB7c extrude bo m\u1EC1m \u0111\u1EC3 t\u1EA1o ng\u01B0\u1EDDi, th\xFA v\u1EADt, \u0111\u1ED3 v\u1EADt s\u1ED1ng; m\u1EAFt/m\u0169i/tay/ch\xE2n r\xF5, c\u1EA5u t\u1EA1o v\xE0 m\xE0u/ID nh\u1EA5t qu\xE1n qua c\xE1c c\xE2u. Kh\xF4ng gi\u1EDBi h\u1EA1n nguy\xEAn li\u1EC7u \u1EDF kho h\xECnh ph\u1EB3ng. T\u1EF1 t\xEDnh c\xE1c \u0111i\u1EC3m kh\u1EDBp v\xE0 n\u01A1i ti\u1EBFp x\xFAc, ch\xE2n ch\u1EA1m m\u1EB7t \u0111\u1EE1, tay c\u1EA7m \u0111\u1ED3 th\u1EADt; kh\xF4ng cho b\u1ED9 ph\u1EADn bay r\u1EDDi ho\u1EB7c xuy\xEAn nhau. \u0110\u1ED9ng t\xE1c c\xF3 l\u1EA5y \u0111\xE0, l\xE0m, gi\u1EEF t\u01B0 th\u1EBF v\xE0 ph\u1EA3n \u1EE9ng theo mocCau. App v\u1EBD v\u1EADt li\u1EC7u l\xEC kh\xF4ng kim lo\u1EA1i v\xE0 l\u1EA5y m\u1EABu chuy\u1EC3n \u0111\u1ED9ng theo nh\u1ECBp12l\u1EA7n/gi\xE2y tr\xEAn video30fps \u0111\u1EC3 g\u1EE3i phim \u0111\u1EA5t n\u1EB7n; kh\xF4ng t\u1EF1 l\xE0m tr\xF2n th\u1EDDi gian th\xEAm l\u1EA7n n\u1EEFa. D\xF9ng m\xE0u \u0111\u1EA5t nung/xanh ng\u1ECDc/kem ho\u1EB7c b\u1EA3ng m\xE0u kh\xE1c h\u1EE3p truy\u1EC7n; kh\xF4ng m\u1EB7c \u0111\u1ECBnh m\u1ECDi nh\xE2n v\u1EADt m\xE0u \u0111\u1EA5t. M\u1ED7i c\u1EA3nh gi\u1EEF b\u1ED1i c\u1EA3nh v\xE0 c\xE1c nh\xE2n v\u1EADt c\u1EA7n thi\u1EBFt, kh\xF4ng ch\u1EC9 xoay v\u1EADt tr\xEAn b\u1EC7. M\u1EB7t n\u1EC1n/\u0111\u1EA1o c\u1EE5 \u0111\u01A1n gi\u1EA3n vaiTro trang-tri, nh\xE2n v\u1EADt chinh; camera \u0111\u1EE7 g\u1EA7n \u0111\u1EC3 \u0111\u1ECDc h\xE0nh \u0111\u1ED9ng, kh\xF4ng \u0111\u1ED5i g\xF3c li\xEAn t\u1EE5c. N\u1EC1n/nenPhu s\xE1ng h\xE0i h\xF2a, chu-tren, hienSan=false, suong=false. Kh\xF4ng vi\u1EBFt th\xEAm tho\u1EA1i/b\xE0i h\u1ECDc/k\u1EBFt truy\u1EC7n ho\u1EB7c nh\xE9p mi\u1EC7ng/gi\u1ECDng nhi\u1EC1u vai ch\u01B0a c\xF3; kh\xF4ng t\u1EF1 t\u1EA1o text/URL."
}, {
  ma: "khoi-vuong",
  ten: "Kh\u1ED1i vu\xF4ng phi\xEAu l\u01B0u",
  moTa: "Th\u1EBF gi\u1EDBi nh\xE2n v\u1EADt v\xE0 c\u1EA3nh v\u1EADt x\u1EBFp t\u1EEB kh\u1ED1i nh\u1ECF.",
  yeuCau: "Phim k\u1EC3 chuy\u1EC7n m\u1ED9t gi\u1ECDng k\u1EC3, kh\xF4ng nh\xE9p mi\u1EC7ng/\u0111\u1ED1i tho\u1EA1i nhi\u1EC1u gi\u1ECDng. Gi\u1EEF \u0111\xFAng s\u1EF1 ki\u1EC7n v\xE0 nh\xE2n v\u1EADt c\u1EE7a l\u1EDDi, kh\xF4ng bi\u1EBFn truy\u1EC7n th\xE0nh b\xE0i gi\u1EA3ng. App chuy\u1EC3n b\u1EC1 m\u1EB7t h\xECnh h\u1ECDc th\xE0nh c\xE1c \xF4 kh\u1ED1i c\xF3 c\u1EA1nh b\u1EADc; box gi\u1EEF nguy\xEAn kh\u1ED1i h\u1ED9p, h\xECnh tr\xF2n tr\u1EDF th\xE0nh c\u1EE5m kh\u1ED1i nh\u1ECF. Thi\u1EBFt k\u1EBF nh\xE2n v\u1EADt, nh\xE0 c\u1EEDa, c\xE2y v\xE0 \u0111\u1ECBa h\xECnh c\xF3 d\xE1ng d\u1EC5 nh\u1EADn di\u1EC7n, \xEDt chi ti\u1EBFt: m\u1EAFt l\xE0 kh\u1ED1i h\u1ED9p nh\u1ECF, tay/ch\xE2n l\u1EAFp t\u1EEB kh\u1ED1i c\xF3 kh\u1EDBp; kh\xF4ng d\xF9ng n\xE9t m\u1EA3nh ho\u1EB7c chi ti\u1EBFt nh\u1ECF h\u01A1n m\u1ED9t ph\u1EA7n s\xE1u b\u1ED9 ph\u1EADn v\xEC s\u1EBD b\u1ECB m\u1EA5t khi x\u1EBFp kh\u1ED1i. Chuy\u1EC3n \u0111\u1ED9ng m\u01B0\u1EE3t, kh\xF4ng t\u1EF1 l\u01B0\u1EE3ng t\u1EED h\xF3a th\u1EDDi gian. Gi\u1EEF ID/t\u1EF7 l\u1EC7/m\xE0u nh\xE2n v\u1EADt xuy\xEAn c\xE2u, b\u1ED9 ph\u1EADn c\xF9ng xoay quanh kh\u1EDBp th\u1EADt; ch\xE2n ch\u1EA1m \u0111\u1EA5t, tay c\u1EA7m \u0111\u1ED3 \u0111\xFAng v\u1ECB tr\xED. D\xE0n c\u1EA3nh phi\xEAu l\u01B0u/kh\xE1m ph\xE1 ho\u1EB7c t\xECnh hu\u1ED1ng theo n\u1ED9i dung, kh\xF4ng kh\xF3a v\xE0o game chi\u1EBFn \u0111\u1EA5u. M\xE0u san h\xF4/xanh l\xE1/xanh tr\u1EDDi ho\u1EB7c b\u1EA3ng m\xE0u s\xE1ng h\u1EE3p truy\u1EC7n, nh\xE1m cao v\xE0 kh\xF4ng kim lo\u1EA1i. H\xECnh c\xF3 t\u01B0\u01A1ng t\xE1c \u0111\u1EA7u\u2013gi\u1EEFa\u2013cu\u1ED1i theo mocCau; kh\xF4ng ch\u1EC9 tr\u01B0\u1EE3t/xoay m\u1ED9t h\xECnh \u0111\u1EE9ng. B\u1ED1i c\u1EA3nh v\u1EEBa \u0111\u1EE7, vaiTro trang-tri; nh\xE2n v\u1EADt l\xE0 chinh/tieu-diem \u0111\u1EA7y \u0111\u1EE7 b\u1ED9 ph\u1EADn. Camera h\u01A1i nghi\xEAng \u0111\u1EC3 th\u1EA5y kh\u1ED1i, gi\u1EEF h\u01B0\u1EDBng \u1ED5n \u0111\u1ECBnh, n\u1EC1n/nenPhu s\xE1ng, chu-tren, hienSan=false, suong=false. Kh\xF4ng ch\u1EEF/URL/t\xE0i nguy\xEAn ngo\xE0i ho\u1EB7c th\xEAm s\u1EF1 ki\u1EC7n."
}, {
  ma: "da-giac",
  ten: "Th\u1EBF gi\u1EDBi \u0111a gi\xE1c",
  moTa: "Phong c\u1EA3nh nhi\u1EC1u m\xE0u v\xE0 t\u1EA1o h\xECnh \xEDt m\u1EB7t s\u1EAFc n\xE9t.",
  yeuCau: "Phim m\u1ED9t gi\u1ECDng k\u1EC3, nh\xE2n v\u1EADt di\u1EC5n l\u1EA1i l\u1EDDi, kh\xF4ng nh\xE9p mi\u1EC7ng/\u0111\u1ED1i tho\u1EA1i nhi\u1EC1u gi\u1ECDng ho\u1EB7c bi\u1EBFn truy\u1EC7n th\xE0nh b\xE0i gi\u1EA3ng. App d\u1EF1ng sphere th\xE0nh kh\u1ED1i \u0111a di\u1EC7n, gi\u1EA3m s\u1ED1 m\u1EB7t h\xECnh tr\xF2n/cone/cylinder/tube/lathe v\xE0 v\u1EBD m\u1EB7t ph\u1EB3ng c\xF3 m\u1EA3ng s\xE1ng t\u1ED1i r\xF5. D\xF9ng kh\u1ED1i l\u1EDBn c\xF3 silhouette nh\u1EADn ra ngay, mesh tam gi\xE1c h\u1EE3p l\u1EC7 cho n\xFAi, tai, c\xE1nh ho\u1EB7c m\u1EB7t ph\u1EB3ng; kh\xF4ng t\u1EF1 th\xEAm l\u01B0\u1EDBi wireframe hay h\u1ECDa ti\u1EBFt m\u1ECBn \u0111\u1ED1i l\u1EADp phong c\xE1ch. M\xE0u xanh r\u1EEBng/ng\u1ECDc/\u0111\u1EA5t nung/n\u1EAFng v\xE0ng t\xF9y truy\u1EC7n, kh\xF4ng kim lo\u1EA1i. C\xF3 th\u1EC3 d\xE0n c\u1EA3nh thi\xEAn nhi\xEAn, h\xE0nh tr\xECnh hay th\u1EBF gi\u1EDBi t\u01B0\u1EDFng t\u01B0\u1EE3ng nh\u01B0ng kh\xF4ng t\u1EF1 th\xEAm nh\xE2n v\u1EADt/s\u1EF1 ki\u1EC7n ngo\xE0i l\u1EDDi. Gi\u1EEF ID, m\xE0u v\xE0 c\u1EA5u t\u1EA1o nh\xE2n v\u1EADt xuy\xEAn c\xE2u; tay/ch\xE2n c\xF3 kh\u1EDBp v\xE0 \u0111i\u1EC3m ti\u1EBFp x\xFAc th\u1EADt, h\xE0nh \u0111\u1ED9ng \u0111\xFAng mocCau, kh\xF4ng ch\u1EC9 xoay c\u1EA3nh nh\u01B0 m\xF4 h\xECnh tr\u01B0ng b\xE0y. C\u1EA3nh xa g\u1EA7n l\xE0 trang-tri, m\u1ECDi b\u1ED9 ph\u1EADn ch\u1EE7 th\u1EC3 c\u1EA7n th\u1EA5y l\u1EDBn l\xE0 tieu-diem. Camera nghi\xEAng nh\u1EB9 th\u1EA5y m\u1EB7t c\u1EAFt, gi\u1EEF \u1ED5n \u0111\u1ECBnh v\xE0 \u0111\u1EE7 g\u1EA7n \u0111\u1ECDc h\xE0nh \u0111\u1ED9ng. N\u1EC1n/nenPhu s\xE1ng, chu-tren, hienSan=false, suong=false. Kh\xF4ng text/URL ho\u1EB7c ngu\u1ED3n \u1EA3nh ngo\xE0i."
}, {
  ma: "do-choi-go",
  ten: "\u0110\u1ED3 ch\u01A1i g\u1ED7 k\u1EC3 chuy\u1EC7n",
  moTa: "\u0110\u1ED3 ch\u01A1i c\xF3 v\xE2n g\u1ED7 m\u1EDD v\xE0 c\xE1c b\u1ED9 ph\u1EADn l\u1EAFp gh\xE9p.",
  yeuCau: "Phim m\u1ED9t gi\u1ECDng k\u1EC3, kh\xF4ng nh\xE9p mi\u1EC7ng/\u0111\u1ED1i tho\u1EA1i nhi\u1EC1u gi\u1ECDng. Nh\xE2n v\u1EADt v\xE0 \u0111\u1EA1o c\u1EE5 c\xF3 d\xE1ng \u0111\u1ED3 ch\u01A1i g\u1ED7 l\u1EAFp gh\xE9p: \u0111\u1EA7u/th\xE2n bo nh\u1EB9, tay/ch\xE2n n\u1ED1i b\u1EB1ng ch\u1ED1t cylinder, xe c\xF3 b\xE1nh quay \u0111\xFAng khi \u0111i; \u0111\u1EEBng g\u1EAFn d\xE2y treo v\xEC \u0111\xE2y kh\xF4ng ph\u1EA3i s\xE2n kh\u1EA5u m\xFAa r\u1ED1i. App ph\u1EE7 v\xE2n g\u1ED7 t\u1EF1 d\u1EF1ng l\xEAn h\xECnh v\xE0 gi\u1EEF b\u1EC1 m\u1EB7t m\u1EDD, kh\xF4ng kim lo\u1EA1i. Ph\u1ED1i g\u1ED7 s\xE1ng t\u1EF1 nhi\xEAn v\u1EDBi s\u01A1n xanh ng\u1ECDc/\u0111\u1ECF g\u1EA1ch/v\xE0ng m\u1EADt ho\u1EB7c m\xE0u h\u1EE3p l\u1EDDi; \u0111\u1EC3 m\u1EA3ng g\u1ED7 \u0111\u1EE7 l\u1EDBn nh\xECn th\u1EA5y v\xE2n, kh\xF4ng ch\u1EC9 nhi\u1EC1u h\u1EA1t nh\u1ECF. D\xF9ng h\xECnh h\u1ECDc API2 t\u1EF1 thi\u1EBFt k\u1EBF, kh\xF4ng gi\u1EDBi h\u1EA1n kho h\xECnh ph\u1EB3ng. Gi\u1EEF nh\xE2n v\u1EADt/ID/t\u1EF7 l\u1EC7/m\xE0u xuy\xEAn b\xE0i; kh\u1EDBp vai/khu\u1EF7u/ch\xE2n c\xF9ng chuy\u1EC3n \u0111\u1ED9ng, \u0111\u1ED3 c\u1EA7m theo tay v\xE0 ti\u1EBFp x\xFAc m\u1EB7t \u0111\u1EE1 th\u1EADt. Di\u1EC5n h\xE0nh \u0111\u1ED9ng theo mocCau v\u1EDBi b\u1EAFt \u0111\u1EA7u/l\xE0m/d\u1EEBng, gi\u1EEF c\xE1c c\xE2u li\xEAn quan trong c\xF9ng b\u1ED1i c\u1EA3nh, kh\xF4ng ch\u1EC9 l\u1EAFc ho\u1EB7c xoay \u0111\u1ED3 ch\u01A1i tr\xEAn b\u1EC7. K\u1EC3 \u0111\xFAng chuy\u1EC7n gia \u0111\xECnh/ng\u1EE5 ng\xF4n/\u0111\u1EDDi th\u01B0\u1EDDng ho\u1EB7c n\u1ED9i dung \u0111\xE3 nh\u1EADp, kh\xF4ng vi\u1EBFt th\xEAm b\xE0i h\u1ECDc/k\u1EBFt truy\u1EC7n. N\u1EC1n kem s\xE1ng, \xE1nh s\xE1ng m\u1EC1m \u0111\u1EC3 th\u1EA5y v\xE2n, b\u1ED1i c\u1EA3nh trang-tri kh\xF4ng l\u1EA5n nh\xE2n v\u1EADt; chu-tren, hienSan=false, suong=false. Kh\xF4ng text/URL/t\xE0i nguy\xEAn ngo\xE0i."
}, ...CAC_MAU_THU_CONG.map((m?: any) => ({
  ma: m.kieu,
  ten: m.tenNgan,
  moTa: m.moTa,
  yeuCau: LOI_KE_THU_CONG + " " + m.yeuCau
})), ...CAC_MAU_BIEN_TAP.map((m?: any) => ({
  ma: m.kieu,
  ten: m.tenNgan,
  moTa: m.moTa,
  yeuCau: LOI_KE_BIEN_TAP + " " + m.yeuCau
}))];
const mauTrinhBayCua = (v?: any) => {
  var _a;
  return ((_a = CAC_MAU_TRINH_BAY.find((m?: any) => m.ma === v)) == null ? void 0 : _a.ma) ?? "mo-hinh";
};
export function kiemMauTrinhBay(v?: any) {
  if (v !== void 0 && !CAC_MAU_TRINH_BAY.some((m?: any) => m.ma === v)) throw new Error("M\u1EABu tr\xECnh b\xE0y kh\xF4ng h\u1EE3p l\u1EC7. Ch\u1ECDn l\u1EA1i m\u1EABu.");
  return mauTrinhBayCua(v);
}
const yeuCauMauTrinhBay = (v?: any) => {
  const m = CAC_MAU_TRINH_BAY.find((m2?: any) => m2.ma === kiemMauTrinhBay(v));
  return `M\u1EAAU TR\xCCNH B\xC0Y: ${m.ten}. ${m.yeuCau}
M\u1EABu \xE1p d\u1EE5ng nhi\u1EC1u ch\u1EE7 \u0111\u1EC1; v\u1EADt/bi\u1EC3u t\u01B0\u1EE3ng ph\u1EA3i ph\xF9 h\u1EE3p k\u1ECBch b\u1EA3n, kh\xF4ng kh\xF3a c\u1EE9ng v\xE0o t\xE0i ch\xEDnh ho\u1EB7c m\u1ED9t danh s\xE1ch \u0111\u1ED3.` + (["chieu-bong", "cat-dan", "net-sang"].includes(m.ma) ? mau_trinh_bay_huongDanNguyenLieuPhang() : ["kinh-lup", "truyen-tranh", "mua-roi", "bang-chuyen", "vong-xoay", "sach-lat"].includes(m.ma) ? mau_trinh_bay_huongDanNguyenLieuPhang("m\u1EABu n\xE0y") : "");
};
