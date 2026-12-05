import { CAC_PHONG_CACH_DAC_BIET_DOT_HAI } from "./phong-cach-dac-biet-dot-hai";
const PHONG_CACH_DAC_BIET_API = 1;
export const CAC_PHONG_CACH_DAC_BIET = [{
  id: "sa-ban-thu-nho",
  ten: "Sa b\xE0n thu nh\u1ECF",
  nhan: "Kh\xF4ng gian \xB7 Ti\u1EC3u c\u1EA3nh",
  nen: "#e8ede6",
  muc: "#233b38",
  nhanMau: "#bb5b39",
  kieu: "sa-ban",
  phuHop: "\u0110\u1EDDi s\u1ED1ng, m\xF4i tr\u01B0\u1EDDng, ki\u1EBFn tr\xFAc v\xE0 quy tr\xECnh c\xF3 nhi\u1EC1u v\u1EADt c\xF9ng t\u01B0\u01A1ng t\xE1c trong m\u1ED9t kh\xF4ng gian.",
  moTa: "Ti\u1EC3u c\u1EA3nh c\xF3 chi\u1EC1u s\xE2u, \xE1nh s\xE1ng m\u1EC1m v\xE0 g\xF3c nh\xECn t\u1EEB tr\xEAn. Nh\xE2n v\u1EADt, \u0111\u1ED3 v\u1EADt v\xE0 h\xE0nh \u0111\u1ED9ng thay theo n\u1ED9i dung.",
  yeuCau: "D\u1EF1ng m\u1ED9t ti\u1EC3u c\u1EA3nh 3D ho\xE0n ch\u1EC9nh, camera ba ph\u1EA7n t\u01B0 t\u1EEB tr\xEAn nh\xECn xu\u1ED1ng [8,8,12]. C\xF3 ti\u1EC1n c\u1EA3nh, ch\u1EE7 th\u1EC3, h\u1EADu c\u1EA3nh v\u1EDBi m\u1EB7t ti\u1EBFp x\xFAc h\u1EE3p l\xFD; c\xE1c b\u1ED9 ph\u1EADn c\xF3 m\xE0u t\u1EF1 nhi\xEAn, bo nh\u1EB9 v\xE0 chi ti\u1EBFt nh\u1EADn di\u1EC7n. B\u1ED1i c\u1EA3nh ph\u1EE5 v\u1EEBa \u0111\u1EE7, kh\xF4ng t\u1EF1 th\xEAm \u0111\u1EA3o bay ho\u1EB7c m\u1ED9t c\u0103n nh\xE0 c\u1ED1 \u0111\u1ECBnh. App gi\u1EEF b\u1EC7 sa b\xE0n v\xE0 hi\u1EC7u \u1EE9ng v\xF9ng n\xE9t, kh\xF4ng d\u1EF1ng th\xEAm b\u1EC7. H\xE0nh \u0111\u1ED9ng di\u1EC5n ra gi\u1EEFa c\xE1c v\u1EADt trong kh\xF4ng gian, kh\xF4ng ch\u1EC9 quay to\xE0n c\u1EA3nh.",
  nguon: "https://github.com/ybouane/tiltshift-in-html",
  tenNguon: "TiltShift \u2014 miniature dioramas",
  doiChieu: "Kh\xE1c Sa b\xE0n c\u1EAFt l\u1EDBp: ti\u1EC3u c\u1EA3nh to\xE0n kh\u1ED1i, ti\u1EBFp x\xFAc/b\xF3ng/\u0111\u1ED9 s\xE2u v\xE0 v\xF9ng n\xE9t; kh\xF4ng m\u1EB7c \u0111\u1ECBnh m\u1EDF m\u1EB7t c\u1EAFt."
}, {
  id: "kinh-quang-sac",
  ten: "Th\u1EBF gi\u1EDBi k\xEDnh quang s\u1EAFc",
  nhan: "Trong su\u1ED1t \xB7 Kh\xFAc x\u1EA1",
  nen: "#e9edf7",
  muc: "#2c3658",
  nhanMau: "#6954a0",
  kieu: "kinh",
  phuHop: "Thi\xEAn nhi\xEAn, \u0111\u1ED3 v\u1EADt, \xFD t\u01B0\u1EDFng v\xE0 n\u1ED9i dung mu\u1ED1n th\u1EC3 hi\u1EC7n b\u1EB1ng kh\u1ED1i k\xEDnh trong c\xF3 m\xE0u.",
  moTa: "Kh\u1ED1i k\xEDnh c\xF3 m\xE0u, ph\u1EA3n chi\u1EBFu v\xE0 kh\xFAc x\u1EA1 \xE1nh s\xE1ng. C\xE1c b\u1ED9 ph\u1EADn b\xEAn trong v\u1EABn tham gia c\xE2u chuy\u1EC7n.",
  yeuCau: "Thi\u1EBFt k\u1EBF ch\u1EE7 th\u1EC3 nh\u01B0 t\xE1c ph\u1EA9m k\xEDnh trong: kh\u1ED1i tr\xF2n ho\u1EB7c \u0111\u01B0\u1EDDng cong bo, c\xE1c m\u1EA3ng m\xE0u lam/ng\u1ECDc/h\u1ED5 ph\xE1ch c\xF3 ch\u1EE7 \xFD. H\xECnh h\u1EEFu c\u01A1 \u01B0u ti\xEAn sphere k\xE9o d\xE3n th\xE0nh phi\u1EBFn cong, lathe k\xEDn ho\u1EB7c extrude \u0111\u01B0\u1EDDng bao tr\xF2n \u0111\u1EE7 d\xE0y. N\u1EBFu t\u1EF1 t\u1EA1o mesh cong th\xEC \xEDt nh\u1EA5t12l\xE1t d\u1ECDc v\xE08l\xE1t ngang, kh\xE9p k\xEDn b\u1EC1 m\u1EB7t, kh\xF4ng d\xF9ng v\xE0i tam gi\xE1c l\u1EDBn th\xE0nh c\xE1nh nh\u1ECDn ki\u1EC3u low-poly. L\xE1/c\xE1nh/v\xE2y c\xF3 phi\u1EBFn r\xF5, kh\xF4ng ch\u1EC9 v\u1EBD cu\u1ED1ng b\u1EB1ng tube. C\xE1c b\u1ED9 ph\u1EADn c\xF9ng m\u1ED9t v\u1EADt ch\u1EA1m nhau: d\xF9ng \u0111o\u1EA1n c\u1ED5/kh\u1EDBp n\u1ED1i n\u1EBFu th\xE2n v\xE0 ph\u1EA7n chuy\u1EC3n \u0111\u1ED9ng c\xF3 khe h\u1EDF. Khi l\u1EDDi n\xF3i m\u1EDF \u0111\u1EC3 l\u1ED9 ph\u1EA7n trong, bi\xEAn \u0111\u1ED9 v\xE0 g\xF3c nh\xECn ph\u1EA3i th\u1EF1c s\u1EF1 cho th\u1EA5y ph\u1EA7n \u0111\xF3 \u1EDF cu\u1ED1i \u0111\u1ED9ng t\xE1c; kh\xF4ng gi\u1EEF m\u1ED9t n\u1EE5 g\u1EA7n \u0111\xF3ng su\u1ED1t phim. Gi\u1EEF m\u1EAFt, kh\u1EDBp v\xE0 chi ti\u1EBFt quan tr\u1ECDng b\u1EB1ng m\xE0u t\u1ED1i/\u0111\u1EADm \u0111\u1EC3 kh\xF4ng m\u1EA5t nh\u1EADn di\u1EC7n. Tr\xE1nh qu\xE1 nhi\u1EC1u m\u1EB7t tr\xF9ng nhau ho\u1EB7c h\u1ED9p \u0111\u1EB7c che k\xEDn v\u1EADt nh\u1ECF. Gi\u1EEF \u0111\xFAng ng\u01B0\u1EDDi/v\u1EADt c\u1EE7a l\u1EDDi, kh\xF4ng bi\u1EBFn m\u1ECDi v\u1EADt th\xE0nh chai/l\u1ECD. App x\u1EED l\xFD truy\u1EC1n s\xE1ng, ph\u1EA3n chi\u1EBFu v\xE0 s\xE2n kh\u1EA5u k\xEDnh; kh\xF4ng t\u1EF1 v\u1EBD ngu\u1ED3n s\xE1ng gi\u1EA3. Chuy\u1EC3n \u0111\u1ED9ng b\u1ED9 ph\u1EADn/ti\u1EBFp x\xFAc theo l\u1EDDi.",
  nguon: "https://threejs.org/examples/webgl_materials_physical_transmission.html",
  tenNguon: "Three.js \u2014 physical transmission",
  doiChieu: "Kh\xE1c K\xEDnh m\xE0u gh\xE9p: k\xEDnh 3D truy\u1EC1n s\xE1ng th\u1EADt, kh\xF4ng ph\u1EA3i m\u1EA3ng \u0111a gi\xE1c c\xF3 \u0111\u01B0\u1EDDng gh\xE9p."
}, {
  id: "hologram-kham-pha",
  ten: "Hologram kh\xE1m ph\xE1",
  nhan: "Kh\u1ED1i s\xE1ng \xB7 Qu\xE9t l\u1EDBp",
  nen: "#081b28",
  muc: "#d4f4f5",
  nhanMau: "#59e0d0",
  kieu: "hologram",
  phuHop: "C\xF4ng ngh\u1EC7, c\u1EA5u t\u1EA1o, khoa h\u1ECDc v\xE0 quan h\u1EC7 gi\u1EEFa c\xE1c b\u1ED9 ph\u1EADn. \u01AFu ti\xEAn h\xECnh d\xE1ng, kh\xF4ng d\xF9ng khi \xFD ch\xEDnh ph\u1EE5 thu\u1ED9c m\xE0u th\u1EADt.",
  moTa: "M\xF4 h\xECnh \xE1nh s\xE1ng ba chi\u1EC1u v\u1EDBi \u0111\u01B0\u1EDDng qu\xE9t v\xE0 vi\u1EC1n ph\xE1t s\xE1ng, gi\u1EEF h\xECnh v\xE0 h\xE0nh \u0111\u1ED9ng \u0111\xFAng k\u1ECBch b\u1EA3n.",
  yeuCau: "Thi\u1EBFt k\u1EBF ch\u1EE7 th\u1EC3 3D ho\xE0n ch\u1EC9nh c\xF3 silhouette r\xF5, c\xE1c b\u1ED9 ph\u1EADn l\xE0 v\u1EADt \u0111\u1ED9c l\u1EADp trong d\u1EEF li\u1EC7u nh\u01B0ng n\u1ED1i \u0111\xFAng nhau trong h\xECnh. V\u1EADt li\u1EC7u trong v\xE0 \u0111\u01B0\u1EDDng qu\xE9t \u0111\xE3 gi\xFAp th\u1EA5y c\u1EA5u tr\xFAc, kh\xF4ng t\u1EF1 t\xE1ch r\u1EDDi ho\u1EB7c \u0111\u1EC3 h\u1EDF kh\u1EDBp n\u1EBFu l\u1EDDi kh\xF4ng n\xF3i. \u0110\u1ED3 v\u1EADt h\u1EEFu c\u01A1 gi\u1EEF \u0111\u01B0\u1EDDng bao cong, kh\xF4ng t\u1EF1 chuy\u1EC3n th\xE0nh c\xE1c m\u1EB7t tam gi\xE1c ho\u1EB7c t\u1EA5m h\u1ED9p s\u1EAFc c\u1EA1nh. B\u1ED9 v\u1EBD gi\u1EEF v\u1EADt li\u1EC7u hologram, n\xE9t qu\xE9t v\xE0 b\xE0n chi\u1EBFu; kh\xF4ng t\u1EF1 v\u1EBD v\xF2ng trang tr\xED ho\u1EB7c HUD/s\u1ED1 \u0111o. \u0110\u1EEBng t\u1EF1 th\xEAm linh ki\u1EC7n khi l\u1EDDi kh\xF4ng c\xF3; \u0111\xE2y l\xE0 c\xE1ch minh h\u1ECDa, kh\xF4ng g\u1ECDi l\xE0 d\u1EEF li\u1EC7u qu\xE9t th\u1EADt. H\xE0nh \u0111\u1ED9ng b\u1ED9 ph\u1EADn ph\u1EA3i gi\u1EA3i th\xEDch l\u1EDDi, kh\xF4ng d\xF9ng nhi\u1EC5u/glitch thay chuy\u1EC3n \u0111\u1ED9ng.",
  nguon: "https://threejs-journey.com/lessons/hologram-shader",
  tenNguon: "Three.js Journey \u2014 Hologram Shader (preview)",
  doiChieu: "Kh\xE1c Tia s\xE1ng & \u0110\u01B0\u1EDDng d\u1EABn: b\u1EC1 m\u1EB7t kh\u1ED1i 3D, Fresnel v\xE0 l\xE1t qu\xE9t, kh\xF4ng h\xECnh ph\u1EB3ng d\u1EF1ng t\u1EEB n\xE9t."
}, {
  id: "hat-tao-hinh",
  ten: "H\u1EA1t t\u1EA1o h\xECnh",
  nhan: "B\u1EC1 m\u1EB7t h\u1EA1t \xB7 Kh\xF4ng gian",
  nen: "#101b31",
  muc: "#f2f2ed",
  nhanMau: "#efa862",
  kieu: "hat",
  phuHop: "Khoa h\u1ECDc, thi\xEAn nhi\xEAn, chuy\u1EC3n \u0111\u1ED5i v\xE0 gi\u1EA3i th\xEDch ch\u1EE7 th\u1EC3 b\u1EB1ng c\xE1c \u0111\xE1m h\u1EA1t c\xF3 h\xECnh d\u1EA1ng r\xF5.",
  moTa: "H\xE0ng ngh\xECn h\u1EA1t b\xE1m tr\xEAn b\u1EC1 m\u1EB7t t\u1EA1o th\xE0nh nh\xE2n v\u1EADt v\xE0 \u0111\u1ED3 v\u1EADt, c\xF9ng chuy\u1EC3n \u0111\u1ED9ng theo l\u1EDDi k\u1EC3.",
  yeuCau: "Thi\u1EBFt k\u1EBF h\xECnh nguy\xEAn kh\u1ED1i c\xF3 d\xE1ng r\xF5 v\xE0 c\xE1c b\u1ED9 ph\u1EADn l\u1EDBn, tr\xE1nh n\xE9t m\u1EA3nh/chi ti\u1EBFt li ti v\xEC b\u1ED9 v\u1EBD l\u1EA5y m\u1EABu b\u1EC1 m\u1EB7t th\xE0nh h\u1EA1t. V\u1EADt c\xF3 c\u1EA5u tr\xFAc v\xE0 t\u01B0\u01A1ng t\xE1c, kh\xF4ng ch\u1EC9 \u0111\xE1m m\xE2y ng\u1EABu nhi\xEAn. Gi\u1EEF c\xF9ng m\xE0u/ID/b\u1ED9 ph\u1EADn qua c\xE2u; chuy\u1EC3n b\u1ED9 ph\u1EADn th\u1EADt theo l\u1EDDi, kh\xF4ng t\u1EF1 l\xE0m tan bi\u1EBFn n\u1EBFu k\u1ECBch b\u1EA3n kh\xF4ng n\xF3i. App r\u1EA3i h\u1EA1t x\xE1c \u0111\u1ECBnh theo h\xECnh h\u1ECDc, kh\xF4ng t\u1EA3i point-cloud v\xE0 kh\xF4ng g\u1ECDi \u0111\xE2y l\xE0 m\xF4 ph\u1ECFng ph\xE2n t\u1EED ho\u1EB7c d\u1EEF li\u1EC7u \u0111o th\u1EADt.",
  nguon: "https://tympanus.net/codrops/2025/12/10/simulating-life-in-the-browser-creating-a-living-particle-system-for-the-untillabs-website/",
  tenNguon: "Codrops \u2014 UntilLabs living particle system",
  doiChieu: "Kh\xE1c Kh\u1ED1i vu\xF4ng: h\u1EA1t r\u1EDDi tr\xEAn b\u1EC1 m\u1EB7t, chi\u1EC1u s\xE2u v\xE0 k\xEDch th\u01B0\u1EDBc \u0111i\u1EC3m; kh\xF4ng voxel ho\u1EB7c h\u1ED9p \u0111\u1EB7c."
}, {
  id: "tranh-mau-nuoc",
  ten: "Tranh m\xE0u n\u01B0\u1EDBc",
  nhan: "M\xE0u loang \xB7 Gi\u1EA5y m\u1ECBn",
  nen: "#f3eddf",
  muc: "#394746",
  nhanMau: "#a55340",
  kieu: "mau-nuoc",
  phuHop: "Chuy\u1EC7n \u0111\u1EDDi s\u1ED1ng, k\xFD \u1EE9c, thi\xEAn nhi\xEAn v\xE0 gi\u1EA3i th\xEDch nh\u1EB9 nh\xE0ng b\u1EB1ng tranh minh h\u1ECDa c\xF3 m\xE0u loang.",
  moTa: "M\u1EA3ng m\xE0u loang tr\xEAn gi\u1EA5y, \u0111\u1EADm nh\u1EB9 \u1EDF m\xE9p v\xE0 chuy\u1EC3n s\u1EAFc m\u1EC1m. Nh\xE2n v\u1EADt, c\u1EA3nh v\u1EADt di\u1EC5n theo c\xE2u chuy\u1EC7n.",
  yeuCau: "T\u1EA1o tranh minh h\u1ECDa c\xF3 kh\u1ED1i m\u1EC1m, b\u1EA3ng m\xE0u h\u1EA1n ch\u1EBF v\u1EDBi m\u1EA3ng l\u1EDBn, tr\xE1nh c\u01A1 kh\xED b\xF3ng v\xE0 c\xE1c chi ti\u1EBFt v\u1EE5n. Gi\u1EEF m\xE0u nh\u1EADn di\u1EC7n m\u1EAFt/t\xF3c/\u0111\u1ED3 v\u1EADt. Camera g\u1EA7n ch\xEDnh di\u1EC7n [0,3,12], d\xE0n 2\u20133 l\u1EDBp s\xE2u v\u1EEBa ph\u1EA3i; kh\xF4ng t\u1EF1 v\u1EBD gi\u1EA5y, v\u1EC7t c\u1ECD ho\u1EB7c n\xE9t ch\u1EEF. B\u1ED9 v\u1EBD t\u1EA1o m\xE0u loang v\xE0 h\u1EA1t gi\u1EA5y theo b\u1EC1 m\u1EB7t, kh\xF4ng \u0111\u1ED5i h\xECnh ng\u1EABu nhi\xEAn gi\u1EEFa c\xE1c khung. H\xE0nh \u0111\u1ED9ng c\xF3 \u0111\u1EA7u/l\xE0m/d\u1EEBng r\xF5 theo l\u1EDDi, kh\xF4ng ch\u1EC9 rung m\u1ED9t tranh t\u0129nh.",
  nguon: "https://tympanus.net/codrops/2026/04/24/susurrus-crafting-a-cozy-watercolor-world-with-three-js-and-shaders/",
  tenNguon: "Codrops \u2014 Susurrus watercolor world",
  doiChieu: "Kh\xE1c N\xE9t tay/S\xE1p m\xE0u: m\u1EA3ng wash theo \u0111\u1ED9 s\xE1ng, m\xE9p t\xEDch m\xE0u v\xE0 gi\u1EA5y; kh\xF4ng vi\u1EC1n m\u1EF1c ho\u1EB7c v\u1EC7t s\xE1p."
}, {
  id: "in-luoi-sac-mau",
  ten: "B\u1EA3n in l\u01B0\u1EDBi s\u1EAFc m\xE0u",
  nhan: "Ch\u1EA5m m\u1EF1c \xB7 \xC1p ph\xEDch",
  nen: "#f6ead4",
  muc: "#343d49",
  nhanMau: "#ba4938",
  kieu: "in-luoi",
  phuHop: "Gi\u1EA3i th\xEDch ki\u1EBFn th\u1EE9c, c\xE2u chuy\u1EC7n x\xE3 h\u1ED9i, \u0111\u1ED3 v\u1EADt v\xE0 thi\xEAn nhi\xEAn theo b\u1ED1 c\u1EE5c \xE1p ph\xEDch in m\xE0u.",
  moTa: "H\xECnh kh\u1ED1i \u0111\u01B0\u1EE3c chuy\u1EC3n th\xE0nh m\u1EA3ng m\u1EF1c v\xE0 ch\u1EA5m in c\xF3 m\u1EADt \u0111\u1ED9 theo \xE1nh s\xE1ng, tr\xEAn b\u1ED1 c\u1EE5c \xE1p ph\xEDch.",
  yeuCau: "T\u1EA1o minh h\u1ECDa v\u1EDBi silhouette l\u1EDBn r\xF5, \xEDt m\u1EA3ng m\xE0u ch\u1EE7 l\u1EF1c xanh lam/\u0111\u1ECF g\u1EA1ch/v\xE0ng ho\u1EB7c m\xE0u h\u1EE3p l\u1EDDi. C\xE1c chi ti\u1EBFt m\u1EAFt/kh\u1EDBp \u0111\u1EE7 to \u0111\u1EC3 ch\u1EA5m tram kh\xF4ng nu\u1ED1t m\u1EA5t. Camera g\u1EA7n ch\xEDnh di\u1EC7n, h\xECnh l\xE0 ch\xEDnh. B\u1ED9 v\u1EBD t\u1EA1o ch\u1EA5m in v\xE0 t\xE1ch s\u1EAFc theo \xE1nh s\xE1ng, kh\xF4ng t\u1EF1 v\u1EBD \xF4 truy\u1EC7n, bong b\xF3ng tho\u1EA1i, ch\u1EEF ho\u1EB7c h\u1EA1t ch\u1EA5m. Chuy\u1EC3n \u0111\u1ED9ng k\u1EC3 chuy\u1EC7n theo l\u1EDDi, kh\xF4ng bi\u1EBFn m\u1ECDi b\xE0i th\xE0nh qu\u1EA3ng c\xE1o ho\u1EB7c t\u1EF1 th\xEAm kh\u1EA9u hi\u1EC7u.",
  nguon: "https://blog.maximeheckel.com/posts/shades-of-halftone/",
  tenNguon: "Maxime Heckel \u2014 Shades of Halftone",
  doiChieu: "Kh\xE1c D\u1EA3i truy\u1EC7n tranh: \xE1p ph\xEDch m\u1ED9t c\u1EA3nh s\u1ED1ng v\xE0 ch\u1EA5m s\xE1ng/t\u1ED1i tr\xEAn b\u1EC1 m\u1EB7t; kh\xF4ng \xF4 truy\u1EC7n l\u01B0u khung c\u0169."
}, {
  id: "diem-anh-retro",
  ten: "\u0110i\u1EC3m \u1EA3nh ho\xE0i c\u1ED5",
  nhan: "Pixel 2D \xB7 B\u1EA3ng m\xE0u",
  nen: "#172a40",
  muc: "#eff3d5",
  nhanMau: "#efb458",
  kieu: "diem-anh",
  phuHop: "Chuy\u1EC7n vui, kh\xE1m ph\xE1, c\xF4ng ngh\u1EC7 v\xE0 gi\u1EA3i th\xEDch b\u1EB1ng h\xECnh \u0111i\u1EC3m \u1EA3nh v\u1EDBi chi ti\u1EBFt l\u1EDBn d\u1EC5 \u0111\u1ECDc.",
  moTa: "C\u1EA3nh th\xE0nh h\xECnh \u0111i\u1EC3m \u1EA3nh c\xF3 b\u1EA3ng m\xE0u gi\u1EDBi h\u1EA1n, b\xF3ng chia b\u1EADc v\xE0 chuy\u1EC3n \u0111\u1ED9ng gi\u1EEF nguy\xEAn h\xE0nh \u0111\u1ED9ng.",
  yeuCau: "T\u1EA1o d\xE1ng nh\xE2n v\u1EADt/\u0111\u1ED3 v\u1EADt nh\u1EADn ra khi thu nh\u1ECF: b\u1ED9 ph\u1EADn l\u1EDBn, m\u1EAFt r\xF5, tr\xE1nh n\xE9t m\u1EA3nh h\u01A1n .12 \u0111\u01A1n v\u1ECB. Camera g\u1EA7n ch\xEDnh di\u1EC7n ho\u1EB7c ba ph\u1EA7n t\u01B0 nh\u1EB9, kh\xF4ng t\u1EF1 d\u1EF1ng c\xE1c \xF4 pixel/voxel b\u1EB1ng h\xE0ng tr\u0103m h\u1ED9p. App d\u1EF1ng h\xECnh \u1EDF \u0111\u1ED9 ph\xE2n gi\u1EA3i th\u1EA5p r\u1ED3i ph\xF3ng n\xE9t c\u1EA1nh v\xE0 chia b\u1EA3ng m\xE0u c\xF3 dithering. \u0110\xE2y l\xE0 h\xECnh \u0111i\u1EC3m \u1EA3nh, kh\xF4ng \u0111\u1ED5i c\xE2u chuy\u1EC7n th\xE0nh game chi\u1EBFn \u0111\u1EA5u, kh\xF4ng t\u1EF1 th\xEAm HUD/\u0111i\u1EC3m/m\u1EA1ng s\u1ED1ng ho\u1EB7c ch\u1EEF.",
  nguon: "https://threejs.org/examples/webgl_postprocessing_pixel.html",
  tenNguon: "Three.js \u2014 pixelation pass",
  doiChieu: "Kh\xE1c Kh\u1ED1i vu\xF4ng phi\xEAu l\u01B0u: \u0111i\u1EC3m \u1EA3nh theo m\xE0n h\xECnh, b\u1EA3ng m\xE0u/dithering; h\xECnh h\u1ECDc kh\xF4ng chuy\u1EC3n th\xE0nh voxel."
}, {
  id: "phu-dieu-ke-chuyen",
  ten: "Ph\xF9 \u0111i\xEAu k\u1EC3 chuy\u1EC7n",
  nhan: "Kh\u1ED1i n\u1ED5i \xB7 \xC1nh s\xE1ng xi\xEAn",
  nen: "#e9dfcd",
  muc: "#594533",
  nhanMau: "#946238",
  kieu: "phu-dieu",
  phuHop: "V\u0103n h\xF3a, l\u1ECBch s\u1EED, ng\u1EE5 ng\xF4n v\xE0 thi\xEAn nhi\xEAn b\u1EB1ng h\xECnh n\u1ED5i. \u01AFu ti\xEAn d\xE1ng v\xE0 b\xF3ng, kh\xF4ng d\xF9ng \u0111\u1EC3 \u0111\u1ED1i chi\u1EBFu m\xE0u th\u1EADt.",
  moTa: "H\xECnh \u0111\u01B0\u1EE3c n\xE9n chi\u1EC1u s\xE2u th\xE0nh ph\xF9 \u0111i\xEAu c\xF3 c\u1EA1nh n\u1ED5i v\xE0 b\xF3ng xi\xEAn. B\u1ED9 ph\u1EADn v\u1EABn di\u1EC5n theo l\u1EDDi.",
  yeuCau: "Thi\u1EBFt k\u1EBF h\xECnh n\u1ED5i nh\u01B0 ph\xF9 \u0111i\xEAu: b\u1ED1 tr\xED ch\u1EE7 th\u1EC3 trong XY, d\xE1ng nghi\xEAng ho\u1EB7c g\u1EA7n ch\xEDnh di\u1EC7n, chi\u1EC1u s\xE2u z=-.4.. .6, c\xE1c tay/ch\xE2n/\u0111\u1EA1o c\u1EE5 kh\xF4ng ch\u1ED3ng k\xEDn nhau. App n\xE9n s\xE2u to\xE0n c\u1EA3nh v\xE0 ph\u1EE7 v\u1EADt li\u1EC7u \u0111\u1EA5t \u0111\xE1 \u1EA5m v\u1EDBi \xE1nh s\xE1ng xi\xEAn; kh\xF4ng t\u1EF1 d\u1EF1ng n\u1EC1n plaque ho\u1EB7c bi\u1EBFn v\u1EADt th\xE0nh t\u01B0\u1EE3ng c\u1ED5 c\u1ED1 \u0111\u1ECBnh. D\xF9ng kh\u1ED1i bo/extrude \u0111\u1EE7 d\xE0y v\xE0 quan h\u1EC7 ti\u1EBFp x\xFAc r\xF5. Gi\u1EEF chuy\u1EC3n \u0111\u1ED9ng trong XY \u0111\u1EC3 nh\xECn r\xF5 h\xE0nh \u0111\u1ED9ng; kh\xF4ng xoay to\xE0n c\u1EE5m \u0111\u1EC3 khoe l\u01B0ng.",
  nguon: "https://github.com/steveknipmeyer/ModelRelief",
  tenNguon: "ModelRelief \u2014 bas-relief from 3D model",
  doiChieu: "Kh\xE1c Kh\u1EAFc n\xE9t: h\xECnh n\u1ED5i c\xF3 chi\u1EC1u s\xE2u/n\xE9n Z v\xE0 b\xF3ng xi\xEAn, kh\xF4ng chuy\u1EC3n to\xE0n h\xECnh th\xE0nh \u0111\u01B0\u1EDDng vi\u1EC1n."
}, {
  id: "lat-cat-kham-pha",
  ten: "L\xE1t c\u1EAFt kh\xE1m ph\xE1",
  nhan: "L\u1EDBp ngo\xE0i \xB7 Ph\u1EA7n b\xEAn trong",
  nen: "#e7eeeb",
  muc: "#293d3a",
  nhanMau: "#ba633d",
  kieu: "lat-cat",
  phuHop: "C\u1EA5u t\u1EA1o v\u1EADt th\u1EC3, m\xE1y m\xF3c, sinh h\u1ECDc v\xE0 nh\u1EEFng n\u1ED9i dung c\u1EA7n nh\xECn quan h\u1EC7 b\xEAn trong m\u1ED9t ch\u1EE7 th\u1EC3.",
  moTa: "M\u1EB7t c\u1EAFt m\u1EDF m\u1ED9t ph\u1EA7n l\u1EDBp ngo\xE0i \u0111\u1EC3 quan s\xE1t c\xE1c b\u1ED9 ph\u1EADn do k\u1ECBch b\u1EA3n m\xF4 t\u1EA3, c\xF9ng di\u1EC5n bi\u1EBFn b\xEAn trong.",
  yeuCau: "D\u1EF1ng c\u1EA5u t\u1EA1o b\xEAn trong \u0111\xFAng l\u1EDDi v\u1EDBi c\xE1c b\u1ED9 ph\u1EADn \u0111\u1ED9c l\u1EADp, m\xE0u \u0111\u1ED1i chi\u1EBFu, l\u1EDBp ngo\xE0i kh\xF4ng qu\xE1 d\xE0y. Camera ba ph\u1EA7n t\u01B0 nh\u1EB9 [5,4,12]. App m\u1EDF m\u1ED9t mi\u1EC1n c\u1EAFt qua m\xF4 h\xECnh \u0111\u1EC3 nh\xECn b\xEAn trong; kh\xF4ng t\u1EF1 \u0111\u1EB7t \u0111\u1ED3 l\xEAn b\u1EC7 b\u1EA3n v\u1EBD, l\u01B0\u1EDBi/s\u1ED1 \u0111o ho\u1EB7c t\xE1ch tung m\u1ECDi b\u1ED9 ph\u1EADn. N\u1EBFu l\u1EDDi kh\xF4ng n\xF3i c\u1EA5u t\u1EA1o b\xEAn trong, v\u1EABn k\u1EC3 \u0111\xFAng n\u1ED9i dung, kh\xF4ng b\u1ECBa l\xF5i/linh ki\u1EC7n/c\u01A1 quan. D\xF9ng h\xECnh k\xEDn c\xF3 th\u1EC3 c\u1EAFt \u0111\u01B0\u1EE3c (sphere/box/lathe) cho v\u1ECF v\xE0 m\xF4 h\xECnh b\u1ED9 ph\u1EADn b\xEAn trong r\xF5. Kh\xF4ng g\u1ECDi l\xE0 \u1EA3nh ch\u1EE5p y khoa ho\u1EB7c m\xF4 h\xECnh ch\xEDnh x\xE1c k\u1EF9 thu\u1EADt.",
  nguon: "https://threejs.org/examples/webgl_clipping_stencil.html",
  tenNguon: "Three.js \u2014 clipping/stencil",
  doiChieu: "Kh\xE1c B\u1EA3n v\u1EBD 3D/Sa b\xE0n: c\u1EAFt tr\u1EF1c ti\u1EBFp qua b\u1EC1 m\u1EB7t \u0111\u1EC3 l\u1ED9 b\u1ED9 ph\u1EADn; kh\xF4ng ch\u1EC9 t\xE1ch l\u1EDBp/l\u01B0\u1EDBi ho\u1EB7c \u0111\u1ED5i ch\u1EA5t li\u1EC7u."
}, {
  id: "duong-dong-muc",
  ten: "\u0110\u01B0\u1EDDng \u0111\u1ED3ng m\u1EE9c",
  nhan: "L\xE1t ngang \xB7 D\xE1ng kh\u1ED1i",
  nen: "#e7e5d7",
  muc: "#254a48",
  nhanMau: "#ac5838",
  kieu: "dong-muc",
  phuHop: "\u0110\u1ECBa h\xECnh, sinh th\xE1i, h\xECnh d\u1EA1ng v\xE0 gi\u1EA3i th\xEDch quan h\u1EC7 kh\xF4ng gian b\u1EB1ng c\xE1c \u0111\u01B0\u1EDDng l\xE1t ngang.",
  moTa: "\u0110\u01B0\u1EDDng \u0111\u1ED3ng m\u1EE9c \xF4m theo b\u1EC1 m\u1EB7t, chia kh\u1ED1i th\xE0nh c\xE1c t\u1EA7ng m\xE0u c\xF3 chi\u1EC1u s\xE2u v\xE0 chuy\u1EC3n \u0111\u1ED9ng theo n\u1ED9i dung.",
  yeuCau: "Thi\u1EBFt k\u1EBF h\xECnh 3D c\xF3 kh\u1ED1i r\xF5 v\xE0 c\xE1c m\u1EB7t cong/\u0111\u1ECBa h\xECnh c\xF3 \xFD ngh\u0129a, camera nghi\xEAng [7,6,12]. App chia d\u1EA3i ngang theo t\u1ECDa \u0111\u1ED9 \u0111\u1EC3 g\u1EE3i \u0111\u1ED3ng m\u1EE9c; \u0111\xE2y l\xE0 quy \u01B0\u1EDBc minh h\u1ECDa kh\xF4ng ph\u1EA3i \u0111\u1ED9 cao/t\u1EC9 l\u1EC7 \u0111o th\u1EADt. Kh\xF4ng t\u1EF1 th\xEAm \u0111\u1ECBa danh, cao \u0111\u1ED9, s\u1ED1 li\u1EC7u, b\u1EA3n \u0111\u1ED3 n\u01B0\u1EDBc ho\u1EB7c \u0111\u1ECBa h\xECnh n\u1EBFu l\u1EDDi kh\xF4ng c\xF3. H\xECnh ng\u01B0\u1EDDi/\u0111\u1ED3 v\u1EADt kh\xE1c v\u1EABn d\xF9ng \u0111\u01B0\u1EE3c, gi\u1EEF d\xE1ng v\xE0 h\xE0nh \u0111\u1ED9ng theo l\u1EDDi. Kh\xF4ng d\u1EF1ng h\xE0ng tr\u0103m l\xE1t r\u1EDDi ho\u1EB7c v\xF2ng trang tr\xED; b\u1ED9 v\u1EBD t\u1EA1o \u0111\u01B0\u1EDDng \xF4m \u0111\xFAng b\u1EC1 m\u1EB7t.",
  nguon: "https://danielorjuela.com/lab/contour-field/",
  tenNguon: "Daniel Orjuela \u2014 Contour field",
  doiChieu: "Kh\xE1c B\u1EA3n v\u1EBD c\u1EA5u tr\xFAc: \u0111\u01B0\u1EDDng l\xE1t ngang v\xE0 d\u1EA3i kh\u1ED1i theo b\u1EC1 m\u1EB7t; kh\xF4ng s\u01A1 \u0111\u1ED3 t\xE1ch b\u1ED9 ph\u1EADn ho\u1EB7c wireframe."
}, ...CAC_PHONG_CACH_DAC_BIET_DOT_HAI];
export const timPhongCachDacBiet = (id?: any) => CAC_PHONG_CACH_DAC_BIET.find((m?: any) => m.id === id);
export function huongDanPhongCachDacBiet(id?: any) {
  const m = timPhongCachDacBiet(id);
  if (!m) throw Error("Phong c\xE1ch \u0111\u1EB7c bi\u1EC7t ch\u01B0a \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3.");
  return `PHONG C\xC1CH ${m.ten.toUpperCase()}: ${m.yeuCau}
M\u1EABu \xE1p d\u1EE5ng nhi\u1EC1u ch\u1EE7 \u0111\u1EC1 trong ph\u1EA1m vi c\xF4ng d\u1EE5ng: ${m.phuHop} H\xECnh ph\u1EA3i \u0111\u01B0\u1EE3c THI\u1EBET K\u1EBE M\u1EDAI theo \u0111\xFAng k\u1ECBch b\u1EA3n, kh\xF4ng ch\u1ECDn m\u1ED9t m\xF4 h\xECnh c\u1ED1 \u0111\u1ECBnh t\u1EEB v\xED d\u1EE5. M\u1ED7i ch\u1EE7 th\u1EC3 c\u1EA7n \u0111\u1EE7 b\u1ED9 ph\u1EADn c\xF3 ngh\u0129a, t\u1ED1i \u0111a180v\u1EADt; s\u1ED1 v\u1EADt kh\xF4ng ph\u1EA3i thang ch\u1EA5t l\u01B0\u1EE3ng. \u0110\u01B0\u1EDDng bao v\xE0 m\u1ED1i n\u1ED1i ph\u1EA3i t\u1EA1o th\xE0nh ch\u1EE7 th\u1EC3 ho\xE0n ch\u1EC9nh, kh\xF4ng chia th\xE0nh h\xE0ng ch\u1EE5c m\u1EA3nh h\u1ED9p r\u1EDDi. H\xECnh h\u1EEFu c\u01A1 d\xF9ng sphere co gi\xE3n, extrude c\xF3 \u0111\u01B0\u1EDDng bao cong l\u1EA5y m\u1EABu ho\u1EB7c mesh b\u1EC1 m\u1EB7t cong li\u1EC1n m\u1EA1ch; l\xE1/c\xE1nh/tai/v\xE2y c\u1EA7n d\xE1ng nh\u1EADn ra, kh\xF4ng d\xF9ng c\xE1c h\xECnh ch\u1EEF nh\u1EADt r\u1EDDi thay \u0111\u01B0\u1EDDng cong. Kh\u1ED1i m\xE1y m\xF3c m\u1EDBi d\xF9ng h\u1ED9p/t\u1EA5m khi \u0111\xFAng c\u1EA5u t\u1EA1o. Chi ti\u1EBFt s\xE1ng tr\xEAn n\u1EC1n s\xE1ng c\u1EA7n c\xF3 vi\u1EC1n/m\xE0u \u0111\u1EE7 t\xE1ch n\u1EC1n, kh\xF4ng l\xE0m m\u1EA5t c\u1EA1nh nh\u1EADn di\u1EC7n.
M\u1ED0I N\u1ED0I V\xC0 PH\xC9P XOAY: d\xF9ng segment n\u1ED1i \u0111i\u1EC3m th\u1EADt. G\u1ED1c c\u1EE7a m\u1ED9t b\u1ED9 ph\u1EADn ph\u1EA3i \u0111\xFAng \u0111\u1EA7u kh\u1EDBp v\xE0 m\u1ECDi \u0111i\u1EC3m c\u1EE7a n\xF3 d\xF9ng C\xD9NG ph\xE9p quay. goc l\xE0 Euler XYZ c\u1EE7a THREE: khi t\xEDnh v\u1ECB tr\xED \u0111i\u1EC3m con, \xE1p d\u1EE5ng Rz r\u1ED3i Ry r\u1ED3i Rx, kh\xF4ng d\xF9ng c\xF4ng th\u1EE9c Ry r\u1ED3i Rx nh\u01B0ng xu\u1EA5t goc=[rx,ry,rz]. C\xF3 th\u1EC3 ch\u1EC9 d\xF9ng m\u1ED9t tr\u1EE5c quay, ho\u1EB7c t\u1EF1 vi\u1EBFt h\xE0m quayXYZ th\u1ED1ng nh\u1EA5t cho \u0111i\u1EC3m g\u1ED1c/gi\u1EEFa/\u0111\u1EA7u. V\u1EDBi t\u1EA5m/c\xE1nh c\xF3 chi\u1EC1u d\xE0i L t\u1EEB kh\u1EDBp, t\xE2m=kh\u1EDBp+quayXYZ([0,L/2,0],goc), \u0111\u1EA7u=kh\u1EDBp+quayXYZ([0,L,0],goc); kh\xF4ng \u0111\u1EB7t t\xE2m \u1EDF \u0111\u1EA7u r\u1ED3i xoay khi\u1EBFn t\u1EA5m bay r\u1EDDi. M\u1ECDi b\u1ED9 ph\u1EADn ch\u1EA1m nhau \u1EDF c\u1EA3 \u0111\u1EA7u/gi\u1EEFa/cu\u1ED1i \u0111\u1ED9ng t\xE1c.
Tay c\u1EA7m \u0111\u1ED3/ch\xE2n ch\u1EA1m m\u1EB7t \u0111\u1EE1 th\u1EADt; m\u1ED7i h\xE0nh \u0111\u1ED9ng \u0111\xFAng mocCau \u0111o t\u1EEB TTS, c\xF3 chu\u1EA9n b\u1ECB/th\u1EF1c hi\u1EC7n/k\u1EBFt th\xFAc. M\u1ED9t c\u1EA3nh c\xF3 th\u1EC3 theo nhi\u1EC1u c\xE2u li\xEAn quan; gi\u1EEF ID, t\u1EF7 l\u1EC7 v\xE0 m\xE0u nh\u1EADn di\u1EC7n xuy\xEAn b\xE0i. Kh\xF4ng ch\u1EC9 quay/ph\xF3ng to/tr\u01B0\u1EE3t to\xE0n c\u1EE5m. Kh\xF4ng b\u1ECBa s\u1ED1 li\u1EC7u, s\u1EF1 ki\u1EC7n ho\u1EB7c k\u1EBFt lu\u1EADn. App gi\u1EEF n\u1EC1n, phong c\xE1ch, ch\u1EEF v\xE0 ph\u1EE5 \u0111\u1EC1; code ch\u1EC9 v\u1EBD h\xECnh v\xE0 chuy\u1EC3n \u0111\u1ED9ng, kh\xF4ng ch\u1EEF/khung giao di\u1EC7n/b\u1EC7 l\u1EDBn/ngu\u1ED3n s\xE1ng/URL. Gi\u1EEF gi\u1EDBi h\u1EA1n API2, h\xECnh h\u1ECDc c\u1ED1 \u0111\u1ECBnh khi c\xF3 th\u1EC3, ch\u1EC9 transform/mo cho \u0111\u1ED9ng t\xE1c. sanKhau.nen/san/myThuat.nenPhu='${m.nen}', myThuat.boCuc='chu-tren', hienSan=false, suong=false. M\u1ECDi b\u1ED9 ph\u1EADn ch\u1EE7 th\u1EC3 l\xE0 vaiTro chinh/tieu-diem, ch\u1EC9 b\u1ED1i c\u1EA3nh xa l\xE0 trang-tri. Kh\xF4ng b\u1ECF n\u1ED9i dung \u0111\u1EC3 n\xE9 b\u1ED9 ki\u1EC3m.`;
}
export function duLieuPhongCachDacBiet(data?: any, m?: any) {
  if (!data.sanKhau) throw Error("Thi\u1EBFu s\xE2n kh\u1EA5u c\u1EE7a h\xECnh AI thi\u1EBFt k\u1EBF.");
  return {
    ...data,
    phienBanTrinhBay: 2,
    sanKhau: {
      ...data.sanKhau,
      nen: m.nen,
      san: m.nen,
      denChinh: "#fff6e8",
      denVien: "#dbe9ff",
      cuongDo: m.kieu === "phu-dieu" ? 3.1 : 2.1,
      myThuat: {
        phienBan: 1,
        nenPhu: m.nen,
        boCuc: "chu-tren",
        hienSan: false,
        suong: false,
        viTriDen: m.kieu === "phu-dieu" ? [-7, 5, 3] : [-3, 8, 6],
        denNen: m.kieu === "phu-dieu" ? 0.38 : 0.85
      }
    }
  };
}
