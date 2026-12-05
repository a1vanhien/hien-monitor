const MAU_YOUTUBE_API = 1;
export const CAC_MAU_YOUTUBE = [{
  id: "nguoi-que-paint",
  ten: "Ng\u01B0\u1EDDi que gi\u1EA3i th\xEDch ki\u1EC3u Paint",
  kieuVe: "paint",
  nen: "#fffdf5",
  muc: "#24313d",
  nhan: "N\xE9t tay \xB7 Gi\u1EA3i th\xEDch",
  phuHop: "Gi\u1EA3i th\xEDch \u0111\u1EDDi s\u1ED1ng, t\xE2m l\xFD v\xE0 c\xF4ng ngh\u1EC7 b\u1EB1ng ng\u01B0\u1EDDi que, \u0111\u1EA1o c\u1EE5 v\xE0 n\xE9t minh h\u1ECDa nh\u01B0 v\u1EBD trong Paint.",
  moTa: "N\xE9t v\u1EBD tay t\u1EF1 nhi\xEAn, m\xE0u t\xF4 gi\u1EA3n d\u1ECB; nh\xE2n v\u1EADt ch\u1EC9 v\xE0 t\u01B0\u01A1ng t\xE1c v\u1EDBi h\xECnh minh h\u1ECDa.",
  yeuCau: "D\xF9ng nhanVatMauSan \u0111\u1EC3 d\u1EF1ng ng\u01B0\u1EDDi que, m\u1EB7t tr\u1EAFng n\xE9t \u0111en, \xEDt m\xE0u nh\u1EA5n; m\xF4 t\u1EA3 b\u1EB1ng h\xE0nh \u0111\u1ED9ng ch\u1EC9, \u0111\u1EB7t, k\xE9o ho\u1EB7c \u0111\u1ED1i chi\u1EBFu \u0111\u1EA1o c\u1EE5 \u0111\xFAng l\u1EDDi. B\u1ED1i c\u1EA3nh tho\xE1ng, m\u1EB7t XY, kh\xF4ng khung c\u1EEDa s\u1ED5 Paint gi\u1EA3. Rough.js v\u1EBD n\xE9t, kh\xF4ng t\u1EF1 t\u1EA1o h\xE0ng tr\u0103m n\xE9t ngu\u1EC7ch ngo\u1EA1c.",
  nguon: "https://github.com/rough-stuff/rough"
}, {
  id: "nguoi-que-3d",
  ten: "Ng\u01B0\u1EDDi que 3D t\u1ED1i gi\u1EA3n",
  kieuVe: "khoi",
  nen: "#e9edf2",
  muc: "#29394b",
  nhan: "Kh\u1EDBp tr\xF2n \xB7 Kh\xF4ng gian",
  phuHop: "T\xECnh hu\u1ED1ng, h\xE0nh \u0111\u1ED9ng v\xE0 gi\u1EA3i th\xEDch c\xF3 ng\u01B0\u1EDDi que trong kh\xF4ng gian ba chi\u1EC1u \u0111\u01A1n gi\u1EA3n.",
  moTa: "\u0110\u1EA7u c\u1EA7u, tay ch\xE2n tr\xF2n c\xF3 kh\u1EDBp v\xE0 chi\u1EC1u s\xE2u, \xE1nh s\xE1ng m\u1EC1m; \u0111\u1EA1o c\u1EE5 \u0111\u1ED5i theo n\u1ED9i dung.",
  yeuCau: 'D\xF9ng nhanVatMauSan, kieu:"khoi". \u0110\u1EA7u c\u1EA7u/tay ch\xE2n tr\xF2n c\xF3 \u0111\u1ED9 s\xE2u th\u1EADt; camera nh\xECn ba ph\u1EA7n t\u01B0 nh\u1EB9, kh\xF4ng xoay m\xF4 h\xECnh \u0111\u1EC3 thay di\u1EC5n xu\u1EA5t. \u0110\u1EA1o c\u1EE53D c\xF3 v\u1ECB tr\xED ti\u1EBFp x\xFAc v\u1EDBi tay. Ng\u01B0\u1EDDi \u0111i theoXY v\u1EDBi \u0111\u1ED9 s\xE2uZ, kh\xF4ng h\u1EE9a mocap/nh\xE9p mi\u1EC7ng.',
  nguon: "https://threejs.org/examples/#webgl_materials_toon"
}, {
  id: "nhan-vat-cam-xuc",
  ten: "Nh\xE2n v\u1EADt c\u1EA3m x\xFAc",
  kieuVe: "cam-xuc",
  nen: "#fff0df",
  muc: "#3b3544",
  nhan: "G\u01B0\u01A1ng m\u1EB7t \xB7 Di\u1EC5n xu\u1EA5t",
  phuHop: "T\xE2m l\xFD, giao ti\u1EBFp, chuy\u1EC7n vui v\xE0 c\u1EA3m x\xFAc nh\xE2n v\u1EADt th\u1EC3 hi\u1EC7n b\u1EB1ng g\u01B0\u01A1ng m\u1EB7t c\xF9ng ng\xF4n ng\u1EEF c\u01A1 th\u1EC3.",
  moTa: "\u0110\u1EA7u l\u1EDBn v\xE0 g\u01B0\u01A1ng m\u1EB7t r\xF5, \u0111\u1ED5i m\u1EAFt/m\xE0y/mi\u1EC7ng theo t\xECnh hu\u1ED1ng, c\u1EADn c\u1EA3nh khi chuy\u1EC3n c\u1EA3m x\xFAc.",
  yeuCau: 'D\xF9ng nhanVatMauSan kieu:"cam-xuc" v\xE0 camXuc \u0111\u1ED5i c\xF3 c\u0103n c\u1EE9 trong l\u1EDDi. Gi\u1EEF cast, m\xE0u v\xE0 \xE1o; \u0111\u1EA7u/m\u1EB7t \u0111\u01B0\u1EE3c facade ph\xF3ng l\u1EDBn c\xF9ng nhau. H\xE0nh \u0111\u1ED9ng v\xE0 c\u1EA3m x\xFAc n\u1ED1i ti\u1EBFp; kh\xF4ng nh\u1EA5p mi\u1EC7ng theo gi\u1ECDng, kh\xF4ng g\xE1n ch\u1EA9n \u0111o\xE1n t\xE2m l\xFD cho ng\u01B0\u1EDDi th\u1EADt.',
  nguon: "https://github.com/rough-stuff/rough"
}, {
  id: "khoa-hoc-nhieu-ti-le",
  ten: "Khoa h\u1ECDc ph\u1EB3ng qua nhi\u1EC1u t\u1EF7 l\u1EC7",
  kieuVe: "khoa-hoc",
  nen: "#142c44",
  muc: "#eef9fa",
  nhan: "L\u1ED3ng l\u1EDBp \xB7 Ph\xF3ng kh\xE1m ph\xE1",
  phuHop: "Gi\u1EA3i th\xEDch khoa h\u1ECDc b\u1EB1ng c\u1EA5u tr\xFAc nhi\u1EC1u t\u1EA7ng, t\u1EEB to\xE0n th\u1EC3 t\u1EDBi chi ti\u1EBFt v\xE0 ng\u01B0\u1EE3c l\u1EA1i.",
  moTa: "M\u1EA3ng vector r\xF5 m\xE0u, c\xE1c l\u1EDBp c\u1EA5u tr\xFAc l\u1ED3ng nhau v\xE0 camera \u0111i t\u1EDBi chi ti\u1EBFt theo l\u1EDDi.",
  yeuCau: "D\u1EF1ng vectorXY b\u1EB1ng h\xECnh chung, 2\u20134m\u1EE9c to\xE0n th\u1EC3/b\u1ED9 ph\u1EADn/chi ti\u1EBFt c\xF3 quan h\u1EC7 kh\xF4ng gian. \u0110\u1ED5i t\xE2m camera/zoom khi l\u1EDDi chuy\u1EC3n t\u1EF7 l\u1EC7; kh\xF4ng ch\u1EC9 ph\xF3ng to m\u1ED9t bi\u1EC3u t\u01B0\u1EE3ng. Gi\u1EEF h\xECnh tham chi\u1EBFu khi so c\xE1c m\u1EE9c; kh\xF4ng b\u1ECBa c\u1EA5u t\u1EA1o/k\xEDch th\u01B0\u1EDBc, kh\xF4ng t\u1EF1 ghi s\u1ED1 n\u1EBFu l\u1EDDi thi\u1EBFu.",
  nguon: "https://github.com/d3/d3-geo"
}, {
  id: "lich-su-vector-hai",
  ten: "L\u1ECBch s\u1EED h\xE0i b\u1EB1ng nh\xE2n v\u1EADt vector",
  kieuVe: "vector",
  nen: "#f7e9cf",
  muc: "#302b39",
  nhan: "Vector \xB7 Di\u1EC5n xu\u1EA5t h\xE0i",
  phuHop: "K\u1EC3 l\u1ECBch s\u1EED ho\u1EB7c giai tho\u1EA1i v\u1EDBi nh\xE2n v\u1EADt vector, \u0111\u1EA1o c\u1EE5 theo th\u1EDDi k\u1EF3 v\xE0 ph\u1EA3n \u1EE9ng h\xE0i nh\u1EB9.",
  moTa: "M\u1EA3ng vector vi\u1EC1n r\xF5, trang ph\u1EE5c theo chuy\u1EC7n v\xE0 nh\xE2n v\u1EADt di\u1EC5n t\xECnh hu\u1ED1ng; gi\u1EEF s\u1EF1 ki\u1EC7n trong l\u1EDDi.",
  yeuCau: 'D\xF9ng nhanVatMauSan kieu:"vector"; th\xEAm t\xF3c/m\u0169/\u0111\u1EA1o c\u1EE5/trang ph\u1EE5c theo nh\xE2n v\u1EADt v\xE0 th\u1EDDi k\u1EF3 trong l\u1EDDi b\u1EB1ng geometryXY. Kh\xF4ng sao ch\xE9p nh\xE2n v\u1EADt k\xEAnh kh\xE1c, kh\xF4ng b\u1ECBa s\u1EF1 ki\u1EC7n \u0111\u1EC3 g\xE2y c\u01B0\u1EDDi. Nh\u1ECBp h\xE0i b\u1EB1ng \u0111\u1ED9ng t\xE1c ch\u1EDD/ph\u1EA3n \u1EE9ng, m\u1EB7t v\xE0 \u0111\u1EA1o c\u1EE5; kh\xF4ng thay m\u1ECDi ng\u01B0\u1EDDi b\u1EB1ng m\u1ED9t ng\u01B0\u1EDDi que m\u1EB7c \xE1o hi\u1EC7n \u0111\u1EA1i.',
  nguon: "https://threejs.org/examples/#webgl_materials_toon"
}, {
  id: "cau-do-dung-canh",
  ten: "C\xE2u \u0111\u1ED1 d\u1EF1ng c\u1EA3nh",
  kieuVe: "cau-do",
  nen: "#1e2843",
  muc: "#f5eedb",
  nhan: "D\u1EA5u hi\u1EC7u \xB7 Kh\xE1m ph\xE1",
  phuHop: "C\xE2u \u0111\u1ED1 t\xECnh hu\u1ED1ng, t\xECm chi ti\u1EBFt v\xE0 gi\u1EA3i th\xEDch l\u1EDDi gi\u1EA3i \u0111\xE3 c\xF3 trong k\u1ECBch b\u1EA3n.",
  moTa: "Gi\u1EEF nguy\xEAn hi\u1EC7n tr\u01B0\u1EDDng, d\xF9ng v\xF9ng soi v\xE0 thay \u0111\u1ED5i \u0111i\u1EC3m nh\xECn \u0111\u1EC3 l\u1EA7n l\u01B0\u1EE3t l\xE0m r\xF5 d\u1EA5u hi\u1EC7u.",
  yeuCau: "D\u1EF1ng c\xF9ng hi\u1EC7n tr\u01B0\u1EDDng xuy\xEAn c\xE2u h\u1ECFi\u2013suy ngh\u0129\u2013l\u1EDDi gi\u1EA3i. G\u1ECDi vungSoi({x,y,banKinh}) \u0111\u1EC3 ch\u1EC9 \u0111\xFAng chi ti\u1EBFt \u0111\u01B0\u1EE3c nh\u1EAFc; b\u1ED9 v\u1EBD d\xF9ng mask l\xE0m t\u1ED1i ngo\xE0i v\xF9ng \u0111\xF3. Ch\u1EC9 l\u1ED9 l\u1EDDi gi\u1EA3i khi l\u1EDDi c\xF3; kh\xF4ng t\u1EF1 th\xEAm \u0111\u1ED3ng h\u1ED3 \u0111\u1EBFm ng\u01B0\u1EE3c, \u0111\xE1p \xE1n ho\u1EB7c ch\u1EE9ng c\u1EE9. C\xF3 th\u1EC3 d\xF9ng nhanVatMauSan n\u1EBFu c\xE2u \u0111\u1ED1 c\xF3 ng\u01B0\u1EDDi.",
  nguon: "https://developer.mozilla.org/en-US/docs/Web/SVG/Element/mask"
}, {
  id: "hanh-trinh-dia-cau",
  ten: "H\xE0nh tr\xECnh tr\xEAn \u0111\u1ECBa c\u1EA7u",
  kieuVe: "dia-cau",
  nen: "#102a43",
  muc: "#e2f4ef",
  nhan: "\u0110\u1ECBa c\u1EA7u \xB7 Tuy\u1EBFn \u0111\u01B0\u1EDDng",
  phuHop: "H\xE0nh tr\xECnh, kh\xE1m ph\xE1 \u0111\u1ECBa l\xFD v\xE0 k\u1EBFt n\u1ED1i \u0111\u1ECBa \u0111i\u1EC3m \u1EDF c\u1EA5p \u0111\u1ED9 th\u1EBF gi\u1EDBi.",
  moTa: "\u0110\u1ECBa c\u1EA7u v\u1EDBi \u0111\u1EA5t li\u1EC1n, tuy\u1EBFn \u0111\u01B0\u1EDDng v\xE0 \u0111i\u1EC3m \u0111\u1EBFn l\u1EA7n l\u01B0\u1EE3t hi\u1EC7n theo c\xE2u chuy\u1EC7n.",
  yeuCau: "B\u1EAFt bu\u1ED9c d\xF9ng diaCauMauSan: tam=[kinhDo,viDo], tuyen=[[kinhDo,viDo],...], p theo l\u1EDDi, t\u1EF1 ch\u1ECDn t\xE2m theo ch\u1EB7ng. D3 chi\u1EBFu/c\u1EAFt ph\u1EA7n khu\u1EA5t v\xE0 n\u1ED1i cung l\u1EDBn. Kh\xF4ng t\u1EF1 v\u1EBD l\u1EE5c \u0111\u1ECBa b\u1EB1ng \u0111a gi\xE1c t\u01B0\u1EDFng t\u01B0\u1EE3ng. B\u1EA3n \u0111\u1ED3110mkh\xE1i qu\xE1t, kh\xF4ng d\xF9ng ch\u1EC9 d\u1EABn \u0111i \u0111\u01B0\u1EDDng/\u0111\u1ECBa gi\u1EDBi ch\xEDnh x\xE1c.",
  nguon: "https://github.com/d3/d3-geo"
}, {
  id: "nhat-ky-hoat-hinh",
  ten: "Nh\u1EADt k\xFD ho\u1EA1t h\xECnh 2D",
  kieuVe: "nhat-ky",
  nen: "#fbf5e8",
  muc: "#343e4b",
  nhan: "S\u1ED5 tay \xB7 K\xFD \u1EE9c",
  phuHop: "Chuy\u1EC7n c\xE1 nh\xE2n, tr\u1EA3i nghi\u1EC7m v\xE0 h\u1ED3i t\u01B0\u1EDFng theo m\u1ED9t gi\u1ECDng k\u1EC3.",
  moTa: "Nh\xE2n v\u1EADt c\xF9ng n\xE9t k\xFD h\u1ECDa v\xE0 m\u1EA3ng t\xF4 ch\xE9o tr\xEAn trang gi\u1EA5y c\xF3 d\xF2ng; t\xECnh hu\u1ED1ng di\u1EC5n trong trang.",
  yeuCau: 'D\xF9ng nhanVatMauSan kieu:"paint". K\u1EC3 h\xE0nh \u0111\u1ED9ng c\u1EE5 th\u1EC3 c\u1EE7a c\xE2u chuy\u1EC7n, c\xE1c k\xFD h\u1ECDa/\u0111\u1EA1o c\u1EE5 n\u1EB1m trong trang gi\u1EA5y do app v\u1EBD. Kh\xF4ng t\u1EF1 v\u1EBD s\u1ED5/khung bao tr\xF9ng, kh\xF4ng vi\u1EBFt nh\u1EADt k\xFD b\u1EB1ng text thay h\xECnh. Gi\u1EEF d\xE1ng nh\xE2n v\u1EADt v\xE0 \u0111\u1ED3 v\u1EADt gi\u1EEFa c\xE1c c\xE2u li\xEAn quan.',
  nguon: "https://github.com/rough-stuff/rough"
}, {
  id: "truyen-muc-bong-do",
  ten: "Truy\u1EC7n m\u1EF1c t\u1ED1i v\xE0 b\xF3ng \u0111\u1ED5",
  kieuVe: "muc",
  nen: "#e6dfce",
  muc: "#161b29",
  nhan: "M\u1EF1c \xB7 B\xF3ng xi\xEAn",
  phuHop: "Truy\u1EC7n b\xED \u1EA9n, ng\u1EE5 ng\xF4n v\xE0 t\xECnh hu\u1ED1ng t\u01B0\u01A1ng ph\u1EA3n b\u1EB1ng m\u1EA3ng m\u1EF1c c\xF9ng b\xF3ng xi\xEAn.",
  moTa: "B\xF3ng nh\xE2n v\u1EADt k\xE9o xi\xEAn, m\u1EA3ng m\u1EF1c v\xE0 v\xF9ng s\xE1ng gi\u1EEF g\u01B0\u01A1ng m\u1EB7t/\u0111\u1EA1o c\u1EE5 c\u1EA7n nh\xECn r\xF5.",
  yeuCau: 'D\u1EF1ng silhouetteXY nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c, d\xF9ng nhanVatMauSan kieu:"muc" n\u1EBFu c\xF3 ng\u01B0\u1EDDi. T\u1EA1o c\u1EA3nh v\u1EDBi ngu\u1ED3n s\xE1ng c\xF3 ngh\u0129a; app chi\u1EBFu b\xF3ng2Dxi\xEAn t\u1EEB \u0111\u01B0\u1EDDng h\xECnh, \u0111\xE2y kh\xF4ng ph\u1EA3i raytracing. Gi\u1EEF m\u1EAFt/m\u1EB7t v\xE0 d\u1EA5u hi\u1EC7u \u0111\u1EA1o c\u1EE5; kh\xF4ng t\xF4 m\u1ECDi b\u1ED9 ph\u1EADn c\xF9ng \u0111en l\xE0m m\u1EA5t n\u1ED9i dung.',
  nguon: "https://developer.mozilla.org/en-US/docs/Web/SVG/Element/mask"
}, {
  id: "so-kich-thuoc-khong-gian",
  ten: "So k\xEDch th\u01B0\u1EDBc trong kh\xF4ng gian",
  kieuVe: "kich-thuoc",
  nen: "#11263e",
  muc: "#e5f6f5",
  nhan: "C\xF9ng t\u1EF7 l\u1EC7 \xB7 \u0110\u1ED1i chi\u1EBFu",
  phuHop: "So s\xE1nh c\xE1c v\u1EADt, sinh v\u1EADt ho\u1EB7c quy m\xF4 khi k\u1ECBch b\u1EA3n c\xF3 quan h\u1EC7 k\xEDch th\u01B0\u1EDBc.",
  moTa: "C\xE1c v\u1EADt chung \u0111\u01B0\u1EDDng c\u01A1 s\u1EDF, camera bao tr\u1ECDn nh\xF3m v\xE0 \u0111\u01B0\u1EDDng \u0111o h\xECnh h\u1ECDc b\xE1m t\u1EEBng v\u1EADt.",
  yeuCau: "D\u1EF1ng c\xE1c ch\u1EE7 th\u1EC3 theo c\xF9ng t\u1EF7 l\u1EC7 \u1EDF \u0111\u01B0\u1EDDng c\u01A1 s\u1EDFy=0, g\u1ECDi vachDoMauSan cho m\u1ED7i v\u1EADt. Ch\u1EC9 d\xF9ng k\xEDch th\u01B0\u1EDBc s\u1ED1 trong l\u1EDDi; thi\u1EBFu s\u1ED1 ch\u1EC9 so \u0111\u1ECBnh t\xEDnh, kh\xF4ng g\u1ECDi l\xE0 \u0111\xFAng t\u1EF7 l\u1EC7 th\u1EF1c. Gi\u1EEF v\u1EADt tr\u01B0\u1EDBc khi \u0111\u01B0a v\u1EADt sau v\xE0o, camera l\xF9i \u0111\u1EE7 ch\u1EE9a c\u1EA3 nh\xF3m; kh\xF4ng ph\xF3ng ri\xEAng t\u1EEBng v\u1EADt th\xE0nh ngang nhau.",
  nguon: "https://threejs.org/examples/#webgl_camera"
}, {
  id: "nhan-vat-bieu-do",
  ten: "Nh\xE2n v\u1EADt t\u01B0\u01A1ng t\xE1c v\u1EDBi bi\u1EC3u \u0111\u1ED3",
  kieuVe: "bieu-do",
  nen: "#f2f6ef",
  muc: "#253a45",
  nhan: "Nh\xE2n v\u1EADt \xB7 D\u1EEF li\u1EC7u",
  phuHop: "Gi\u1EA3i th\xEDch d\u1EEF li\u1EC7u, t\u0103ng gi\u1EA3m v\xE0 so s\xE1nh c\xF3 ng\u01B0\u1EDDi ch\u1EC9 ho\u1EB7c thao t\xE1c l\xEAn bi\u1EC3u \u0111\u1ED3.",
  moTa: "Bi\u1EC3u \u0111\u1ED3 c\xF3 tr\u1EE5c chung, nh\xE2n v\u1EADt ch\u1EA1m \u0111\xFAng \u0111i\u1EC3m d\u1EEF li\u1EC7u, c\u1ED9t/\u0111\u01B0\u1EDDng \u0111\u1ED5i theo m\u1ED1c l\u1EDDi.",
  yeuCau: 'D\xF9ng bieuDoMauSan({giaTri:[...],p,...}) tr\u1EA3 {vat,diem}; d\xF9ng nhanVatMauSan v\xE0 tayPhaiDen/tayTraiDen t\u1EDBi m\u1ED9t ph\u1EA7n t\u1EEDdiem, d\u1ECBch ng\u01B0\u1EDDi n\u1EBFu qu\xE1 t\u1EA7m. Ch\u1EC9 d\xF9ng s\u1ED1 trong l\u1EDDi; c\xF3 theHien:"dinh-tinh" n\u1EBFu thi\u1EBFu s\u1ED1, khi \u0111\xF3 kh\xF4ng hi\u1EC7n nh\xE3n s\u1ED1. Kh\xF4ng t\u1EA1o bi\u1EC3u \u0111\u1ED3 b\u1ECBa th\xE0nh t\xEDch; nh\xE2n v\u1EADt ph\u1EA3i t\u01B0\u01A1ng t\xE1c th\u1EF1c v\u1EDBi \u0111i\u1EC3m/c\u1ED9t.',
  nguon: "https://github.com/d3/d3-hierarchy"
}, {
  id: "thuat-toan-con-tro",
  ten: "Thu\u1EADt to\xE1n c\xF3 h\xECnh v\xE0 con tr\u1ECF",
  kieuVe: "thuat-toan",
  nen: "#142b3d",
  muc: "#edf4f5",
  nhan: "Tr\u1EA1ng th\xE1i \xB7 Con tr\u1ECF",
  phuHop: "Gi\u1EA3i th\xEDch t\xECm ki\u1EBFm, s\u1EAFp x\u1EBFp, c\u1EA5u tr\xFAc d\u1EEF li\u1EC7u v\xE0 c\xE1c b\u01B0\u1EDBc thu\u1EADt to\xE1n.",
  moTa: "D\xE3y ph\u1EA7n t\u1EED ho\u1EB7c c\xE2y c\xF3 v\u1ECB tr\xED \u1ED5n \u0111\u1ECBnh, con tr\u1ECF ch\u1EC9 b\u01B0\u1EDBc \u0111ang x\xE9t v\xE0 trao \u0111\u1ED5i theo l\u1EDDi.",
  yeuCau: "D\xF9ng dayThuatToanMauSan({thuTu:[0,1,...],chon:chiSo,p}) ho\u1EB7c cayMauSan. thuTu l\xE0 ho\xE1n v\u1ECB c\xE1cID\u1ED5n \u0111\u1ECBnh, thay \u0111\u1ED5i theo \u0111\xFAng b\u01B0\u1EDBc \u0111\u01B0\u1EE3c k\u1EC3; d\u1EF1ng con tr\u1ECF tr\xEAn ph\u1EA7n t\u1EED \u0111ang x\xE9t. Ch\u1EC9 \u0111\u1ED5i th\u1EE9 t\u1EF1 khi thu\u1EADt to\xE1n trong l\u1EDDi y\xEAu c\u1EA7u; kh\xF4ng \u0111\xE1nh d\u1EA5u ho\xE0n th\xE0nh ho\u1EB7c t\u1EF1 ch\xE8n s\u1ED1 kh\xF4ng c\xF3. Nh\xE3n chung theo ph\u1EE5 \u0111\u1EC1, kh\xF4ng v\u1EBD text b\u1EB1ng geometry.",
  nguon: "https://github.com/d3/d3-hierarchy"
}, {
  id: "chien-thuat-tren-san",
  ten: "Chi\u1EBFn thu\u1EADt tr\xEAn s\xE2n",
  kieuVe: "chien-thuat",
  nen: "#174b43",
  muc: "#f2f7df",
  nhan: "\u0110\u1ED9i h\xECnh \xB7 \u0110\u01B0\u1EDDng chuy\u1EC1n",
  phuHop: "Gi\u1EA3i th\xEDch \u0111\u1ED9i h\xECnh b\xF3ng \u0111\xE1, di chuy\u1EC3n c\u1EA7u th\u1EE7 v\xE0 \u0111\u01B0\u1EDDng chuy\u1EC1n \u0111\u01B0\u1EE3c m\xF4 t\u1EA3 trong k\u1ECBch b\u1EA3n.",
  moTa: "S\xE2n c\xF3 v\u1EA1ch h\xECnh h\u1ECDc, hai \u0111\u1ED9i b\u1EB1ng qu\xE2n m\xE0u v\xE0 \u0111\u01B0\u1EDDng b\xF3ng/di chuy\u1EC3n n\u1ED1i \u0111\xFAng v\u1ECB tr\xED.",
  yeuCau: "G\u1ECDi sanChienThuatMauSan({cauThu:[{id,doi,x,y}],bong:[x,y],tuyen:[[x,y],...],p}). T\u1ECDa \u0111\u1ED9 trongx=-3..3,y=0..4,\u0111\u1ED9i0/1. D\xF9ng v\u1ECB tr\xED theo t\xECnh hu\u1ED1ng \u0111ang gi\u1EA3i th\xEDch, kh\xF4ng t\u1EF1 b\u1ECBa t\u1EF7 s\u1ED1 hay k\u1EBFt qu\u1EA3 tr\u1EADn th\u1EADt. \u0110\u01B0\u1EDDng chuy\u1EC1n c\u1EA7n b\xF3ng \u0111i tr\xEAn c\xF9ng tuy\u1EBFn, c\u1EA7u th\u1EE7 di chuy\u1EC3n theo l\u1EDDi. \u0110\xE2y l\xE0 b\u1EA3ng chi\u1EBFn thu\u1EADt b\xF3ng \u0111\xE1, kh\xF4ng footage tr\u1EADn \u0111\u1EA5u.",
  nguon: "https://github.com/rough-stuff/rough"
}, {
  id: "the-gioi-dang-cu",
  ten: "Th\u1EBF gi\u1EDBi \u0111\u1EB3ng c\u1EF1 c\xF3 nh\xE2n v\u1EADt",
  kieuVe: "dang-cu",
  nen: "#e8f0e8",
  muc: "#304348",
  nhan: "\u0110\u1EB3ng c\u1EF1 \xB7 Di chuy\u1EC3n",
  phuHop: "Quy tr\xECnh \u0111\u1EDDi s\u1ED1ng, th\xE0nh ph\u1ED1, c\xF4ng vi\u1EC7c v\xE0 h\xE0nh tr\xECnh nh\xE2n v\u1EADt trong ti\u1EC3u c\u1EA3nh \u0111\u1EB3ng c\u1EF1.",
  moTa: "H\xECnh kh\u1ED1i v\xE0 nh\xE2n v\u1EADt c\xF3 chi\u1EC1u s\xE2u, camera tr\u1EF1c giao \u0111\u1EB3ng c\u1EF1 gi\u1EEF h\u01B0\u1EDBng khi k\u1EC3 chuy\u1EC7n.",
  yeuCau: 'D\xF9ng nhanVatMauSan kieu:"khoi" v\xE0 h\xECnh3Dchung. Camera \u0111\u1EB3ng c\u1EF1 tr\u1EF1c giao do app gi\u1EEF, s\u1EAFp c\u1EA3nh tr\xEAnXZ, nh\xE2n v\u1EADt/\u0111\u1ED3 v\u1EABn theoYh\u01B0\u1EDBng l\xEAn. Kh\xF4ng t\u1EF1 xoay to\xE0n c\u1EA3nh ho\u1EB7c t\u1EA1o b\u1EC7 qu\xE1 l\u1EDBn; c\xF3 \u0111\u01B0\u1EDDng \u0111i/\u0111i\u1EC3m l\xE0m vi\u1EC7c, h\xE0nh \u0111\u1ED9ng c\u1EE7a nh\xE2n v\u1EADt l\xE0 ch\xEDnh. C\xF3 th\u1EC3 \u0111\u1EB7t ng\u01B0\u1EDDi \u1EDF c\xE1c l\u1EDBpZkh\xE1c nhau.',
  nguon: "https://threejs.org/examples/#webgl_camera"
}, {
  id: "tai-hien-lich-su-25d",
  ten: "T\xE1i hi\u1EC7n l\u1ECBch s\u1EED 2.5D",
  kieuVe: "lich-su",
  nen: "#e8dcc5",
  muc: "#40372e",
  nhan: "L\u1EDBp c\u1EA3nh \xB7 T\xE1i hi\u1EC7n",
  phuHop: "T\xE1i hi\u1EC7n s\u1EF1 ki\u1EC7n b\u1EB1ng c\xE1c l\u1EDBp nh\xE2n v\u1EADt, ki\u1EBFn tr\xFAc v\xE0 \u0111\u1EA1o c\u1EE5 theo b\u1ED1i c\u1EA3nh l\u1ECBch s\u1EED \u0111\xE3 n\xEAu.",
  moTa: "C\xE1c l\u1EDBp ph\u1EB3ng \u0111\u1EB7t trong kh\xF4ng gian, camera \u0111i nh\u1EB9 gi\u1EEFa ti\u1EC1n c\u1EA3nh v\xE0 h\u1EADu c\u1EA3nh.",
  yeuCau: 'D\u1EF1ng \xEDt nh\u1EA5t ba l\u1EDBpZ: ki\u1EBFn tr\xFAc/h\u1EADu c\u1EA3nh, nh\xE2n v\u1EADt/h\xE0nh \u0111\u1ED9ng, ti\u1EC1n c\u1EA3nh c\xF3 ngh\u0129a. H\xECnh ph\u1EB3ng c\xF3 chi\u1EC1u s\xE2u m\u1ECFng, kh\xF4ng t\u1EF1 l\u1EA5y h\xECnh ch\u1EE5p ngo\xE0i. D\xF9ng nhanVatMauSan kieu:"vector" khi c\xF3 ng\u01B0\u1EDDi; th\xEAm trang ph\u1EE5c \u0111\xFAng l\u1EDDi. Camera thay v\u1ECB tr\xED nh\u1EB9 t\u1EA1o parallax, kh\xF4ng xoay l\u1ED9 c\u1EA1nh c\xE1c h\xECnh. Kh\xF4ng b\u1ECBa \u0111\u1ECBa gi\u1EDBi/trang ph\u1EE5c/s\u1EF1 ki\u1EC7n ho\u1EB7c nh\u1EADn t\xE1i t\u1EA1o kh\u1EA3o c\u1ED5 ch\xEDnh x\xE1c.',
  nguon: "https://threejs.org/examples/#webgl_camera"
}, {
  id: "nguoi-que-hanh-dong",
  ten: "Ng\u01B0\u1EDDi que h\xE0nh \u0111\u1ED9ng li\xEAn t\u1EE5c",
  kieuVe: "hanh-dong",
  nen: "#e9eef5",
  muc: "#17263d",
  nhan: "Li\xEAn \u0111\u1ED9ng \xB7 V\u1EC7t chuy\u1EC3n \u0111\u1ED9ng",
  phuHop: "Chuy\u1EC7n h\xE0nh \u0111\u1ED9ng, th\u1EC3 thao v\xE0 chu\u1ED7i \u0111\u1ED9ng t\xE1c li\xEAn t\u1EE5c c\u1EE7a ng\u01B0\u1EDDi que.",
  moTa: "Kh\u1EDBp ng\u01B0\u1EDDi que gi\u1EEF li\xEAn t\u1EE5c, v\u1EC7t t\u01B0 th\u1EBF ng\u1EAFn t\u1EEB ch\xEDnh khung \u0111\xE3 d\u1EF1ng l\xE0m r\xF5 chuy\u1EC3n \u0111\u1ED9ng.",
  yeuCau: 'D\xF9ng nhanVatMauSan; li\xEAn t\u1EE5c v\u1ECB tr\xED v\xE0 g\xF3c kh\u1EDBp theo mocCau, c\xF3 l\u1EA5y \u0111\xE0\u2013h\xE0nh \u0111\u1ED9ng\u2013ti\u1EBFp \u0111\u1EA5t. Kh\xF4ng ch\u1EC9 tr\u01B0\u1EE3t t\u01B0 th\u1EBF \u0111\u1EE9ng. G\u1ECDi tuThe:"tu-do" khi nh\u1EA3y/c\xFAi, kh\xF3a ch\xE2nDen khi ch\u1EA1m \u0111\u1EA5t. App l\u1EA5y v\u1EC7t t\u1EEB khung th\u1EADt \u0111\xE3 d\u1EF1ng, kh\xF4ng t\u1EF1 v\u1EBD b\xF3ng ng\u01B0\u1EDDi c\u1ED1 \u0111\u1ECBnh; kh\xF4ng h\u1EE9a v\u1EADt l\xFD/collision t\u1EF1 \u0111\u1ED9ng.',
  nguon: "https://threejs.org/examples/#webgl_animation_skinning_additive_blending"
}, {
  id: "hinh-hoc-bien-doi",
  ten: "H\xECnh h\u1ECDc bi\u1EBFn \u0111\u1ED5i li\xEAn t\u1EE5c",
  kieuVe: "bien-doi",
  nen: "#171e37",
  muc: "#f0f4ff",
  nhan: "Bi\u1EBFn \u0111\u1ED5i \xB7 \u0110\u01B0\u1EDDng h\xECnh",
  phuHop: "Gi\u1EA3i th\xEDch h\xECnh h\u1ECDc, quan h\u1EC7 h\xECnh v\xE0 bi\u1EBFn \u0111\u1ED5i gi\u1EEFa c\xE1c \u0111\u01B0\u1EDDng bao k\xEDn.",
  moTa: "\u0110\u01B0\u1EDDng bao chuy\u1EC3n li\u1EC1n m\u1EA1ch t\u1EEB h\xECnh n\xE0y sang h\xECnh kh\xE1c, gi\u1EEF r\xF5 m\xE0u v\xE0 \u0111\u01B0\u1EDDng n\xE9t.",
  yeuCau: "B\u1EAFt bu\u1ED9c d\xF9ng bienHinhMauSan({tu:[[x,y],...],den:[[x,y],...],p,mau,id}). Hai \u0111\u01B0\u1EDDng bao k\xEDn3..48\u0111i\u1EC3m kh\xF4ng t\u1EF1 c\u1EAFt; p theo l\u1EDDi. Flubber c\xE2n s\u1ED1 \u0111i\u1EC3m v\xE0 n\u1ED9i suy, kh\xF4ng \u0111\u1ED5i opacity hai h\xECnh \u0111\u1EC3 gi\u1EA3 morph. Ch\u1EC9 minh h\u1ECDa h\xECnh h\u1ECDc/\u1EA9n d\u1EE5, kh\xF4ng g\u1ECDi l\xE0 b\u1EA3o to\xE0n di\u1EC7n t\xEDch hay ph\xE9p ch\u1EE9ng minh to\xE1n n\u1EBFu l\u1EDDi kh\xF4ng c\xF3.",
  nguon: "https://github.com/veltman/flubber"
}, {
  id: "ban-do-thoi-gian",
  ten: "B\u1EA3n \u0111\u1ED3 di\u1EC5n bi\u1EBFn theo th\u1EDDi gian",
  kieuVe: "ban-do",
  nen: "#e8eef0",
  muc: "#284957",
  nhan: "\u0110\u1ECBa l\xFD \xB7 Di\u1EC5n bi\u1EBFn",
  phuHop: "Di\u1EC5n bi\u1EBFn \u0111\u1ECBa l\xFD, h\xE0nh tr\xECnh ho\u1EB7c v\xF9ng \u0111\u01B0\u1EE3c nh\u1EAFc t\u1EDBi theo c\xE1c m\u1ED1c th\u1EDDi gian trong l\u1EDDi.",
  moTa: "B\u1EA3n \u0111\u1ED3 ph\u1EB3ng c\xF3 v\xF9ng nh\u1EA5n v\xE0 tuy\u1EBFn \u0111\u01B0\u1EDDng thay \u0111\u1ED5i theo c\xE1c m\u1ED1c c\u1EE7a c\xE2u chuy\u1EC7n.",
  yeuCau: 'G\u1ECDi banDoMauSan({tam:[kinhDo,viDo],tuyen:[[kinhDo,viDo],...],p,vung:[{ma:"704",mau:"#db805b"}]}), ma l\xE0 m\xE3 qu\u1ED1c giaISO numeric3ch\u1EEF s\u1ED1. Ch\u1EC9 nh\u1EA5n v\xF9ng/di chuy\u1EC3n \u0111\xFAng l\u1EDDi. Ngu\u1ED3n110ml\xE0 \u0111\u01B0\u1EDDng bi\xEAn hi\u1EC7n \u0111\u1EA1i kh\xE1i qu\xE1t, KH\xD4NG nh\u1EADn \u0111\xF3 l\xE0 bi\xEAn gi\u1EDBi l\u1ECBch s\u1EED. V\u1EDBi l\u1ECBch s\u1EED ch\u1EC9 d\xF9ng n\u1EC1n \u0111\u1EA5t li\u1EC1n(tatBienGioi:true), tuy\u1EBFn/\u0111i\u1EC3m theo l\u1EDDi; kh\xF4ng t\u1EF1 v\u1EBD l\xE3nh th\u1ED5 c\u1ED5 khi thi\u1EBFu d\u1EEF li\u1EC7u.',
  nguon: "https://github.com/topojson/world-atlas"
}, {
  id: "cay-dien-bien",
  ten: "C\xE2y di\u1EC5n bi\u1EBFn nhi\u1EC1u nh\xE1nh",
  kieuVe: "cay",
  nen: "#f1f4ea",
  muc: "#2d4852",
  nhan: "Quan h\u1EC7 \xB7 Nh\xE1nh l\u1EF1a ch\u1ECDn",
  phuHop: "L\u1EF1a ch\u1ECDn, ph\u1EA3 h\u1EC7, quan h\u1EC7 ph\u1EE5 thu\u1ED9c v\xE0 c\xE1c kh\u1EA3 n\u0103ng \u0111\u01B0\u1EE3c n\xEAu trong k\u1ECBch b\u1EA3n.",
  moTa: "S\u01A1 \u0111\u1ED3 c\xE2y th\u1EC3 hi\u1EC7n quan h\u1EC7 cha con; t\u1EEBng nh\xE1nh m\u1EDF ra v\xE0 \u0111\u01B0\u1EE3c t\xF4 r\xF5 theo di\u1EC5n bi\u1EBFn.",
  yeuCau: 'B\u1EAFt bu\u1ED9c d\xF9ng cayMauSan({nut:[{id:"goc",cha:null},{id:"a",cha:"goc"},...],chon:"a",p}). T\u1ED1i \u0111a24n\xFAt, m\u1ED9t g\u1ED1c, kh\xF4ng chu tr\xECnh. Nh\xE1nh ch\u1EC9 t\u1EEB quan h\u1EC7 th\u1EADt trong l\u1EDDi, p m\u1EDF theo th\u1EE9 t\u1EF1; chon l\xE0 n\xFAt \u0111ang \u0111\u01B0\u1EE3c n\xF3i. Kh\xF4ng b\u1ECBa h\u1EADu qu\u1EA3/l\u1EF1a ch\u1ECDn, kh\xF4ng g\u1ECDi \u0111\xE2y l\xE0 d\u1EF1 b\xE1o. L\u01B0\u1EE3c \u0111\u1ED3 kh\xF4ng kh\xF3a v\xE0o \u0111\xFAng c\xE2y c\u1EE7a v\xED d\u1EE5.',
  nguon: "https://github.com/d3/d3-hierarchy"
}];
export const timMauYoutube = (id?: any) => CAC_MAU_YOUTUBE.find((m?: any) => m.id === id);
function apSanKhauMauYoutube(raw?: any, m?: any) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return;
  const r = raw,
    s = r.sanKhau && typeof r.sanKhau === "object" && !Array.isArray(r.sanKhau) ? r.sanKhau : {};
  const mt = s.myThuat && typeof s.myThuat === "object" && !Array.isArray(s.myThuat) ? s.myThuat : {};
  r.sanKhau = {
    ...s,
    nen: m.nen,
    san: m.nen,
    denChinh: s.denChinh ?? "#fff6e8",
    denVien: s.denVien ?? "#dbe9ff",
    cuongDo: s.cuongDo ?? 2,
    myThuat: {
      ...mt,
      phienBan: 1,
      nenPhu: m.nen,
      boCuc: "chu-tren",
      hienSan: false,
      suong: false,
      viTriDen: mt.viTriDen ?? [-3, 8, 5],
      denNen: mt.denNen ?? 1
    }
  };
}
export const laMauYoutube3D = (m?: any) => ["khoi", "dang-cu", "lich-su"].includes(m.kieuVe);
export const huongDanMauYoutube = (m?: any) => `M\u1EAAU ${m.ten}: ${m.yeuCau}
Gi\u1EEF ng\xF4n ng\u1EEF h\xECnh v\xE0 cast xuy\xEAn to\xE0n b\xE0i; l\u1EDDi quy\u1EBFt \u0111\u1ECBnh nh\xE2n v\u1EADt/\u0111\u1EA1o c\u1EE5/di\u1EC5n bi\u1EBFn. M\u1ED9t gi\u1ECDng k\u1EC3, kh\xF4ng nh\xE9p mi\u1EC7ng. Kh\xF4ng th\xEAm s\u1EF1 ki\u1EC7n ho\u1EB7c d\u1EEF ki\u1EC7n. ${laMauYoutube3D(m) ? "H\xECnh c\xF3 chi\u1EC1u s\xE2u theo h\u01B0\u1EDBng d\u1EABn ri\xEAng." : "V\u1EBD tr\xEAnXY,Yh\u01B0\u1EDBng l\xEAn,Zch\u1EC9 ph\xE2n l\u1EDBp; camera ch\xEDnh di\u1EC7n [0,2,12] nh\xECn [0,2,0]."} sanKhau.nen=sanKhau.myThuat.nenPhu="${m.nen}",boCuc="chu-tren",hienSan=false,suong=false. H\xECnh \u0111\xE3 ki\u1EC3m quaAPI2, kh\xF4ng import/URL/DOM/text trong code.`;
const HUONG_DAN_NGUYEN_LIEU_MAU_SAN = `NGUY\xCAN LI\u1EC6U C\xD3 S\u1EB4N, KH\xD4NG VI\u1EBET L\u1EA0I/IMPORT:
nhanVatMauSan CH\u1EC8 V\u1EBC NG\u01AF\u1EDCI hai tay/hai ch\xE2n, KH\xD4NG d\xF9ng cho ng\u1EF1a/th\xFA v\u1EADt; ch\u1EE7 th\u1EC3 kh\xE1c t\u1EF1 v\u1EBD b\u1EB1ng APIh\xECnh h\u1ECDc. Kh\xF4ng \u0111\u1ED5i th\xFA th\xE0nh ng\u01B0\u1EDDi ch\u1EC9 b\u1EB1ng id/m\xE0u \xE1o.
nhanVatMauSan(o) tr\u1EA3 m\u1EA3ng vat; th\xF4ng s\u1ED1 gi\u1ED1ng nguoiQueDienAnh, c\xF3 kieu paint|khoi|cam-xuc|vector|muc. Gi\u1EEF id/mauAo/co cho c\xF9ng vai. khopNguoiQueDienAnh(o) cho \u0111i\u1EC3m tay/ch\xE2n th\u1EADt; nhatDaoCuDienAnh/traoDaoCuDienAnh d\xF9ng ti\u1EBFp khi c\u1EA7n ti\u1EBFp x\xFAc.
diaCauMauSan(o),banDoMauSan(o) tr\u1EA3 m\u1EA3ng vat; tam:[kinhDo,viDo],tuyen:2..12\u0111i\u1EC3m lon/lat,p:0..1, vung:[{ma:ISO numeric,mau}],tatBienGioi:boolean. \u0110\u1EA5t li\u1EC1n/b\u1EA3n \u0111\u1ED3 l\xE0 d\u1EEF li\u1EC7u c\xF3 s\u1EB5n, kh\xF4ng v\u1EBD l\u1EA1i. B\u1ECFtuyen n\u1EBFu kh\xF4ng c\xF3 h\xE0nh tr\xECnh. tam kh\xF4ng l\xE0m \u0111\u1ED5i t\u1ECDa \u0111\u1ED9 \u0111\u1ECBa l\xFD.
Gi\u1EEF tam C\u1ED0 \u0110\u1ECANH trong m\u1ED7i c\u1EA3nh, kh\xF4ng n\u1ED9i suy tam t\u1EEBt/k v\xEC s\u1EBD t\u1EA1o h\xE0ng ngh\xECn h\xECnh h\u1ECDc m\u1EDBi v\u01B0\u1EE3t gi\u1EDBi h\u1EA1n1800. Cho p ch\u1EA1y \u0111\u1EC3 tuy\u1EBFn/\u0111i\u1EC3m ti\u1EBFn t\u1EDBi \u0111\xEDch, ho\u1EB7c \u0111\u1ED5i t\xE2m gi\u1EEFa hai c\u1EA3nh.
cayMauSan({nut:[{id,cha}],chon,p,rong:6,cao:3.4}) tr\u1EA3 {vat,diem:{id:[x,y,z]}}; b\u1ED1 tr\xEDD3t\u1EF1 \u0111\u1ED9ng, m\u1ED9t g\u1ED1c, t\u1ED1i \u0111a24n\xFAt. id ng\u1EAFn b\u1EB1ng ch\u1EEF/s\u1ED1/g\u1EA1ch. cha=null \u1EDF g\u1ED1c.
bieuDoMauSan({giaTri:[...],p,kieu:"cot"|"duong",theHien:"so-lieu"|"dinh-tinh"}) tr\u1EA3 {vat,diem:[[x,y,z],...]}; ph\u1EA1m vi d\u1EEF li\u1EC7u chu\u1EA9n h\xF3a chung, gi\u1EEF tr\u1EE5c/v\u1EA1ch0khi c\xF3 \xE2m. Thi\u1EBFu s\u1ED1 th\u1EADt ph\u1EA3i ch\u1ECDn dinh-tinh v\xE0 kh\xF4ng t\u1EF1 \u0111\u1EB7t nh\xE3n s\u1ED1.
dayThuatToanMauSan({thuTu:[0,1,2],chon:0,p}) tr\u1EA3 vat theoID\u1ED5n \u0111\u1ECBnh; thuTu l\xE0 ho\xE1n v\u1ECB0..n-1,t\u1ED1i \u0111a16ph\u1EA7n t\u1EED. Khi \u0111\u1ED5i ch\u1ED7 h\xE3y n\u1ED9i suy v\u1ECB tr\xED t\u1EEB thuTu tr\u01B0\u1EDBc t\u1EDBi sau ho\u1EB7c d\xF9ng tuThuTu:[...] c\xF9ngp.
sanChienThuatMauSan({cauThu:[{id,doi:0|1,x,y}],bong:[x,y],tuyen:[[x,y],...],p}) tr\u1EA3 vat, t\u1ED1i \u0111a22c\u1EA7u th\u1EE7, t\u1ECDa \u0111\u1ED9x=-3..3,y=0..4. Tuy\u1EBFn l\xE0m b\xF3ng \u0111i theo khi c\xF3tuyen.
bienHinhMauSan({id,tu:[[x,y],...],den:[[x,y],...],p,mau:"#RRGGBB"}) tr\u1EA3 m\u1ED9t vat \u0111\u01B0\u1EDDng baoextrude, d\xF9ng tr\u1EF1c ti\u1EBFpvat.push(bienHinhMauSan(...)).
vachDoMauSan({id,x,y:0,cao,mau}) tr\u1EA3 m\u1EA3ng vat v\u1EA1ch \u0111o b\xE1m ch\u1EE7 th\u1EC3; kh\xF4ng t\u1EF1 th\xEAm s\u1ED1. vungSoi({x,y,banKinh:1}) tr\u1EA3 m\u1ED9t v\u1EADt ch\u1EC9 \u0111i\u1EC3m; \u0111\u1EA9y v\xE0o vat \u0111\u1EC3 b\u1ED9 v\u1EBD t\u1EA1o v\xF9ng soi.
M\u1ED7i helper t\xEDnh tr\u1EF1c ti\u1EBFp t\u1EEB tham s\u1ED1, kh\xF4ng tr\u1EA1ng th\xE1i t\xEDch l\u0169y. Gi\u1EDBi h\u1EA1n180v\u1EADt v\xE080\u0111i\u1EC3m/h\xECnh v\u1EABn \xE1p d\u1EE5ng. Kh\xF4ng d\xF9ng nhi\u1EC1u b\u1EA3n \u0111\u1ED3/c\xE2y l\u1EDBn trong c\xF9ng m\u1ED9t khung. C\xE1c nguy\xEAn li\u1EC7u ch\u1EC9 b\u1ED1 tr\xED/v\u1EBD, AI v\u1EABn ch\u1ECDn n\u1ED9i dung v\xE0 th\u1EDDi \u0111i\u1EC3m t\u1EEB mocCau.`;
const THU_VIEN_NHAN_VAT_MAU_SAN = `
function nhanVatMauSan(o){
 const kieu=o.kieu||__kieuMauSan,vat=nguoiQueDienAnh(o),id='dv-'+o.id,co=o.co===undefined?1:o.co,dau=khopNguoiQueDienAnh(o).dau;
 return vat.map(v=>{v={...v,viTri:v.viTri&&v.viTri.slice(),tiLe:v.tiLe&&v.tiLe.slice(),vatLieu:{...v.vatLieu}};
 const ten=v.id.slice(id.length),mat=/-(mat-|dong-tu-|may-|mieng)/.test(ten);
 if(kieu==='paint'){if(ten==='-dau')v.vatLieu.mau='#fffdf5';if(mat)v.vatLieu.mau=ten.includes('dong-tu')?'#fffdf5':'#24313d';if(ten.includes('bong'))v.mo=0;}
 if(kieu==='cam-xuc'&&(ten==='-dau'||mat)){v.viTri=v.viTri.map((n,i)=>i<2?dau[i]+(n-dau[i])*1.35:n);if(v.tiLe){v.tiLe[0]*=1.35;v.tiLe[1]*=1.35;}}
 if(kieu==='khoi'){if(v.hinh==='sphere'&&!mat&&!ten.includes('bong'))v.tiLe[2]=(ten==='-dau'?.56:.12)*co;if(mat)v.viTri[2]=dau[2]+.6*co;if(ten==='-than')v.thamSo=[.32];}
 if(kieu==='muc'&&!mat)v.vatLieu.mau=ten==='-than'?(o.mauAo||'#47505d'):'#19212e';
 return v;});
}`;
export function kiemDuLieuMauYoutube(data?: any, m?: any) {
  var _a;
  if (!((_a = data.sanKhau) == null ? void 0 : _a.myThuat) || data.sanKhau.myThuat.boCuc !== "chu-tren" || data.sanKhau.myThuat.hienSan || data.sanKhau.myThuat.suong) throw new Error("M\u1EABu c\u1EA7n boCuc chu-tren, kh\xF4ng s\xE0n ho\u1EB7c s\u01B0\u01A1ng; gi\u1EEF c\u1EA5u h\xECnh trong ch\u1EC9 d\u1EABn.");
  const co = (kiem?: any) => data.canh.some((c?: any) => c.khung.some((k?: any) => k.vat.some(kiem)));
  const can = {
    "dia-cau": "ms-dia-cau-dat-",
    "ban-do": "ms-ban-do-dat-",
    cay: "ms-cay-nut-",
    "bien-doi": "ms-bien-hinh-",
    "chien-thuat": "ms-san-cau-thu-",
    "thuat-toan": "ms-thuat-toan-",
    "bieu-do": "ms-bieu-do-",
    "kich-thuoc": "ms-vach-do-",
    "cau-do": "ms-vung-soi"
  };
  const dau = can[m.kieuVe];
  if (dau && !co((v?: any) => {
    var _a2;
    return !!((_a2 = v.ma) == null ? void 0 : _a2.startsWith(dau));
  })) throw new Error(`M\u1EABu ${m.ten} c\u1EA7n nguy\xEAn li\u1EC7u ${dau} \u0111\xE3 cung c\u1EA5p, kh\xF4ng t\u1EF1 v\u1EBD l\u1EA1i ch\u1EE9c n\u0103ng c\xF3 s\u1EB5n.`);
  if (["paint", "khoi", "cam-xuc", "vector", "nhat-ky", "hanh-dong", "bieu-do", "dang-cu"].includes(m.kieuVe) && !co((v?: any) => {
    var _a2;
    return !!((_a2 = v.ma) == null ? void 0 : _a2.startsWith("dv-")) && v.ma.endsWith("-dau");
  })) throw new Error(`M\u1EABu ${m.ten} c\u1EA7n nh\xE2n v\u1EADt t\u1EEB nhanVatMauSan.`);
}
