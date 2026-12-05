const KIEU_BIEN_TAP = ["chu-nhip", "trang-bao", "tim-kiem", "quet-truoc-sau", "nhat-ky-anh", "dai-phim", "hai-tuyen", "hanh-trinh", "phong-canh", "dung-hinh"];
export const laKieuBienTap = (k?: any) => KIEU_BIEN_TAP.includes(k);
export const LOI_KE_BIEN_TAP = 'Video m\u1ED9t gi\u1ECDng k\u1EC3, kh\xF4ng nh\xE9p mi\u1EC7ng ho\u1EB7c \u0111\u1ED1i tho\u1EA1i nhi\u1EC1u gi\u1ECDng. App bi\xEAn t\u1EADp h\xECnh v\xE0 ch\u1EEF tr\xEDch nguy\xEAn l\u1EDDi theo m\u1ED1c c\xE2u/c\u1EE5m, kh\xF4ng c\u0103n ch\xEDnh x\xE1c t\u1EEBng t\u1EEB. Code ch\u1EC9 d\u1EF1ng minh h\u1ECDa b\u1EB1ng h\xECnh h\u1ECDc API2, kh\xF4ng vi\u1EBFt ch\u1EEF, khung giao di\u1EC7n, s\u1ED1 gi\u1EA3 ho\u1EB7c t\u1EA3i t\xE0i nguy\xEAn. Gi\u1EEF c\xF9ng nh\xE2n v\u1EADt/v\u1EADt v\xE0 quan h\u1EC7 qua c\xE1c c\xE2u li\xEAn quan; h\xE0nh \u0111\u1ED9ng ph\u1EA3i b\xE1m n\u1ED9i dung. D\xF9ng sanKhau.myThuat.boCuc="chu-tren", hienSan=false, suong=false, nenPhu c\xF9ng nen s\xE1ng. Camera g\u1EA7n ch\xEDnh di\u1EC7n; ch\u1EE7 th\u1EC3 ch\xEDnh \u0111\u1EE7 l\u1EDBn. Kh\xF4ng t\u1EA1o k\u1EBFt qu\u1EA3 t\xECm ki\u1EBFm, s\u1EF1 ki\u1EC7n, s\u1ED1 li\u1EC7u ho\u1EB7c k\u1EBFt lu\u1EADn ngo\xE0i k\u1ECBch b\u1EA3n.';
export const CAC_MAU_BIEN_TAP = [{
  id: "chu-dan-nhip",
  ten: "M\u1EABu 36: Ch\u1EEF d\u1EABn nh\u1ECBp",
  tenNgan: "M\u1EABu 36 \xB7 Ch\u1EEF d\u1EABn nh\u1ECBp",
  kieu: "chu-nhip",
  phuHop: "K\u1EC3 chuy\u1EC7n ng\u1EAFn, quan \u0111i\u1EC3m v\xE0 th\xF4ng \u0111i\u1EC7p c\u1EA7n nh\u1EA5n l\u1EDDi b\u1EB1ng ch\u1EEF l\u1EDBn c\xF9ng h\xECnh minh h\u1ECDa.",
  moTa: "C\u1EE5m ch\u1EEF l\u1EDBn ti\u1EBFn v\xE0o theo nh\u1ECBp l\u1EDDi; b\u1ED1 c\u1EE5c ch\u1EEF v\xE0 h\xECnh \u0111\u1ED5i vai qua t\u1EEBng c\xE2u, gi\u1EEF d\u01B0 \xE2m c\u1EE5m tr\u01B0\u1EDBc.",
  diemNhan: "Ch\u1EEF t\u1EA1o nh\u1ECBp k\u1EC3",
  nen: "#f7efe4",
  mauNhan: "#ba492d",
  yeuCau: "App d\u1EF1ng ch\u1EEF l\u1EDBn t\u1EEB l\u1EDDi k\u1EC3 v\xE0 lu\xE2n phi\xEAn v\u1ECB tr\xED ch\u1EEF\u2013h\xECnh khi sang c\xE2u. H\xECnh l\xE0 m\u1ED9t t\xECnh hu\u1ED1ng ho\u1EB7c h\xE0nh \u0111\u1ED9ng h\u1ED7 tr\u1EE3 \u0111\xFAng c\u1EE5m l\u1EDDi, kh\xF4ng ch\u1EC9 bi\u1EC3u t\u01B0\u1EE3ng trang tr\xED. Gi\u1EEF ch\u1EE7 th\u1EC3 n\u1EB1m g\u1ECDn, kh\xF4ng t\u1EF1 t\u1EA1o typography b\u1EB1ng geometry. Kh\xF4ng t\u1EF1 c\u1EAFt l\u1EDDi ho\u1EB7c th\xEAm kh\u1EA9u hi\u1EC7u.",
  nguon: "https://www.capcut.com/template-detail/typography/7512956258341653813"
}, {
  id: "trang-bao-chuyen-dong",
  ten: "M\u1EABu 37: Trang b\xE1o chuy\u1EC3n \u0111\u1ED9ng",
  tenNgan: "M\u1EABu 37 \xB7 Trang b\xE1o",
  kieu: "trang-bao",
  phuHop: "K\u1EC3 s\u1EF1 ki\u1EC7n, chuy\u1EC7n \u0111\u1EDDi s\u1ED1ng, l\u1ECBch s\u1EED ho\u1EB7c n\u1ED9i dung c\xF3 l\u1EDDi d\u1EABn m\u1EA1nh v\xE0 c\xE1c chi ti\u1EBFt c\u1EA7n gi\u1EEF l\u1EA1i.",
  moTa: "T\u1EEBng c\xE2u m\u1EDF m\u1ED9t trang bi\xEAn t\u1EADp: ch\u1EEF l\u1EDBn, h\xECnh ch\xEDnh v\xE0 c\u1ED9t tr\xEDch l\u1EDDi c\u0169 c\xF9ng nh\u1ECBp chuy\u1EC3n trang.",
  diemNhan: "Ti\xEAu \u0111\u1EC1 & c\u1ED9t chuy\u1EC7n",
  nen: "#f1eddf",
  mauNhan: "#934438",
  yeuCau: "App l\u1EA5y c\u1EE5m l\u1EDDi hi\u1EC7n h\xE0nh l\xE0m ch\u1EEF l\u1EDBn tr\xEAn trang, c\xE2u \u0111\xE3 k\u1EC3 th\xE0nh c\u1ED9t tr\xEDch l\u1EDDi v\xE0 chuy\u1EC3n trang theo m\u1ED1c c\xE2u. Code ch\u1EC9 v\u1EBD t\xECnh hu\u1ED1ng ch\xEDnh c\xF3 di\u1EC5n bi\u1EBFn \u0111\u1EA7u\u2013gi\u1EEFa\u2013cu\u1ED1i; kh\xF4ng d\u1EF1ng b\xE1o, ch\u1EEF, ng\xE0y xu\u1EA5t b\u1EA3n, ngu\u1ED3n tin ho\u1EB7c khung \u1EA3nh gi\u1EA3. Kh\xF4ng bi\u1EBFn nh\u1EADn x\xE9t trong l\u1EDDi th\xE0nh tin \u0111\xE3 \u0111\u01B0\u1EE3c x\xE1c th\u1EF1c.",
  nguon: "https://www.capcut.com/template-detail/newspaper-edit/7508389402293357877"
}, {
  id: "tim-kiem-he-mo",
  ten: "M\u1EABu 38: T\xECm ki\u1EBFm h\xE9 m\u1EDF",
  tenNgan: "M\u1EABu 38 \xB7 T\xECm ki\u1EBFm",
  kieu: "tim-kiem",
  phuHop: "C\xE2u h\u1ECFi t\xF2 m\xF2, kh\xE1m ph\xE1 m\u1ED9t c\xE2u chuy\u1EC7n, gi\u1EA3i \u0111\xE1p ho\u1EB7c m\u1EDF t\u1EEBng chi ti\u1EBFt theo l\u1EDDi d\u1EABn.",
  moTa: "L\u1EDDi k\u1EC3 \u0111i v\xE0o m\u1ED9t thanh t\xECm \xFD; m\xE0n che m\u1EDF xu\u1ED1ng \u0111\u1EC3 h\xE9 l\u1ED9 t\xECnh hu\u1ED1ng v\xE0 ti\u1EBFp n\u1ED1i c\xE2u chuy\u1EC7n.",
  diemNhan: "G\xF5 l\u1EDDi & h\xE9 l\u1ED9",
  nen: "#edf3f1",
  mauNhan: "#247a69",
  yeuCau: "App d\xF9ng c\xE2u l\u1EDDi k\u1EC3 trong thanh tr\xEDch l\u1EDDi, sau \u0111\xF3 m\u1EDF m\xE0n che \u0111\u1EC3 l\u1ED9 minh h\u1ECDa. \u0110\xE2y l\xE0 ng\xF4n ng\u1EEF d\u1EF1ng video, kh\xF4ng tra web ho\u1EB7c m\xF4 ph\u1ECFng k\u1EBFt qu\u1EA3 Google. Kh\xF4ng t\u1EF1 t\u1EA1o URL, danh s\xE1ch k\u1EBFt qu\u1EA3, l\u01B0\u1EE3t xem hay ph\u1EA3n h\u1ED3i. Code d\u1EF1ng h\xECnh/t\xECnh hu\u1ED1ng \u0111\u1EA7y \u0111\u1EE7 t\u1EEB \u0111\u1EA7u c\u1EA3nh, kh\xF4ng t\u1EF1 th\xEAm m\xE0n che hay thanh g\xF5.",
  nguon: "https://www.capcut.com/template-detail/google-search/7375195057487465744"
}, {
  id: "quet-truoc-sau",
  ten: "M\u1EABu 39: Qu\xE9t tr\u01B0\u1EDBc v\xE0 sau",
  tenNgan: "M\u1EABu 39 \xB7 Tr\u01B0\u1EDBc v\xE0 sau",
  kieu: "quet-truoc-sau",
  phuHop: "K\u1EC3 s\u1EF1 thay \u0111\u1ED5i, bi\u1EBFn \u0111\u1ED5i m\u1ED9t \u0111\u1ED3 v\u1EADt, ti\u1EBFn tri\u1EC3n c\u1EE7a t\xECnh hu\u1ED1ng ho\u1EB7c qu\xE1 tr\xECnh c\xF3 tr\u1EA1ng th\xE1i \u0111\u1EA7u r\xF5 r\xE0ng.",
  moTa: "Khung \u0111\u1EA7u c\xE2u \u0111\u01B0\u1EE3c gi\u1EEF l\u1EA1i; m\u1ED9t v\u1EA1ch qu\xE9t l\u1EA7n l\u01B0\u1EE3t h\xE9 l\u1ED9 tr\u1EA1ng th\xE1i \u0111ang di\u1EC5n bi\u1EBFn tr\xEAn c\xF9ng v\xF9ng h\xECnh.",
  diemNhan: "Hai tr\u1EA1ng th\xE1i c\xF9ng khung",
  nen: "#eaf0f9",
  mauNhan: "#42688d",
  yeuCau: "App gi\u1EEF h\xECnh \u0111\u1EA7u c\xE2u, qu\xE9t sang h\xECnh hi\u1EC7n h\xE0nh, kh\xF4ng t\u1EF1 t\u1EA1o d\u1EEF ki\u1EC7n tr\u01B0\u1EDBc\u2013sau. Code c\u1EA7n c\xF3 thay \u0111\u1ED5i th\u1EF1c theo mocCau: g\u1EA5p/m\u1EDF/l\u1EAFp gh\xE9p/di chuy\u1EC3n ph\xF9 h\u1EE3p l\u1EDDi, b\u1ED1 tr\xED \u0111\u1EA7u c\xE2u r\xF5 r\xE0ng v\xE0 gi\u1EEF camera \u1ED5n \u0111\u1ECBnh. Kh\xF4ng d\xF9ng m\xE0u kh\xE1c l\xE0m thay \u0111\u1ED5i duy nh\u1EA5t, kh\xF4ng t\u1EF1 d\u1EF1ng hai b\u1EA3ng so s\xE1nh ho\u1EB7c v\u1EA1ch qu\xE9t.",
  nguon: "https://www.capcut.com/template-detail/Before-after/7596906218048720145"
}, {
  id: "nhat-ky-anh",
  ten: "M\u1EABu 40: Nh\u1EADt k\xFD \u1EA3nh",
  tenNgan: "M\u1EABu 40 \xB7 Nh\u1EADt k\xFD \u1EA3nh",
  kieu: "nhat-ky-anh",
  phuHop: "H\u1ED3i \u1EE9c, chuy\u1EC7n \u0111\u1EDDi th\u01B0\u1EDDng, h\xE0nh tr\xECnh c\xE1 nh\xE2n v\xE0 truy\u1EC7n ng\u1EAFn c\u1EA7n l\u01B0u l\u1EA1i kho\u1EA3nh kh\u1EAFc \u0111\xE3 k\u1EC3.",
  moTa: "Minh h\u1ECDa hi\u1EC7n h\xE0nh s\u1ED1ng trong khung \u1EA3nh; \u1EA3nh c\xE2u tr\u01B0\u1EDBc \u0111\xF3ng b\u0103ng, ch\u1ED3ng l\u1EC7ch nh\u01B0 trang nh\u1EADt k\xFD.",
  diemNhan: "Kho\u1EA3nh kh\u1EAFc & k\xFD \u1EE9c",
  nen: "#eee3d5",
  mauNhan: "#906346",
  yeuCau: "App t\u1EA1o khung \u1EA3nh t\u1EEB h\xECnh code v\xE0 gi\u1EEF t\u1ED1i \u0111a m\u1ED9t \u1EA3nh c\xE2u tr\u01B0\u1EDBc; kh\xF4ng y\xEAu c\u1EA7u \u1EA3nh/footage ng\u01B0\u1EDDi d\xF9ng v\xE0 kh\xF4ng l\u1EA5y \u1EA3nh m\u1EA1ng. Code d\u1EF1ng nh\xE2n v\u1EADt/t\xECnh hu\u1ED1ng c\xF3 h\xE0nh \u0111\u1ED9ng, nh\u1EADn di\u1EC7n nh\u1EA5t qu\xE1n; cu\u1ED1i c\xE2u c\xF3 tr\u1EA1ng th\xE1i r\xF5 \u0111\u1EC3 \u1EA3nh l\u01B0u c\xF3 \xFD ngh\u0129a. Kh\xF4ng t\u1EF1 v\u1EBD Polaroid/trang s\xE1ch/b\u0103ng d\xEDnh ho\u1EB7c b\u1ECBa ng\xE0y th\xE1ng, \u0111\u1ECBa \u0111i\u1EC3m.",
  nguon: "https://www.capcut.com/template-detail/Polaroid/7498949688238951733"
}, {
  id: "dai-phim-ke-chuyen",
  ten: "M\u1EABu 41: D\u1EA3i phim k\u1EC3 chuy\u1EC7n",
  tenNgan: "M\u1EABu 41 \xB7 D\u1EA3i phim",
  kieu: "dai-phim",
  phuHop: "H\u1ED3i t\u01B0\u1EDFng, t\xF3m l\u01B0\u1EE3c di\u1EC5n bi\u1EBFn, chuy\u1EC7n c\xF3 c\xE1c kho\u1EA3nh kh\u1EAFc n\u1ED1i nhau v\xE0 phong c\xE1ch \u0111i\u1EC7n \u1EA3nh nh\u1EB9.",
  moTa: "Khung hi\u1EC7n h\xE0nh chi\u1EBFm ph\u1EA7n ch\xEDnh; t\u1ED1i \u0111a hai h\xECnh cu\u1ED1i c\xE2u \u0111\xE3 k\u1EC3 n\u1EB1m tr\xEAn d\u1EA3i phim b\xEAn c\u1EA1nh.",
  diemNhan: "Khung phim & di\u1EC5n bi\u1EBFn",
  nen: "#e4e9e7",
  mauNhan: "#455e6b",
  yeuCau: "App \u0111\xF3ng b\u0103ng cu\u1ED1i c\xE2u \u0111\xE3 k\u1EC3 v\xE0 \u0111\u1EB7t v\xE0o d\u1EA3i phim c\u1EA1nh h\xECnh \u0111ang di\u1EC5n bi\u1EBFn. Kh\xF4ng l\u1EA5y footage m\u1EA1ng, kh\xF4ng t\u1EA1o h\xECnh c\u1EE7a c\xE2u ch\u01B0a \u0111\u1ECDc, kh\xF4ng d\u1EF1ng cu\u1ED9n tranh d\xE0i ho\u1EB7c d\u1EA3i phim l\u1EA7n n\u1EEFa trong code. D\xF9ng h\u1EC7 v\u1EADt/camera nh\u1EA5t qu\xE1n v\xE0 tr\u1EA1ng th\xE1i k\u1EBFt c\xE2u r\xF5; h\xE0nh \u0111\u1ED9ng thay \u0111\u1ED5i \xFD ngh\u0129a ch\u1EE9 kh\xF4ng ch\u1EC9 lia m\xE1y.",
  nguon: "https://www.capcut.com/template-detail/film-strip/7392125226353478928"
}, {
  id: "hai-tuyen-song-hanh",
  ten: "M\u1EABu 42: Hai tuy\u1EBFn song h\xE0nh",
  tenNgan: "M\u1EABu 42 \xB7 Hai tuy\u1EBFn",
  kieu: "hai-tuyen",
  phuHop: "Hai g\xF3c nh\xECn n\u1ED1i ti\u1EBFp, chuy\u1EC7n c\xF3 s\u1EF1 \u0111\u1ED1i chi\u1EBFu ho\u1EB7c c\u1EA7n gi\u1EEF t\xECnh hu\u1ED1ng v\u1EEBa k\u1EC3 c\u1EA1nh di\u1EC5n bi\u1EBFn m\u1EDBi.",
  moTa: "M\u1ED9t n\u1EEDa gi\u1EEF c\xE2u v\u1EEBa k\u1EC3, n\u1EEDa c\xF2n l\u1EA1i ti\u1EBFp t\u1EE5c di\u1EC5n bi\u1EBFn; khung hi\u1EC7n h\xE0nh \u0111\u1ED5i b\xEAn qua m\u1ED7i c\xE2u.",
  diemNhan: "Gi\u1EEF \xFD c\u0169, k\u1EC3 \xFD m\u1EDBi",
  nen: "#eaf2f5",
  mauNhan: "#317c77",
  yeuCau: "App gi\u1EEF h\xECnh cu\u1ED1i c\xE2u tr\u01B0\u1EDBc c\u1EA1nh h\xECnh c\xE2u \u0111ang \u0111\u1ECDc v\xE0 \u0111\u1ED5i b\xEAn ho\u1EA1t \u0111\u1ED9ng theo c\xE2u. Hai tuy\u1EBFn l\xE0 c\xE1ch bi\xEAn t\u1EADp, kh\xF4ng kh\u1EB3ng \u0111\u1ECBnh s\u1EF1 ki\u1EC7n x\u1EA3y ra \u0111\u1ED3ng th\u1EDDi, kh\xF4ng t\u1EF1 th\xEAm b\xEAn th\u1EAFng/thua ho\u1EB7c d\u1EEF li\u1EC7u so s\xE1nh. Gi\u1EEF nh\u1EADn di\u1EC7n v\xE0 quan h\u1EC7 th\u1EADt gi\u1EEFa c\xE1c c\xE2u, kh\xF4ng t\u1EF1 chia \u0111\xF4i s\xE2n kh\u1EA5u trong code ho\u1EB7c \u0111\u1ED5i to\xE0n b\u1ED9 nh\xE2n v\u1EADt khi sang c\xE2u.",
  nguon: "https://www.capcut.com/template-detail/split-screen/7447179329760447805"
}, {
  id: "hanh-trinh-diem-dung",
  ten: "M\u1EABu 43: H\xE0nh tr\xECnh \u0111i\u1EC3m d\u1EEBng",
  tenNgan: "M\u1EABu 43 \xB7 H\xE0nh tr\xECnh",
  kieu: "hanh-trinh",
  phuHop: "Chuy\u1EBFn \u0111i, qu\xE1 tr\xECnh tr\u01B0\u1EDFng th\xE0nh, h\xE0nh tr\xECnh kh\xE1m ph\xE1 v\xE0 truy\u1EC7n c\xF3 c\xE1c ch\u1EB7ng n\u1ED1i ti\u1EBFp.",
  moTa: "H\xECnh \u0111ang k\u1EC3 xu\u1EA5t hi\u1EC7n tr\xEAn m\u1ED9t s\u01A1 \u0111\u1ED3 h\xE0nh tr\xECnh; \u0111\u01B0\u1EDDng n\u1ED1i v\xE0 \u0111i\u1EC3m d\u1EEBng l\u01B0u d\u1EA5u c\xE1c ch\u1EB7ng \u0111\xE3 \u0111\u1ECDc.",
  diemNhan: "C\xE1c ch\u1EB7ng c\u1EE7a c\xE2u chuy\u1EC7n",
  nen: "#edf2e7",
  mauNhan: "#3f7a65",
  yeuCau: "App d\u1EF1ng \u0111\u01B0\u1EDDng n\u1ED1i tr\u1EEBu t\u01B0\u1EE3ng theo th\u1EE9 t\u1EF1 c\xE2u, kh\xF4ng ph\u1EA3i b\u1EA3n \u0111\u1ED3 \u0111\u1ECBa l\xFD v\xE0 kh\xF4ng bi\u1EC3u th\u1ECB kho\u1EA3ng c\xE1ch th\u1EADt. Minh h\u1ECDa \u0111\xFAng c\u1EA3nh/t\xECnh hu\u1ED1ng t\u1EEBng ch\u1EB7ng; gi\u1EEF nh\xE2n v\u1EADt v\xE0 \u0111\u1ED3 mang theo nh\u1EA5t qu\xE1n. Kh\xF4ng t\u1EA1o t\u1ECDa \u0111\u1ED9, \u0111\u01B0\u1EDDng \u0111i, c\u1EDD qu\u1ED1c gia, m\u1ED1c th\u1EDDi gian hay \u0111\u1ECBa danh ch\u01B0a c\xF3. Kh\xF4ng t\u1EF1 v\u1EBD \u0111\u01B0\u1EDDng h\xE0nh tr\xECnh l\u1EDBn trong code, kh\xF4ng \u0111\u1ED5i h\u1EC7 v\u1EADt ch\u1EC9 \u0111\u1EC3 chuy\u1EC3n c\u1EA3nh.",
  nguon: "https://www.capcut.com/template-detail/Travel/7401766365419277623"
}, {
  id: "phong-mo-khong-gian",
  ten: "M\u1EABu 44: Ph\xF3ng m\u1EDF kh\xF4ng gian",
  tenNgan: "M\u1EABu 44 \xB7 Ph\xF3ng m\u1EDF",
  kieu: "phong-canh",
  phuHop: "M\u1EDF \u0111i\u1EC1u b\u1EA5t ng\u1EDD, chuy\u1EC3n t\u1EEB chi ti\u1EBFt sang b\u1ED1i c\u1EA3nh v\xE0 k\u1EC3 c\xE1c c\u1EA3nh n\u1ED1i ti\u1EBFp c\xF3 \u0111i\u1EC3m nh\u1EA5n th\u1ECB gi\xE1c.",
  moTa: "To\xE0n h\xECnh m\u1EDF t\u1EEB g\u1EA7n t\u1EDBi r\u1ED9ng; kh\u1EA9u \u0111\u1ED9 tr\xF2n h\xE9 c\u1EA3nh hi\u1EC7n h\xE0nh tr\xEAn n\u1EC1n khung cu\u1ED1i c\xE2u \u0111\xE3 k\u1EC3.",
  diemNhan: "G\u1EA7n \u2192 r\u1ED9ng \u2192 h\xE9 c\u1EA3nh",
  nen: "#f3e9df",
  mauNhan: "#926b52",
  yeuCau: "App ph\xF3ng nh\u1EB9 to\xE0n khung r\u1ED3i m\u1EDF v\u1EC1 b\u1ED1 c\u1EE5c \u0111\u1EA7y \u0111\u1EE7, chuy\u1EC3n c\xE2u b\u1EB1ng m\u1EB7t n\u1EA1 h\xE9 c\u1EA3nh. Kh\xE1c k\xEDnh l\xFAp: kh\xF4ng c\xF3 v\u1EADt k\xEDnh hay c\u1EEDa s\u1ED5 soi t\u1EEBng v\u1EADt. Code d\u1EF1ng t\xECnh hu\u1ED1ng \u0111\u1EA7y \u0111\u1EE7, gi\u1EEF ch\u1EE7 th\u1EC3 ch\xEDnh g\u1EA7n trung t\xE2m \u0111\u1EC3 \u0111i\u1EC3m m\u1EDF c\xF3 ngh\u0129a; kh\xF4ng t\u1EF1 zoom m\u1EA1nh/chuy\u1EC3n kh\u1EA9u \u0111\u1ED9 l\u1EA7n n\u1EEFa. Kh\xF4ng bi\u1EBFn h\xECnh ph\xF3ng to th\xE0nh b\u1EB1ng ch\u1EE9ng c\xF3 chi ti\u1EBFt m\xE0 l\u1EDDi ch\u01B0a x\xE1c nh\u1EADn.",
  nguon: "https://www.capcut.com/template-detail/3D-Zoom/7013170781261761793"
}, {
  id: "dung-hinh-nhan-y",
  ten: "M\u1EABu 45: D\u1EEBng h\xECnh nh\u1EA5n \xFD",
  tenNgan: "M\u1EABu 45 \xB7 D\u1EEBng h\xECnh",
  kieu: "dung-hinh",
  phuHop: "Chuy\u1EC7n c\xF3 kho\u1EA3nh kh\u1EAFc c\u1EA7n ng\u01B0\u1EDDi xem ch\xFA \xFD, t\xECnh hu\u1ED1ng b\u1EA5t ng\u1EDD v\xE0 l\u1EDDi b\xECnh ng\u1EAFn xen di\u1EC5n bi\u1EBFn.",
  moTa: "H\xECnh ch\u1EA1y \u0111\u1EA7u c\xE2u, d\u1EEBng m\u1ED9t nh\u1ECBp khi ch\u1EEF \u0111\u01B0\u1EE3c nh\u1EA5n, r\u1ED3i ti\u1EBFp t\u1EE5c t\u1EDBi tr\u1EA1ng th\xE1i cu\u1ED1i c\xE2u.",
  diemNhan: "Ch\u1EA1y \u2192 gi\u1EEF \u2192 ti\u1EBFp t\u1EE5c",
  nen: "#eaf1f5",
  mauNhan: "#3d6882",
  yeuCau: "App \u0111i\u1EC1u ti\u1EBFt h\xECnh theo ba pha \u0111\u1EA7u c\xE2u: ch\u1EA1y, gi\u1EEF t\u1EA1i m\u1ED9t m\u1ED1c, r\u1ED3i ch\u1EA1y ti\u1EBFp t\u1EDBi cu\u1ED1i; m\u1ED1c gi\u1ECDng kh\xF4ng \u0111\u1ED5i. Code ph\u1EA3i t\xEDnh tuy\u1EC7t \u0111\u1ED1i theo th\u1EDDi gian \u0111\u1EC3 khung xu\u1EA5t kh\xF4ng ph\u1EE5 thu\u1ED9c l\u1EA7n g\u1ECDi tr\u01B0\u1EDBc; h\xE0nh \u0111\u1ED9ng ch\xEDnh c\xF3 chu\u1EA9n b\u1ECB/di\u1EC5n bi\u1EBFn/k\u1EBFt th\xFAc r\xF5. Ch\u1EEF nh\u1EA5n l\u1EA5y nguy\xEAn l\u1EDDi, kh\xF4ng t\u1EF1 th\xEAm ch\xFA th\xEDch/s\u1EF1 ki\u1EC7n ho\u1EB7c \u0111\xF3ng d\u1EA5u th\xE0nh t\xEDch. Kh\xF4ng t\u1EF1 d\u1EEBng th\u1EDDi gian th\xEAm l\u1EA7n n\u1EEFa trong code.",
  nguon: "https://www.capcut.com/template-detail/Freeze-Frame/7530656229887069493"
}];
export const timMauBienTap = (k?: any) => CAC_MAU_BIEN_TAP.find((m?: any) => m.kieu === k);
