import { CAC_MAU_THU_CONG } from "./motion/mau-thu-cong";
import { CAC_MAU_BIEN_TAP } from "./motion/mau-bien-tap";
import { MAU_BIEN_TAP_DAC_BIET } from "./motion/bien-tap-dac-biet";
import { KIEU_CAT_GIAY, MAU_CAT_GIAY } from "./motion/cat-giay-minh-hoa";
import { MAU_NGUOI_QUE, THONG_TIN_NGUOI_QUE } from "./motion/nguoi-que";
import { MAU_NGUOI_QUE_DIEN_ANH, THONG_TIN_NGUOI_QUE_DIEN_ANH } from "./motion/nguoi-que-dien-anh";
import { KIEU_NET_TAY, MAU_NET_TAY } from "./motion/minh-hoa-net-tay";
import { MAU_XE_GOTHIC } from "./motion/xe-gothic";
import { MAU_THU_VIEN_HOAT_HINH } from "./motion/thu-vien-hoat-hinh";
import { CAC_MAU_MA_NGOAI, timMauMaNgoai } from "./motion/ma-mau-ngoai";
import { CAC_PHONG_CACH_DAC_BIET, timPhongCachDacBiet } from "./motion/phong-cach-dac-biet";
import { CAC_MAU_YOUTUBE, timMauYoutube } from "./motion/mau-youtube";
/* unused harmony import specifier */
var mau_motion_isLicensedTier;
export const MAU_MOTION_DAU = "do-hoa-3d";
export const CAC_MAU_MOTION = [{
  id: MAU_MOTION_DAU,
  ten: "M\u1EABu 01: Gi\u1EA3i th\xEDch tr\u1EF1c quan",
  tenNgan: "M\u1EABu 01 \xB7 Gi\u1EA3i th\xEDch",
  phuHop: "Gi\u1EA3i th\xEDch ki\u1EBFn th\u1EE9c \u0111\u1EDDi s\u1ED1ng, khoa h\u1ECDc ph\u1ED5 th\xF4ng v\xE0 \xFD t\u01B0\u1EDFng; ph\xF9 h\u1EE3p khi b\u1EA1n mu\u1ED1n h\xECnh minh h\u1ECDa linh ho\u1EA1t.",
  moTa: "L\xE0m r\xF5 m\u1ED9t \xFD t\u01B0\u1EDFng b\u1EB1ng h\xECnh minh h\u1ECDa, di\u1EC5n bi\u1EBFn v\xE0 quan h\u1EC7 nguy\xEAn nh\xE2n \u2014 k\u1EBFt qu\u1EA3.",
  phienBan: 2,
  kieu: "giai-thich",
  diemNhan: "Minh h\u1ECDa \xFD ngh\u0129a",
  macDinh: {
    mauTrinhBayMotion: "tu-do"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "so-do-quy-trinh",
  ten: "M\u1EABu 02: S\u01A1 \u0111\u1ED3 quy tr\xECnh",
  tenNgan: "M\u1EABu 02 \xB7 Quy tr\xECnh",
  phuHop: "H\u01B0\u1EDBng d\u1EABn thao t\xE1c, c\xE1c b\u01B0\u1EDBc th\u1EF1c hi\u1EC7n, lu\u1ED3ng c\xF4ng vi\u1EC7c v\xE0 gi\u1EA3i th\xEDch quy tr\xECnh.",
  moTa: "Th\u1EC3 hi\u1EC7n c\xE1c b\u01B0\u1EDBc v\xE0 d\xF2ng ch\u1EA3y b\u1EB1ng s\u01A1 \u0111\u1ED3 c\xF3 k\u1EBFt n\u1ED1i, chuy\u1EC3n \u0111\u1ED9ng theo t\u1EEBng ph\u1EA7n c\u1EE7a l\u1EDDi \u0111\u1ECDc.",
  phienBan: 1,
  kieu: "so-do",
  diemNhan: "C\xE1c b\u01B0\u1EDBc & k\u1EBFt n\u1ED1i",
  macDinh: {
    mauTrinhBayMotion: "so-do"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "so-sanh-du-lieu",
  ten: "M\u1EABu 03: So s\xE1nh & d\u1EEF li\u1EC7u",
  tenNgan: "M\u1EABu 03 \xB7 So s\xE1nh",
  phuHop: "So s\xE1nh l\u1EF1a ch\u1ECDn, \u01B0u nh\u01B0\u1EE3c \u0111i\u1EC3m, d\u1EEF li\u1EC7u v\xE0 xu h\u01B0\u1EDBng c\xF3 trong k\u1ECBch b\u1EA3n.",
  moTa: "\u0110\u1EB7t c\xE1c l\u1EF1a ch\u1ECDn c\u1EA1nh nhau ho\u1EB7c minh h\u1ECDa xu h\u01B0\u1EDBng b\u1EB1ng h\xECnh v\xE0 bi\u1EC3u \u0111\u1ED3; gi\u1EEF \u0111\xFAng d\u1EEF ki\u1EC7n k\u1ECBch b\u1EA3n.",
  phienBan: 1,
  kieu: "du-lieu",
  diemNhan: "\u0110\u1ED1i chi\u1EBFu & xu h\u01B0\u1EDBng",
  macDinh: {
    mauTrinhBayMotion: "du-lieu"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "ho-so-ket-noi",
  ten: "M\u1EABu 04: H\u1ED3 s\u01A1 k\u1EBFt n\u1ED1i",
  tenNgan: "M\u1EABu 04 \xB7 H\u1ED3 s\u01A1",
  phuHop: "K\u1EC3 chuy\u1EC7n \u0111i\u1EC1u tra, l\u1ECBch s\u1EED, ph\xE2n t\xEDch c\xE1c d\u1EEF ki\u1EC7n v\xE0 m\u1ED1i li\xEAn h\u1EC7 gi\u1EEFa ch\xFAng.",
  moTa: "Kh\xE1m ph\xE1 t\u1EEBng d\u1EEF ki\u1EC7n tr\xEAn b\xE0n h\u1ED3 s\u01A1, gi\u1EEF d\u1EA5u c\xE1c \xFD \u0111\xE3 k\u1EC3 v\xE0 n\u1ED1i ch\xFAng theo l\u1EDDi \u0111\u1ECDc.",
  phienBan: 1,
  kieu: "ho-so",
  diemNhan: "D\u1EEF ki\u1EC7n & li\xEAn h\u1EC7",
  macDinh: {
    mauTrinhBayMotion: "ho-so"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "ban-ve-cau-truc",
  ten: "M\u1EABu 05: B\u1EA3n v\u1EBD c\u1EA5u tr\xFAc",
  tenNgan: "M\u1EABu 05 \xB7 B\u1EA3n v\u1EBD",
  phuHop: "Gi\u1EA3i th\xEDch c\u1EA5u t\u1EA1o, c\u01A1 ch\u1EBF ho\u1EA1t \u0111\u1ED9ng, c\xE1c l\u1EDBp ho\u1EB7c b\u1ED9 ph\u1EADn c\u1EE7a m\u1ED9t h\u1EC7 th\u1ED1ng.",
  moTa: "L\xE0m r\xF5 c\u1EA5u t\u1EA1o v\xE0 c\u01A1 ch\u1EBF b\u1EB1ng h\xECnh t\xE1ch l\u1EDBp, l\u1EAFp gh\xE9p v\xE0 ti\xEAu \u0111i\u1EC3m tr\xEAn b\u1EA3n v\u1EBD k\u1EF9 thu\u1EADt.",
  phienBan: 1,
  kieu: "ban-ve",
  diemNhan: "C\u1EA5u t\u1EA1o & c\u01A1 ch\u1EBF",
  macDinh: {
    mauTrinhBayMotion: "ban-ve"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "giao-dien-so",
  ten: "M\u1EABu 06: Giao di\u1EC7n s\u1ED1",
  tenNgan: "M\u1EABu 06 \xB7 Giao di\u1EC7n",
  phuHop: "Gi\u1EA3i th\xEDch c\xF4ng ngh\u1EC7, t\xECnh hu\u1ED1ng l\xE0m vi\u1EC7c, n\u1ED9i dung d\u1EA1ng t\xE0i li\u1EC7u ho\u1EB7c giao di\u1EC7n.",
  moTa: "K\u1EC3 chuy\u1EC7n b\u1EB1ng c\u1EEDa s\u1ED5 t\xE0i li\u1EC7u, h\xECnh minh h\u1ECDa v\xE0 c\xE1c c\u1EE5m ch\u1EEF \u0111\u01B0\u1EE3c \u0111\xE1nh d\u1EA5u theo l\u1EDDi.",
  phienBan: 1,
  kieu: "giao-dien",
  diemNhan: "T\xECnh hu\u1ED1ng & th\xF4ng tin",
  macDinh: {
    mauTrinhBayMotion: "giao-dien"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "sa-ban-cat-lop",
  ten: "M\u1EABu 07: Sa b\xE0n c\u1EAFt l\u1EDBp",
  tenNgan: "M\u1EABu 07 \xB7 Gi\u1EA5y c\u1EAFt l\u1EDBp",
  phuHop: "Chuy\u1EC7n thi\xEAn nhi\xEAn, \u0111\u1ECBa \u0111i\u1EC3m, \u0111\u1EDDi s\u1ED1ng v\xE0 c\xE1c t\xECnh hu\u1ED1ng c\u1EA7n kh\xF4ng gian nhi\u1EC1u l\u1EDBp.",
  moTa: "K\u1EC3 chuy\u1EC7n trong s\xE2n kh\u1EA5u gi\u1EA5y nhi\u1EC1u t\u1EA7ng, c\xF3 b\xF3ng \u0111\u1ED5 m\u1EC1m v\xE0 c\xE1c l\u1EDBp c\u1EA3nh xa g\u1EA7n.",
  phienBan: 1,
  kieu: "giay-cat",
  diemNhan: "Kh\xF4ng gian gi\u1EA5y",
  macDinh: {
    mauTrinhBayMotion: "giay-cat"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "so-tay-phac-thao",
  ten: "M\u1EABu 08: S\u1ED5 tay ph\xE1c th\u1EA3o",
  tenNgan: "M\u1EABu 08 \xB7 Ph\xE1c th\u1EA3o",
  phuHop: "Chia s\u1EBB \xFD t\u01B0\u1EDFng, m\u1EB9o h\u1ECDc t\u1EADp, ki\u1EBFn th\u1EE9c ng\u1EAFn b\u1EB1ng n\xE9t v\u1EBD g\u1EA7n g\u0169i.",
  moTa: "N\xE9t m\u1EF1c v\u1EBD d\u1EA7n h\xECnh minh h\u1ECDa tr\xEAn trang gi\u1EA5y, gi\u1EEF d\u1EA5u \xFD tr\u01B0\u1EDBc v\xE0 t\xF4 r\xF5 \u0111i\u1EC1u \u0111ang k\u1EC3.",
  phienBan: 1,
  kieu: "phac-thao",
  diemNhan: "N\xE9t v\u1EBD & \xFD t\u01B0\u1EDFng",
  macDinh: {
    mauTrinhBayMotion: "phac-thao"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "cuon-tranh-lien-hoan",
  ten: "M\u1EABu 09: Cu\u1ED9n tranh li\xEAn ho\xE0n",
  tenNgan: "M\u1EABu 09 \xB7 Cu\u1ED9n tranh",
  phuHop: "H\xE0nh tr\xECnh, chu\u1ED7i s\u1EF1 ki\u1EC7n ho\u1EB7c qu\xE1 tr\xECnh ph\xE1t tri\u1EC3n c\u1EA7n k\u1EC3 li\u1EC1n m\u1EA1ch.",
  moTa: "\u0110i theo m\u1ED9t \u0111\u01B0\u1EDDng d\u1EABn xuy\xEAn qua c\xE1c c\u1EE5m minh h\u1ECDa, chuy\u1EC3n \xFD b\u1EB1ng cu\u1ED9n c\u1EA3nh li\xEAn t\u1EE5c.",
  phienBan: 1,
  kieu: "cuon-tranh",
  diemNhan: "H\xE0nh tr\xECnh li\u1EC1n m\u1EA1ch",
  macDinh: {
    mauTrinhBayMotion: "cuon-tranh"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "ban-den-chieu-bong",
  ten: "M\u1EABu 10: B\xE0n \u0111\xE8n chi\u1EBFu b\xF3ng",
  tenNgan: "M\u1EABu 10 \xB7 Chi\u1EBFu b\xF3ng",
  phuHop: "T\xE2m l\xFD, \u1EA9n d\u1EE5, \u0111i\u1EC1u \u1EA9n sau h\xE0nh vi v\xE0 c\xE1c t\xECnh hu\u1ED1ng c\xF3 hai m\u1EB7t.",
  moTa: "D\xF9ng v\u1EADt th\u1EADt, ngu\u1ED3n s\xE1ng v\xE0 h\xECnh b\xF3ng ph\xF3ng \u0111\u1EA1i \u0111\u1EC3 k\u1EC3 t\xECnh hu\u1ED1ng v\xE0 l\xE0m r\xF5 \u0111i\u1EC1u \u1EA9n ph\xEDa sau.",
  phienBan: 1,
  kieu: "chieu-bong",
  diemNhan: "V\u1EADt & b\xF3ng k\u1EC3 chuy\u1EC7n",
  macDinh: {
    mauTrinhBayMotion: "chieu-bong"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "tap-chi-cat-dan",
  ten: "M\u1EABu 11: T\u1EA1p ch\xED c\u1EAFt d\xE1n",
  tenNgan: "M\u1EABu 11 \xB7 C\u1EAFt d\xE1n",
  phuHop: "V\u0103n h\xF3a, l\u1ED1i s\u1ED1ng, quan \u0111i\u1EC3m c\xE1 nh\xE2n v\xE0 n\u1ED9i dung c\u1EA7n nh\u1ECBp h\xECnh \u1EA3nh sinh \u0111\u1ED9ng.",
  moTa: "Gh\xE9p c\xE1c h\xECnh c\u1EAFt vi\u1EC1n gi\u1EA5y, t\xE1ch b\u1ED9 ph\u1EADn v\xE0 chuy\u1EC3n \u0111\u1ED9ng theo nh\u1ECBp tr\xEAn trang t\u1EA1p ch\xED.",
  phienBan: 1,
  kieu: "cat-dan",
  diemNhan: "M\u1EA3ng c\u1EAFt & nh\u1ECBp bi\xEAn t\u1EADp",
  macDinh: {
    mauTrinhBayMotion: "cat-dan"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "tia-sang-duong-dan",
  ten: "M\u1EABu 12: Tia s\xE1ng & \u0110\u01B0\u1EDDng d\u1EABn",
  tenNgan: "M\u1EABu 12 \xB7 N\xE9t s\xE1ng",
  phuHop: "C\xF4ng ngh\u1EC7, k\u1EBFt n\u1ED1i v\xE0 \xFD t\u01B0\u1EDFng tr\u1EEBu t\u01B0\u1EE3ng k\u1EC3 b\u1EB1ng \u0111\u01B0\u1EDDng n\xE9t tr\xEAn n\u1EC1n t\u1ED1i.",
  moTa: "\u0110\u01B0\u1EDDng s\xE1ng v\u1EBD th\xE0nh ng\u01B0\u1EDDi v\xE0 \u0111\u1ED3 v\u1EADt, r\xFAt n\xE9t r\u1ED3i h\xECnh th\xE0nh \xFD ti\u1EBFp theo tr\xEAn n\u1EC1n t\u1ED1i.",
  phienBan: 1,
  kieu: "net-sang",
  diemNhan: "H\xECnh th\xE0nh t\u1EEB \u0111\u01B0\u1EDDng n\xE9t",
  macDinh: {
    mauTrinhBayMotion: "net-sang"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "kinh-lup-soi-chi-tiet",
  ten: "M\u1EABu 13: K\xEDnh l\xFAp soi chi ti\u1EBFt",
  tenNgan: "M\u1EABu 13 \xB7 K\xEDnh l\xFAp",
  phuHop: "Ph\xE2n t\xEDch chi ti\u1EBFt, nguy\xEAn nh\xE2n d\u1EC5 b\u1ECF qua v\xE0 l\u1EA7n l\u01B0\u1EE3t kh\xE1m ph\xE1 t\u1EEBng b\u1ED9 ph\u1EADn.",
  moTa: "C\u1EA3 b\u1EE9c tranh hi\u1EC7n m\u1EDD, k\xEDnh l\xFAp l\u01B0\u1EDBt t\u1EDBi \u0111\xFAng chi ti\u1EBFt \u0111ang \u0111\u01B0\u1EE3c n\xF3i t\u1EDBi, ph\xF3ng to v\xE0 t\xF4 m\xE0u \u0111i\u1EC1u d\u1EC5 b\u1ECB b\u1ECF qua.",
  phienBan: 1,
  kieu: "kinh-lup",
  diemNhan: "Soi \u0111i\u1EC1u b\u1ECB b\u1ECF qua",
  macDinh: {
    mauTrinhBayMotion: "kinh-lup"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "dai-truyen-tranh",
  ten: "M\u1EABu 14: D\u1EA3i truy\u1EC7n tranh",
  tenNgan: "M\u1EABu 14 \xB7 Truy\u1EC7n tranh",
  phuHop: "Chuy\u1EC7n \u0111\u1EDDi th\u01B0\u1EDDng, th\xF3i quen, chu\u1ED7i h\xE0nh \u0111\u1ED9ng v\xE0 t\xECnh hu\u1ED1ng tr\u01B0\u1EDBc\u2013sau.",
  moTa: "N\xE9t m\u1EF1c, ch\u1EA5m tram v\xE0 \u0111\u01B0\u1EDDng t\u1ED1c \u0111\u1ED9; di\u1EC5n bi\u1EBFn tr\u01B0\u1EDBc \u0111\u01B0\u1EE3c gi\u1EEF l\u1EA1i th\xE0nh \xF4 truy\u1EC7n nh\u1ECF \u0111\u1EC3 th\u1EA5y r\xF5 tr\u01B0\u1EDBc v\xE0 sau.",
  phienBan: 1,
  kieu: "truyen-tranh",
  diemNhan: "Di\u1EC5n bi\u1EBFn t\u1EEBng \xF4",
  macDinh: {
    mauTrinhBayMotion: "truyen-tranh"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "san-khau-mua-roi",
  ten: "M\u1EABu 15: S\xE2n kh\u1EA5u m\xFAa r\u1ED1i",
  tenNgan: "M\u1EABu 15 \xB7 M\xFAa r\u1ED1i",
  phuHop: "Ng\u1EE5 ng\xF4n, \u1EA3nh h\u01B0\u1EDFng, s\u1EF1 chi ph\u1ED1i v\xE0 h\xE0nh vi ch\u1ECBu t\xE1c \u0111\u1ED9ng t\u1EEB b\xEAn ngo\xE0i.",
  moTa: "Nh\xE2n v\u1EADt v\xE0 \u0111\u1ED3 v\u1EADt treo d\xE2y tr\xEAn s\xE2n kh\u1EA5u m\xE0n nhung, c\u1EED \u0111\u1ED9ng theo l\u1EDDi \u0111\u1EC3 k\u1EC3 chuy\u1EC7n \u0111i\u1EC1u g\xEC \u0111ang \u0111i\u1EC1u khi\u1EC3n \u0111i\u1EC1u g\xEC.",
  phienBan: 1,
  kieu: "mua-roi",
  diemNhan: "\u0110i\u1EC1u khi\u1EC3n & chi ph\u1ED1i",
  macDinh: {
    mauTrinhBayMotion: "mua-roi"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "bang-chuyen-y-tuong",
  ten: "M\u1EABu 16: B\u0103ng chuy\u1EC1n \xFD t\u01B0\u1EDFng",
  tenNgan: "M\u1EABu 16 \xB7 B\u0103ng chuy\u1EC1n",
  phuHop: "Li\u1EC7t k\xEA \xFD, h\u01B0\u1EDBng d\u1EABn t\u1EEBng b\u01B0\u1EDBc v\xE0 m\xF4 t\u1EA3 chu\u1ED7i x\u1EED l\xFD qua c\xF9ng m\u1ED9t \u0111i\u1EC3m quan s\xE1t.",
  moTa: "T\u1EEBng \xFD \u0111\u01B0\u1EE3c \u0111\u01B0a qua m\u1ED9t tr\u1EA1m quan s\xE1t; sang \xFD m\u1EDBi, h\xECnh tr\u01B0\u1EDBc r\u1EDDi b\u0103ng v\xE0 h\xECnh ti\u1EBFp theo \u0111i v\xE0o.",
  phienBan: 1,
  kieu: "bang-chuyen",
  diemNhan: "T\u1EEBng \xFD qua m\u1ED9t tr\u1EA1m",
  macDinh: {
    mauTrinhBayMotion: "bang-chuyen"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "vong-xoay-kham-pha",
  ten: "M\u1EABu 17: V\xF2ng xoay kh\xE1m ph\xE1",
  tenNgan: "M\u1EABu 17 \xB7 V\xF2ng xoay",
  phuHop: "Gi\u1EDBi thi\u1EC7u t\u1EEBng kh\xEDa c\u1EA1nh, kh\xE1m ph\xE1 c\xE1c th\xE0nh ph\u1EA7n ho\u1EB7c l\u1EA7n l\u01B0\u1EE3t n\xF3i v\u1EC1 m\u1ED9t nh\xF3m ch\u1EE7 th\u1EC3.",
  moTa: "C\xE1c ch\u1EE7 th\u1EC3 \u0111\u1EE9ng quanh m\u1ED9t v\xF2ng xoay; \u0111i\u1EC1u \u0111ang \u0111\u01B0\u1EE3c nh\u1EAFc t\u1EDBi ti\u1EBFn ra tr\u01B0\u1EDBc, c\xE1c \xFD kh\xE1c gi\u1EEF \u1EDF ph\xEDa sau.",
  phienBan: 1,
  kieu: "vong-xoay",
  diemNhan: "L\u1EA7n l\u01B0\u1EE3t \u0111\u1ED5i g\xF3c nh\xECn",
  macDinh: {
    mauTrinhBayMotion: "vong-xoay"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "sach-lat-ke-chuyen",
  ten: "M\u1EABu 18: S\xE1ch l\u1EADt k\u1EC3 chuy\u1EC7n",
  tenNgan: "M\u1EABu 18 \xB7 S\xE1ch l\u1EADt",
  phuHop: "Truy\u1EC7n ng\u1EAFn, gi\xE1o d\u1EE5c, di\u1EC5n bi\u1EBFn tr\u01B0\u1EDBc\u2013sau v\xE0 h\xE0nh tr\xECnh c\xF3 c\xE1c ch\u1EB7ng r\xF5 r\xE0ng.",
  moTa: "H\xECnh minh h\u1ECDa s\u1ED1ng tr\xEAn trang s\xE1ch; m\u1ED7i \xFD m\u1EDBi l\u1EADt sang trang ti\u1EBFp, gi\u1EEF l\u1EA1i d\u1EA5u trang v\u1EEBa k\u1EC3.",
  phienBan: 1,
  kieu: "sach-lat",
  diemNhan: "Di\u1EC5n bi\u1EBFn qua t\u1EEBng trang",
  macDinh: {
    mauTrinhBayMotion: "sach-lat"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "hoat-hinh-nhan-vat",
  ten: "M\u1EABu 19: Ho\u1EA1t h\xECnh nh\xE2n v\u1EADt",
  tenNgan: "M\u1EABu 19 \xB7 Ho\u1EA1t h\xECnh",
  phuHop: "Truy\u1EC7n ng\u1EAFn, t\xECnh hu\u1ED1ng h\xE0i, \u0111\u1EDDi th\u01B0\u1EDDng ho\u1EB7c phi\xEAu l\u01B0u v\u1EDBi nh\xE2n v\u1EADt v\xE0 h\xE0nh \u0111\u1ED9ng theo k\u1ECBch b\u1EA3n.",
  moTa: "Nh\xE2n v\u1EADt nhi\u1EC1u m\xE0u, n\xE9t vi\u1EC1n r\xF5 v\xE0 chuy\u1EC3n \u0111\u1ED9ng t\u1EEBng b\u1ED9 ph\u1EADn \u0111\u1EC3 di\u1EC5n l\u1EA1i c\xE2u chuy\u1EC7n.",
  phienBan: 1,
  kieu: "hoat-hinh",
  diemNhan: "Nh\xE2n v\u1EADt & h\xE0nh \u0111\u1ED9ng",
  macDinh: {
    mauTrinhBayMotion: "hoat-hinh"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "hoat-hinh-dat-nan",
  ten: "M\u1EABu 20: Ho\u1EA1t h\xECnh \u0111\u1EA5t n\u1EB7n",
  tenNgan: "M\u1EABu 20 \xB7 \u0110\u1EA5t n\u1EB7n",
  phuHop: "Truy\u1EC7n ng\u1EE5 ng\xF4n, chuy\u1EC7n thi\u1EBFu nhi, th\xFA v\u1EADt ho\u1EB7c c\xE1c t\xECnh hu\u1ED1ng g\u1EA7n g\u0169i v\u1EDBi t\u1EA1o h\xECnh m\u1EC1m m\u1EA1i.",
  moTa: "Nh\xE2n v\u1EADt h\xECnh kh\u1ED1i m\u1EC1m, b\u1EC1 m\u1EB7t l\xEC v\xE0 nh\u1ECBp c\u1EED \u0111\u1ED9ng t\u1EEBng b\u01B0\u1EDBc nh\u01B0 phim \u0111\u1EA5t n\u1EB7n.",
  phienBan: 1,
  kieu: "dat-nan",
  diemNhan: "T\u1EA1o h\xECnh m\u1EC1m & nh\u1ECBp b\u01B0\u1EDBc",
  macDinh: {
    mauTrinhBayMotion: "dat-nan"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "khoi-vuong-phieu-luu",
  ten: "M\u1EABu 21: Kh\u1ED1i vu\xF4ng phi\xEAu l\u01B0u",
  tenNgan: "M\u1EABu 21 \xB7 Kh\u1ED1i vu\xF4ng",
  phuHop: "Truy\u1EC7n phi\xEAu l\u01B0u, kh\xE1m ph\xE1 v\xE0 t\xECnh hu\u1ED1ng vui trong th\u1EBF gi\u1EDBi nh\xE2n v\u1EADt, c\xE2y c\u1ED1i, nh\xE0 c\u1EEDa b\u1EB1ng kh\u1ED1i vu\xF4ng.",
  moTa: "Nh\xE2n v\u1EADt v\xE0 c\u1EA3nh v\u1EADt c\xF3 c\u1EA1nh b\u1EADc nh\u01B0 x\u1EBFp t\u1EEB c\xE1c kh\u1ED1i nh\u1ECF, chuy\u1EC3n \u0111\u1ED9ng theo l\u1EDDi k\u1EC3.",
  phienBan: 1,
  kieu: "khoi-vuong",
  diemNhan: "Th\u1EBF gi\u1EDBi x\u1EBFp kh\u1ED1i",
  macDinh: {
    mauTrinhBayMotion: "khoi-vuong"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "the-gioi-da-giac",
  ten: "M\u1EABu 22: Th\u1EBF gi\u1EDBi \u0111a gi\xE1c",
  tenNgan: "M\u1EABu 22 \xB7 \u0110a gi\xE1c",
  phuHop: "Chuy\u1EC7n thi\xEAn nhi\xEAn, h\xE0nh tr\xECnh, truy\u1EC1n thuy\u1EBFt v\xE0 th\u1EBF gi\u1EDBi t\u01B0\u1EDFng t\u01B0\u1EE3ng c\xF3 n\xFAi r\u1EEBng, th\xFA v\u1EADt ho\u1EB7c nh\xE2n v\u1EADt.",
  moTa: "T\u1EA1o h\xECnh \xEDt m\u1EB7t v\u1EDBi m\u1EA3ng s\xE1ng t\u1ED1i s\u1EAFc n\xE9t, k\u1EC3 chuy\u1EC7n trong phong c\u1EA3nh nhi\u1EC1u m\xE0u.",
  phienBan: 1,
  kieu: "da-giac",
  diemNhan: "M\u1EB7t c\u1EAFt & phong c\u1EA3nh",
  macDinh: {
    mauTrinhBayMotion: "da-giac"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: "do-choi-go-ke-chuyen",
  ten: "M\u1EABu 23: \u0110\u1ED3 ch\u01A1i g\u1ED7 k\u1EC3 chuy\u1EC7n",
  tenNgan: "M\u1EABu 23 \xB7 \u0110\u1ED3 ch\u01A1i g\u1ED7",
  phuHop: "Truy\u1EC7n thi\u1EBFu nhi, ng\u1EE5 ng\xF4n v\xE0 chuy\u1EC7n gia \u0111\xECnh v\u1EDBi nh\xE2n v\u1EADt, xe c\u1ED9 ho\u1EB7c th\xFA v\u1EADt mang d\xE1ng \u0111\u1ED3 ch\u01A1i.",
  moTa: "\u0110\u1ED3 ch\u01A1i s\u01A1n m\xE0u, v\xE2n g\u1ED7 m\u1EDD v\xE0 c\xE1c b\u1ED9 ph\u1EADn l\u1EAFp gh\xE9p di\u1EC5n l\u1EA1i c\xE2u chuy\u1EC7n b\u1EB1ng h\xE0nh \u0111\u1ED9ng.",
  phienBan: 1,
  kieu: "do-choi-go",
  diemNhan: "V\xE2n g\u1ED7 & \u0111\u1ED3 ch\u01A1i",
  macDinh: {
    mauTrinhBayMotion: "do-choi-go"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, ...[...CAC_MAU_THU_CONG, ...CAC_MAU_BIEN_TAP].map((m?: any) => ({
  ...m,
  phienBan: 1,
  diKem: true,
  macDinh: {
    mauTrinhBayMotion: m.kieu
  },
  duongMua: "/products/tungdv-motion"
})), {
  id: MAU_BIEN_TAP_DAC_BIET,
  ten: "Bi\xEAn t\u1EADp chuy\u1EC3n \u0111\u1ED9ng",
  tenNgan: "Bi\xEAn t\u1EADp chuy\u1EC3n \u0111\u1ED9ng",
  phuHop: "Gi\u1EA3i th\xEDch \xFD t\u01B0\u1EDFng, h\u1ECDc t\u1EADp, c\xF4ng ngh\u1EC7 v\xE0 ph\u01B0\u01A1ng ph\xE1p b\u1EB1ng ch\u1EEF l\u1EDBn, th\u1EBB n\u1ED9i dung v\xE0 c\xE1c m\u1ED1i li\xEAn h\u1EC7.",
  moTa: "Ch\u1EEF chuy\u1EC3n \u0111\u1ED9ng r\xF5 nh\u1ECBp, c\xE1c th\u1EBB s\u1EAFp x\u1EBFp v\xE0 k\u1EBFt n\u1ED1i tr\xEAn n\u1EC1n s\xE1ng. N\u1ED9i dung \u0111\u01B0\u1EE3c bi\xEAn t\u1EADp theo m\u1ED9t thi\u1EBFt k\u1EBF th\u1ED1ng nh\u1EA5t.",
  phienBan: 1,
  kieu: "bien-tap-dac-biet",
  diemNhan: "Ch\u1EEF l\u1EDBn \xB7 M\u1EA1ch k\u1EC3 r\xF5",
  macDinh: {
    mauTrinhBayMotion: "bien-tap-dac-biet"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: MAU_CAT_GIAY,
  ten: "Minh h\u1ECDa c\u1EAFt gi\u1EA5y",
  tenNgan: "Minh h\u1ECDa c\u1EAFt gi\u1EA5y",
  phuHop: "K\u1EC3 chuy\u1EC7n l\u1ECBch s\u1EED, khoa h\u1ECDc, \u0111\u1EDDi s\u1ED1ng v\xE0 ki\u1EBFn th\u1EE9c b\u1EB1ng nh\xE2n v\u1EADt, b\u1ED1i c\u1EA3nh v\xE0 h\xECnh \u1EA3nh minh h\u1ECDa.",
  moTa: "Nh\xE2n v\u1EADt v\xE0 \u0111\u1ED3 v\u1EADt b\u1EB1ng gi\u1EA5y m\xE0u, m\xE9p x\xE9 v\xE0 chuy\u1EC3n \u0111\u1ED9ng theo l\u1EDDi k\u1EC3. AI thi\u1EBFt k\u1EBF h\xECnh theo k\u1ECBch b\u1EA3n; ph\u1EE5 \u0111\u1EC1 g\u1ECDn b\xEAn d\u01B0\u1EDBi.",
  phienBan: 1,
  kieu: KIEU_CAT_GIAY,
  diemNhan: "H\xECnh \u1EA3nh k\u1EC3 chuy\u1EC7n",
  macDinh: {
    mauTrinhBayMotion: KIEU_CAT_GIAY
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: MAU_NGUOI_QUE,
  ...THONG_TIN_NGUOI_QUE,
  tenNgan: "Ng\u01B0\u1EDDi que",
  phienBan: 1,
  kieu: MAU_NGUOI_QUE,
  diemNhan: "N\xE9t \u0111en \xB7 K\u1EC3 chuy\u1EC7n",
  macDinh: {
    mauTrinhBayMotion: MAU_NGUOI_QUE
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: MAU_NGUOI_QUE_DIEN_ANH,
  ...THONG_TIN_NGUOI_QUE_DIEN_ANH,
  tenNgan: "Ng\u01B0\u1EDDi que \u0111i\u1EC7n \u1EA3nh",
  phienBan: 1,
  kieu: MAU_NGUOI_QUE_DIEN_ANH,
  diemNhan: "Nh\xE2n v\u1EADt \xB7 \xC1nh s\xE1ng \xB7 C\xE2u chuy\u1EC7n",
  macDinh: {
    mauTrinhBayMotion: MAU_NGUOI_QUE_DIEN_ANH
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: MAU_NET_TAY,
  ten: "Minh h\u1ECDa n\xE9t tay",
  tenNgan: "Minh h\u1ECDa n\xE9t tay",
  phuHop: "Gi\u1EA3i th\xEDch c\xF4ng ngh\u1EC7, h\u1ECDc t\u1EADp, c\xF4ng vi\u1EC7c v\xE0 chuy\u1EC7n \u0111\u1EDDi th\u01B0\u1EDDng b\u1EB1ng nh\xE2n v\u1EADt, \u0111\u1ED3 v\u1EADt v\xE0 di\u1EC5n bi\u1EBFn tr\u1EF1c quan.",
  moTa: "N\xE9t m\u1EF1c v\u1EBD tay, m\xE0u t\xF4 nh\u1EB9 tr\xEAn gi\u1EA5y kem. Nh\xE2n v\u1EADt v\xE0 \u0111\u1ED3 v\u1EADt c\xF9ng k\u1EC3 chuy\u1EC7n theo k\u1ECBch b\u1EA3n, v\u1EDBi ph\u1EE5 \u0111\u1EC1 g\u1ECDn b\xEAn d\u01B0\u1EDBi.",
  phienBan: 1,
  kieu: KIEU_NET_TAY,
  diemNhan: "N\xE9t m\u1EF1c \xB7 C\xE2u chuy\u1EC7n",
  macDinh: {
    mauTrinhBayMotion: KIEU_NET_TAY
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: MAU_XE_GOTHIC,
  ten: "B\u1EA3n v\u1EBD k\u1EF9 thu\u1EADt 3D",
  tenNgan: "B\u1EA3n v\u1EBD k\u1EF9 thu\u1EADt 3D",
  phuHop: "Gi\u1EA3i th\xEDch s\u1EA3n ph\u1EA9m, m\xE1y m\xF3c, \u0111\u1ED3 v\u1EADt, ki\u1EBFn tr\xFAc v\xE0 k\u1EBFt c\u1EA5u b\u1EB1ng m\xF4 h\xECnh 3D c\xF3 chi ti\u1EBFt.",
  moTa: "AI t\u1EF1 thi\u1EBFt k\u1EBF \u0111\u1ED3 v\u1EADt v\xE0 di\u1EC5n bi\u1EBFn theo k\u1ECBch b\u1EA3n. V\u1EADt li\u1EC7u r\xF5, \xE1nh s\xE1ng m\u1EC1m v\xE0 n\u1EC1n b\u1EA3n v\u1EBD gi\u1EEF ng\xF4n ng\u1EEF chung.",
  phienBan: 1,
  kieu: MAU_XE_GOTHIC,
  diemNhan: "B\u1EA3n th\u1EED \xB7 M\xF4 h\xECnh 3D",
  macDinh: {
    mauTrinhBayMotion: MAU_XE_GOTHIC
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, {
  id: MAU_THU_VIEN_HOAT_HINH,
  ten: "Ho\u1EA1t h\xECnh th\u01B0 vi\u1EC7n mi\u1EC5n ph\xED",
  tenNgan: "Ho\u1EA1t h\xECnh th\u01B0 vi\u1EC7n",
  phuHop: "K\u1EC3 chuy\u1EC7n b\u1EB1ng nh\xE2n v\u1EADt ng\u01B0\u1EDDi, th\xFA v\xE0 \u0111\u1ED9ng t\xE1c \u0111\xE3 thi\u1EBFt k\u1EBF s\u1EB5n; d\xF9ng AI tr\xECnh duy\u1EC7t \u0111\u1EC3 ch\u1ECDn v\xE0 d\xE0n c\u1EA3nh.",
  moTa: "Nh\xE2n v\u1EADt c\xF3 b\u1ED9 x\u01B0\u01A1ng v\xE0 chuy\u1EC3n \u0111\u1ED9ng g\u1ED1c, b\u1ED1i c\u1EA3nh s\xE1ng, gi\u1EEF c\xF9ng vai xuy\xEAn c\u1EA3nh. T\u1EA3i nguy\xEAn li\u1EC7u c\u1EA7n d\xF9ng m\u1ED9t l\u1EA7n r\u1ED3i l\u01B0u tr\xEAn m\xE1y.",
  phienBan: 1,
  kieu: MAU_THU_VIEN_HOAT_HINH,
  diemNhan: "Nh\xE2n v\u1EADt & chuy\u1EC3n \u0111\u1ED9ng s\u1EB5n",
  macDinh: {
    mauTrinhBayMotion: "tu-do"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}, ...CAC_MAU_MA_NGOAI.map((m?: any) => ({
  id: m.id,
  kieu: m.id,
  ten: m.ten,
  tenNgan: m.ten,
  phuHop: m.moTa,
  moTa: m.moTa,
  phienBan: 1,
  diemNhan: "API m\xE3 m\u1EABu \xB7 React Video Editor",
  macDinh: {
    mauTrinhBayMotion: "tu-do"
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
})), ...CAC_PHONG_CACH_DAC_BIET.map((m?: any) => ({
  id: m.id,
  ten: m.ten,
  tenNgan: m.ten,
  phuHop: m.phuHop,
  moTa: m.moTa,
  phienBan: 1,
  kieu: m.id,
  diemNhan: m.nhan,
  macDinh: {
    mauTrinhBayMotion: m.id
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
})), ...CAC_MAU_YOUTUBE.map((m?: any) => ({
  id: m.id,
  ten: m.ten,
  tenNgan: m.ten,
  phuHop: m.phuHop,
  moTa: m.moTa,
  phienBan: 1,
  kieu: m.id,
  diemNhan: m.nhan,
  macDinh: {
    mauTrinhBayMotion: m.id
  },
  diKem: true,
  duongMua: "/products/tungdv-motion"
}))];
export const nhomMauMotion = (id?: any) => timMauMaNgoai(id) || timMauYoutube(id) || timPhongCachDacBiet(id) || [MAU_BIEN_TAP_DAC_BIET, MAU_CAT_GIAY, MAU_NET_TAY, MAU_NGUOI_QUE, MAU_NGUOI_QUE_DIEN_ANH, MAU_XE_GOTHIC].includes(id) ? "dac-biet" : "co-ban";
export function timMauMotion(id?: any) {
  return CAC_MAU_MOTION.find((m?: any) => m.id === id);
}
function hanHopLe(han?: any) {
  return han === null || typeof han === "string" && Number.isFinite(Date.parse(han)) && Date.parse(han) > Date.now();
}
function docQuyenMau(ent?: any) {
  var _a;
  const han = ent.expiresAt ?? null;
  return mau_motion_isLicensedTier((_a = ent.tier) == null ? void 0 : _a.toUpperCase()) && hanHopLe(han) ? CAC_MAU_MOTION.filter((m?: any) => m.diKem).map((m?: any) => ({
    templateId: m.id,
    expiresAt: han
  })) : [];
}
function soHuuMau(auth?: any, id?: any) {
  return auth.loggedIn && auth.licensed === true && !!timMauMotion(id) && hanHopLe(auth.expiresAt ?? null);
}
