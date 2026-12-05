const HIEU_UNG_CHAT_LIEU = ["dat-nung", "nut-ban", "cam-thach", "may-tre", "nhom-xuoc", "gach-kham", "in-cham", "khung-day", "muc-lam", "cao-su"];
export const laHieuUngChatLieu = (k?: any) => HIEU_UNG_CHAT_LIEU.includes(k);
export const coVanThuCong = (k?: any) => !["bong-giay", "to-mau", "khung-day", "muc-lam", "cao-su"].includes(k);
export const CAC_MAU_THU_CONG = [{
  id: "thu-bong-vai",
  kieu: "thu-bong",
  ten: "M\u1EABu 24: Th\xFA b\xF4ng v\u1EA3i",
  tenNgan: "Th\xFA b\xF4ng v\u1EA3i",
  moTa: "Nh\xE2n v\u1EADt m\u1EC1m m\u1EA1i ph\u1EE7 s\u1EE3i v\u1EA3i d\u1EC7t v\xE0 \u0111\u01B0\u1EDDng kh\xE2u, di\u1EC5n c\xE2u chuy\u1EC7n b\u1EB1ng c\u1EED \u0111\u1ED9ng g\u1EA7n g\u0169i.",
  phuHop: "Truy\u1EC7n thi\u1EBFu nhi, chuy\u1EC7n gia \u0111\xECnh v\xE0 ng\u1EE5 ng\xF4n c\xF3 th\xFA v\u1EADt ho\u1EB7c nh\xE2n v\u1EADt \u0111\xE1ng y\xEAu.",
  diemNhan: "V\u1EA3i d\u1EC7t & \u0111\u01B0\u1EDDng kh\xE2u",
  nen: "#f3eee8",
  hieuUng: "vai",
  yeuCau: "T\u1EA1o nh\xE2n v\u1EADt nh\u01B0 th\xFA b\xF4ng v\u1EA3i: \u0111\u1EA7u/th\xE2n tr\xF2n m\u1EC1m, tay ch\xE2n ng\u1EAFn, m\u1EAFt h\u1EA1t \u0111\u1EE7 l\u1EDBn v\xE0 c\xE1c m\u1EA3ng v\u1EA3i m\xE0u ri\xEAng. App ph\u1EE7 v\u1EA3i d\u1EC7t c\xF3 \u0111\u1ED9 n\u1ED5i v\xE0 \u0111\u01B0\u1EDDng kh\xE2u; kh\xF4ng t\u1EF1 d\u1EF1ng h\xE0ng ngh\xECn s\u1EE3i. D\xF9ng sphere/roundedBox/lathe, kh\xF4ng kim lo\u1EA1i, kh\xF4ng c\u01A1 kh\xED. Gi\u1EEF c\xE1c b\u1ED9 ph\u1EADn kh\u1EDBp, ch\xE2n ch\u1EA1m m\u1EB7t \u0111\u1EE1 v\xE0 \u0111\u1ED3 c\u1EA7m theo tay; chuy\u1EC3n \u0111\u1ED9ng c\xF3 l\xE0m/d\u1EEBng \u0111\xFAng mocCau, kh\xF4ng ch\u1EC9 nh\xFAn c\u1EA3 c\u1EE5m. B\u1ED1i c\u1EA3nh t\u1ED1i gi\u1EA3n \u0111\u1EC3 th\u1EA5y nh\xE2n v\u1EADt, n\u1EC1n s\xE1ng \u1EA5m."
}, {
  id: "the-gioi-len-dan",
  kieu: "len-dan",
  ten: "M\u1EABu 25: Th\u1EBF gi\u1EDBi len \u0111an",
  tenNgan: "Th\u1EBF gi\u1EDBi len \u0111an",
  moTa: "Nh\xE2n v\u1EADt v\xE0 c\u1EA3nh v\u1EADt mang c\xE1c m\u1EAFt len m\xF3c n\u1ED5i, ph\u1ED1i m\u1EA3ng m\xE0u nh\u01B0 \u0111\u1ED3 th\u1EE7 c\xF4ng.",
  phuHop: "Chuy\u1EC7n \u1EA5m \xE1p, th\xFA v\u1EADt, t\xECnh b\u1EA1n v\xE0 c\xE1c h\xE0nh tr\xECnh nh\u1ECF mang kh\xF4ng kh\xED th\u1EE7 c\xF4ng.",
  diemNhan: "M\u1EAFt len & m\u1EA3ng m\xF3c",
  nen: "#edf3ef",
  hieuUng: "len",
  yeuCau: "D\u1EF1ng th\u1EBF gi\u1EDBi nh\u01B0 \u0111\u1ED3 m\xF3c len: m\u1EAFt len l\u1EDBn h\xECnh ch\u1EEF V ch\u1EA1y \u0111\u1EC1u tr\xEAn b\u1ED9 ph\u1EADn, nh\xE2n v\u1EADt tr\xF2n \u0111\u1EA7y, tay ch\xE2n d\u1EA1ng \u1ED1ng m\u1EC1m, c\xE2y v\xE0 \u0111\u1ED3 v\u1EADt th\xE0nh t\u1EEBng m\u1EA3ng \u0111an. App ph\u1EE7 m\u1EAFt len c\xF3 \u0111\u1ED9 n\u1ED5i; kh\xF4ng t\u1EF1 t\u1EA1o s\u1EE3i r\u1EDDi ho\u1EB7c t\u1EA3i \u1EA3nh. Gi\u1EEF chi ti\u1EBFt \u0111\u1EE7 l\u1EDBn \u0111\u1EC3 nh\xECn r\xF5 m\u1EAFt len, kh\xF4ng d\xF9ng v\u1EADt li\u1EC7u b\xF3ng/kim lo\u1EA1i. \u0110\u1ED9ng t\xE1c m\u1EC1m nh\u01B0ng c\xF3 \u0111i\u1EC3m d\u1EEBng v\xE0 t\u01B0\u01A1ng t\xE1c, kh\xF4ng k\xE9o gi\xE3n m\u1EA5t m\u1EAFt len ho\u1EB7c \u0111\u1ED5i c\u1EA5u t\u1EA1o nh\xE2n v\u1EADt m\u1ED7i c\xE2u. D\xF9ng m\xE0u kem/xanh x\xF4 th\u01A1m/\u0111\xE0o ho\u1EB7c b\u1EA3ng m\xE0u h\u1EE3p l\u1EDDi."
}, {
  id: "gom-men-ran",
  kieu: "gom-ran",
  ten: "M\u1EABu 26: G\u1ED1m men r\u1EA1n",
  tenNgan: "G\u1ED1m men r\u1EA1n",
  moTa: "H\xECnh g\u1ED1m ph\u1EE7 men b\xF3ng nh\u1EB9 v\u1EDBi nh\u1EEFng \u0111\u01B0\u1EDDng r\u1EA1n nh\u1ECF, chuy\u1EC3n \u0111\u1ED9ng trong kh\xF4ng gian s\xE1ng m\u1EC1m.",
  phuHop: "Truy\u1EC7n ng\u1EE5 ng\xF4n, v\u0103n h\xF3a, k\xFD \u1EE9c v\xE0 n\u1ED9i dung mu\u1ED1n c\u1EA3m gi\xE1c tinh t\u1EBF c\u1EE7a \u0111\u1ED3 g\u1ED1m th\u1EE7 c\xF4ng.",
  diemNhan: "Men b\xF3ng & v\u1EBFt r\u1EA1n",
  nen: "#eef2ed",
  hieuUng: "men-ran",
  yeuCau: "T\u1EA1o h\xECnh nh\u01B0 t\u01B0\u1EE3ng g\u1ED1m nh\u1ECF c\xF3 silhouette thanh tho\xE1t: \u0111\u01B0\u1EDDng cong lathe, sphere v\xE0 m\u1EA3ng \u0111\u1EA5t bo m\u1EC1m, c\xE1c m\u1EA3ng men ng\u1ECDc/kem/lam ho\u1EB7c m\xE0u h\u1EE3p l\u1EDDi. App ph\u1EE7 men b\xF3ng nh\u1EB9 v\xE0 v\u1EBFt r\u1EA1n nh\u1ECF tr\xEAn b\u1EC1 m\u1EB7t, \u0111\xF3 l\xE0 ch\u1EA5t li\u1EC7u trang tr\xED ch\u1EE9 kh\xF4ng ph\u1EA3i v\u1EADt t\u1EF1 v\u1EE1. Kh\xF4ng d\u1EF1ng n\u1EE9t/b\u1EC3 trong c\u1ED1t truy\u1EC7n n\u1EBFu l\u1EDDi kh\xF4ng n\xF3i. Gi\u1EEF c\u1EED \u0111\u1ED9ng nh\xE2n v\u1EADt b\u1EB1ng c\xE1c b\u1ED9 ph\u1EADn c\xF3 kh\u1EDBp h\u1EE3p l\xFD, kh\xF4ng u\u1ED1n g\u1ED1m nh\u01B0 cao su ho\u1EB7c xoay t\u01B0\u1EE3ng su\u1ED1t c\xE2u. \u0110\xE8n m\u1EC1m c\xF3 v\xF9ng s\xE1ng ph\u1EA3n chi\u1EBFu \u0111\u1EC3 th\u1EA5y men, n\u1EC1n ng\u1ECDc s\xE1ng v\xE0 kh\xF4ng b\u1EC7 s\u1EA3n ph\u1EA9m."
}, {
  id: "tranh-sap-mau",
  kieu: "sap-mau",
  ten: "M\u1EABu 27: Tranh s\xE1p m\xE0u",
  tenNgan: "Tranh s\xE1p m\xE0u",
  moTa: "M\u1EA3ng m\xE0u c\xF3 v\u1EC7t s\xE1p v\xE0 h\u1EA1t gi\u1EA5y, t\u1EA1o c\u1EA3m gi\xE1c tranh tr\u1EBB th\u01A1 chuy\u1EC3n \u0111\u1ED9ng theo c\xE2u chuy\u1EC7n.",
  phuHop: "K\xFD \u1EE9c tu\u1ED5i th\u01A1, chuy\u1EC7n h\u1ECDc \u0111\u01B0\u1EDDng, t\xECnh hu\u1ED1ng g\u1EA7n g\u0169i v\xE0 truy\u1EC7n t\u01B0\u1EDFng t\u01B0\u1EE3ng vui t\u01B0\u01A1i.",
  diemNhan: "V\u1EC7t s\xE1p & m\xE0u gi\u1EA5y",
  nen: "#fbf4e6",
  hieuUng: "sap",
  yeuCau: "Thi\u1EBFt k\u1EBF tranh s\xE1p m\xE0u g\u1EA7n ch\xEDnh di\u1EC7n: m\u1EA3ng m\xE0u l\u1EDBn, silhouette ng\xE2y th\u01A1 c\xF3 ch\u1EE7 \xFD nh\u01B0ng nh\u1EADn ra ngay; d\xF9ng extrude m\u1ECFng, sphere d\u1EB9t ho\u1EB7c mesh ph\u1EB3ng cho nh\xE2n v\u1EADt/c\xE2y/nh\xE0. App ph\u1EE7 v\u1EC7t s\xE1p ng\u1EAFn v\xE0 h\u1EA1t m\xE0u, gi\u1EEF b\u1EC1 m\u1EB7t l\xEC; kh\xF4ng d\u1EF1ng \u0111\u1ED3 nh\u1EF1a b\xF3ng ho\u1EB7c c\u01A1 kh\xED. C\u1EA3nh n\u1EB1m trong m\u1EB7t ph\u1EB3ng XY, kh\xF4ng xoay \u0111\u1EC3 khoe kh\u1ED1i. M\xE0u t\u01B0\u01A1i ph\u1ED1i \xEDt m\xE0u r\xF5, n\xE9t/m\u1EAFt/tay ch\xE2n \u0111\u1EE7 d\xE0y, h\xE0nh \u0111\u1ED9ng \u0111\u1ECDc \u0111\u01B0\u1EE3c theo l\u1EDDi; kh\xF4ng t\u1EF1 v\u1EBD ch\u1EEF ho\u1EB7c th\xEAm m\u1EB7t tr\u1EDDi/c\u1EA7u v\u1ED3ng n\u1EBFu n\u1ED9i dung kh\xF4ng c\u1EA7n. Gi\u1EEF c\xE1c n\xE9t h\xECnh v\xE0 nh\u1EADn di\u1EC7n nh\xE2n v\u1EADt xuy\xEAn c\u1EA3nh."
}, {
  id: "kim-loai-trang-men",
  kieu: "trang-men",
  ten: "M\u1EABu 28: Kim lo\u1EA1i tr\xE1ng men",
  tenNgan: "Kim lo\u1EA1i tr\xE1ng men",
  moTa: "\u0110\u1ED3 ch\u01A1i v\xE0 c\u1EA3nh v\u1EADt b\u1EB1ng kim lo\u1EA1i s\u01A1n men, c\xF3 m\xE9p gh\xE9p, \u0111inh t\xE1n v\xE0 v\xF9ng s\xE1ng ph\u1EA3n chi\u1EBFu.",
  phuHop: "Chuy\u1EC7n ph\xE1t minh, m\xE1y m\xF3c t\u01B0\u1EDFng t\u01B0\u1EE3ng, phi\xEAu l\u01B0u v\xE0 c\xE1c t\xECnh hu\u1ED1ng mang ch\u1EA5t \u0111\u1ED3 ch\u01A1i c\u1ED5 \u0111i\u1EC3n.",
  diemNhan: "S\u01A1n men & m\xE9p gh\xE9p",
  nen: "#eef2f5",
  hieuUng: "trang-men",
  yeuCau: "T\u1EA1o h\xECnh \u0111\u1ED3 ch\u01A1i kim lo\u1EA1i tr\xE1ng men ki\u1EC3u th\u1EE7 c\xF4ng c\u1ED5 \u0111i\u1EC3n, kh\xE1c g\u1ED7/g\u1ED1m: c\xE1c m\u1EA3ng s\u01A1n xanh lam/\u0111\u1ECF g\u1EA1ch/kem, th\xE2n h\u1ED9p bo nh\u1EB9, b\xE1nh/kh\u1EDBp tr\xF2n v\xE0 chi ti\u1EBFt t\u1EA5m gh\xE9p. App \xE1p \u0111\u1ED9 kim lo\u1EA1i, l\u1EDBp men b\xF3ng v\xE0 m\xE9p gh\xE9p/\u0111inh t\xE1n b\u1EB1ng texture; kh\xF4ng d\u1EF1ng h\xE0ng ngh\xECn \u0111inh. Nh\xE2n v\u1EADt trong l\u1EDDi v\u1EABn l\xE0 ch\xEDnh nh\xE2n v\u1EADt \u0111\xF3, ch\u1EC9 \u0111\u1ED5i ch\u1EA5t t\u1EA1o h\xECnh, kh\xF4ng t\u1EF1 bi\u1EBFn ng\u01B0\u1EDDi th\xE0nh robot ho\u1EB7c th\xEAm m\xE1y m\xF3c v\xE0o chuy\u1EC7n. Kh\u1EDBp/c\xE1nh tay/b\xE1nh chuy\u1EC3n \u0111\u1ED9ng theo h\xE0nh \u0111\u1ED9ng th\u1EADt trong mocCau, kh\xF4ng xoay \u0111\u1ED3 ch\u01A1i tr\xEAn b\u1EC7. \u0110\xE8n m\u1EC1m c\xF3 h\u01B0\u1EDBng \u0111\u1EC3 \u0111\u1ECDc ph\u1EA3n chi\u1EBFu, kh\xF4ng n\u1EC1n \u0111en ho\u1EB7c hi\u1EC7u \u1EE9ng ch\xE1y n\u1ED5 ch\u01B0a n\xEAu."
}, {
  id: "kinh-mau-ghep",
  kieu: "kinh-mau",
  ten: "M\u1EABu 29: K\xEDnh m\xE0u gh\xE9p",
  tenNgan: "K\xEDnh m\xE0u gh\xE9p",
  moTa: "C\xE1c m\u1EA3ng m\xE0u c\xF3 m\u1EB7t c\u1EAFt v\xE0 \u0111\u01B0\u1EDDng vi\u1EC1n gh\xE9p \u0111\u1EADm, t\u1EA1o c\u1EA3m gi\xE1c tranh k\xEDnh m\xE0u s\u1ED1ng \u0111\u1ED9ng.",
  phuHop: "Truy\u1EC7n c\u1ED5 t\xEDch, truy\u1EC1n thuy\u1EBFt, thi\xEAn nhi\xEAn v\xE0 n\u1ED9i dung c\u1EA7n m\u1EA3ng m\xE0u trang tr\xED r\xF5 n\xE9t.",
  diemNhan: "M\u1EA3ng k\xEDnh & \u0111\u01B0\u1EDDng gh\xE9p",
  nen: "#edf2f4",
  hieuUng: "kinh-ghep",
  yeuCau: "Thi\u1EBFt k\u1EBF h\xECnh nh\u01B0 tranh k\xEDnh m\xE0u gh\xE9p: h\xECnh l\u1EDBn chia v\xE0i m\u1EA3ng tam gi\xE1c/\u0111a gi\xE1c, m\xE0u lam/ng\u1ECDc/h\u1ED5 ph\xE1ch/\u0111\u1ECF ruby ho\u1EB7c b\u1EA3ng m\xE0u h\u1EE3p truy\u1EC7n. App gi\u1EA3m s\u1ED1 m\u1EB7t h\xECnh tr\xF2n v\xE0 v\u1EBD \u0111\u01B0\u1EDDng gh\xE9p \u0111\u1EADm gi\u1EEFa c\xE1c m\u1EB7t, ph\u1EE7 l\u1EDBp b\xF3ng nh\u1EB9. \u0110\xE2y l\xE0 t\u1EA1o h\xECnh g\u1EE3i k\xEDnh m\xE0u, kh\xF4ng m\xF4 ph\u1ECFng kh\xFAc x\u1EA1/trong su\u1ED1t ho\u1EB7c \xE1nh s\xE1ng xuy\xEAn k\xEDnh v\u1EADt l\xFD. D\xF9ng \xEDt b\u1ED9 ph\u1EADn r\xF5 d\xE1ng, tr\xE1nh nhi\u1EC1u c\u1EA7u nh\u1ECF g\xE2y m\u1EA1ng \u0111\u01B0\u1EDDng r\u1ED1i. Nh\xE2n v\u1EADt gi\u1EEF kh\u1EDBp v\xE0 h\xE0nh \u0111\u1ED9ng theo l\u1EDDi, c\u1EA3nh g\u1EA7n ch\xEDnh di\u1EC7n ho\u1EB7c nghi\xEAng nh\u1EB9, kh\xF4ng xoay nh\u01B0 qu\u1EA3 c\u1EA7u tr\u01B0ng b\xE0y. Kh\xF4ng t\u1EF1 th\xEAm khung nh\xE0 th\u1EDD, bi\u1EC3u t\u01B0\u1EE3ng ho\u1EB7c b\u1ED1i c\u1EA3nh t\xF4n gi\xE1o n\u1EBFu l\u1EDDi kh\xF4ng n\xEAu."
}, {
  id: "bong-giay-co-tich",
  kieu: "bong-giay",
  ten: "M\u1EABu 30: B\xF3ng gi\u1EA5y c\u1ED5 t\xEDch",
  tenNgan: "B\xF3ng gi\u1EA5y c\u1ED5 t\xEDch",
  moTa: "Nh\xE2n v\u1EADt hi\u1EC7n th\xE0nh h\xECnh b\xF3ng r\xF5 d\xE1ng tr\xEAn n\u1EC1n gi\u1EA5y \u1EA5m, k\u1EC3 chuy\u1EC7n b\u1EB1ng t\u01B0 th\u1EBF v\xE0 t\u01B0\u01A1ng t\xE1c.",
  phuHop: "C\u1ED5 t\xEDch, ng\u1EE5 ng\xF4n, truy\u1EC7n b\xED \u1EA9n nh\u1EB9 v\xE0 nh\u1EEFng c\xE2u chuy\u1EC7n c\xF3 h\xE0nh \u0111\u1ED9ng \u0111\u1ECDc \u0111\u01B0\u1EE3c qua h\xECnh b\xF3ng.",
  diemNhan: "H\xECnh b\xF3ng & d\xE1ng di\u1EC5n",
  nen: "#f6e9cf",
  hieuUng: "bong-giay",
  yeuCau: "K\u1EC3 nh\u01B0 s\xE2n kh\u1EA5u h\xECnh b\xF3ng gi\u1EA5y: app t\xF4 silhouette t\u1ED1i \u0111\u1ED3ng nh\u1EA5t cho ch\u1EE7 th\u1EC3, h\u1EADu c\u1EA3nh trang-tri m\xE0u nh\u1EA1t h\u01A1n; kh\xF4ng c\u1EA7n m\u1EAFt/m\u0169i ho\u1EB7c m\xE0u qu\u1EA7n \xE1o v\xEC kh\xF4ng hi\u1EC7n. Thi\u1EBFt k\u1EBF d\xE1ng nghi\xEAng/ba ph\u1EA7n t\u01B0 d\u1EC5 \u0111\u1ECDc, tay/ch\xE2n t\xE1ch kh\u1ECFi th\xE2n \u0111\u1EE7 r\xF5, \u0111\u1ED3 v\u1EADt kh\xF4ng ch\u1ED3ng che h\xE0nh \u0111\u1ED9ng. D\xF9ng extrude m\u1ECFng, h\xECnh h\u1ECDc ph\u1EB3ng v\xE0 camera ch\xEDnh di\u1EC7n, t\u1EA1o chi\u1EC1u s\xE2u b\u1EB1ng v\u1ECB tr\xED/l\u1EDBp ch\u1EE9 kh\xF4ng l\u1EA1m d\u1EE5ng b\xF3ng \u0111\u1ED5. \u0110\xE2y l\xE0 h\xECnh b\xF3ng tr\u1EF1c ti\u1EBFp, kh\xF4ng c\xF3 v\u1EADt g\u1ED1c s\xE1ng v\xE0 b\xF3ng ph\xF3ng nh\u01B0 B\xE0n \u0111\xE8n chi\u1EBFu b\xF3ng, kh\xF4ng c\xF3 d\xE2y treo. C\u1EED \u0111\u1ED9ng ph\u1EA3i truy\u1EC1n \xFD qua t\u01B0 th\u1EBF, gi\u1EEF ti\u1EBFp x\xFAc \u0111\u1EA5t/tay v\xE0 di\u1EC5n bi\u1EBFn \u0111\xFAng l\u1EDDi. Kh\xF4ng th\xEAm l\xE2u \u0111\xE0i/r\u1EEBng ho\u1EB7c t\xECnh ti\u1EBFt c\u1ED5 t\xEDch khi k\u1ECBch b\u1EA3n kh\xF4ng c\xF3."
}, {
  id: "tranh-theu-chu-thap",
  kieu: "theu-thap",
  ten: "M\u1EABu 31: Tranh th\xEAu ch\u1EEF th\u1EADp",
  tenNgan: "Tranh th\xEAu ch\u1EEF th\u1EADp",
  moTa: "M\u1EA3ng h\xECnh \u0111\u01B0\u1EE3c ph\u1EE7 c\xE1c m\u0169i ch\u1EC9 ch\u1EEF X n\u1ED5i tr\xEAn n\u1EC1n s\xE1ng, chuy\u1EC3n \u0111\u1ED9ng nh\u01B0 m\u1ED9t b\u1EE9c th\xEAu k\u1EC3 chuy\u1EC7n.",
  phuHop: "Chuy\u1EC7n gia \u0111\xECnh, thi\xEAn nhi\xEAn, k\xFD \u1EE9c v\xE0 ng\u1EE5 ng\xF4n c\u1EA7n c\u1EA3m gi\xE1c m\u1ED9c m\u1EA1c, \u1EA5m \xE1p.",
  diemNhan: "M\u0169i ch\u1EEF X & m\u1EB7t v\u1EA3i",
  nen: "#f4f0e7",
  hieuUng: "theu",
  yeuCau: "D\xE0n h\xECnh nh\u01B0 tranh th\xEAu ch\u1EEF th\u1EADp: m\u1EA3ng ph\u1EB3ng l\u1EDBn c\xF3 \u0111\u01B0\u1EDDng bi\xEAn r\xF5, app ph\u1EE7 l\u01B0\u1EDBi m\u0169i ch\u1EC9 ch\u1EEF X c\xF3 \u0111\u1ED9 n\u1ED5i, kh\xE1c m\u1EAFt len m\xF3c h\xECnh V. D\xF9ng extrude m\u1ECFng, sphere d\u1EB9t ho\u1EB7c mesh \u0111\u01A1n gi\u1EA3n, camera g\u1EA7n ch\xEDnh di\u1EC7n; \xEDt chi ti\u1EBFt nh\u1ECF \u0111\u1EC3 m\u0169i ch\u1EC9 d\u1EC5 \u0111\u1ECDc. Ph\u1ED1i m\xE0u ch\u1EC9 \u0111\u1EA5t nung/r\xEAu/lam/kem ho\u1EB7c b\u1EA3ng m\xE0u h\u1EE3p n\u1ED9i dung, kh\xF4ng kim lo\u1EA1i/men b\xF3ng. Nh\xE2n v\u1EADt v\xE0 \u0111\u1ED3 v\u1EADt di\u1EC5n c\xF9ng c\xE2u chuy\u1EC7n, chuy\u1EC3n b\u1ED9 ph\u1EADn c\xF3 kh\u1EDBp; kh\xF4ng t\u1EF1 v\u1EBD kim kh\xE2u, b\xE0n tay th\xEAu hay ti\u1EBFn tr\xECnh may n\u1EBFu l\u1EDDi kh\xF4ng n\xEAu. Kh\xF4ng h\u1EE9a m\xF4 ph\u1ECFng t\u1EEBng s\u1EE3i ho\u1EB7c th\xEAu t\u1EEBng m\u0169i, kh\xF4ng ch\u1EC9 l\u1EAFc m\u1ED9t b\u1EE9c tranh t\u0129nh."
}, {
  id: "tranh-khac-net",
  kieu: "khac-net",
  ten: "M\u1EABu 32: Tranh kh\u1EAFc n\xE9t",
  tenNgan: "Tranh kh\u1EAFc n\xE9t",
  moTa: "H\xECnh m\u1EF1c \u0111\u01A1n s\u1EAFc c\xF3 \u0111\u01B0\u1EDDng vi\u1EC1n v\xE0 v\u1EC7t g\u1EA1ch t\u1EA1o s\u1EAFc \u0111\u1ED9 tr\xEAn n\u1EC1n gi\u1EA5y ng\xE0.",
  phuHop: "Truy\u1EC7n l\u1ECBch s\u1EED, truy\u1EC1n thuy\u1EBFt, kh\xE1m ph\xE1 v\xE0 n\u1ED9i dung k\u1EC3 chuy\u1EC7n mang kh\xF4ng kh\xED s\xE1ch minh h\u1ECDa c\u1ED5.",
  diemNhan: "N\xE9t kh\u1EAFc & s\u1EAFc \u0111\u1ED9",
  nen: "#f3eedf",
  hieuUng: "khac",
  yeuCau: "D\u1EF1ng minh h\u1ECDa nh\u01B0 b\u1EA3n kh\u1EAFc m\u1EF1c tr\xEAn gi\u1EA5y ng\xE0: app d\xF9ng n\xE9t vi\u1EC1n t\u1ED1i v\xE0 g\u1EA1ch ch\xE9o trong m\u1EA3ng h\xECnh, chuy\u1EC3n m\xE0u v\u1EADt v\u1EC1 \u0111\u01A1n s\u1EAFc. Thi\u1EBFt k\u1EBF silhouette l\u1EDBn, kho\u1EA3ng h\u1EDF r\xF5 gi\u1EEFa c\xE1c b\u1ED9 ph\u1EADn; m\u1EB7t/\u0111\u1EA1o c\u1EE5 \xEDt chi ti\u1EBFt, camera g\u1EA7n ch\xEDnh di\u1EC7n. App hi\u1EC3n th\u1ECB to\xE0n h\xECnh t\u1EEB \u0111\u1EA7u r\u1ED3i c\xE1c b\u1ED9 ph\u1EADn chuy\u1EC3n \u0111\u1ED9ng theo l\u1EDDi, kh\xE1c Ph\xE1c th\u1EA3o v\u1EBD d\u1EA7n v\xE0 kh\xE1c Trang t\xF4 m\xE0u kh\xF4ng c\xF3 g\u1EA1ch s\u1EAFc \u0111\u1ED9. Kh\xF4ng c\u1EA7n m\xE0u/v\xE2n kim lo\u1EA1i t\u1EEB AI v\xEC app thay b\u1EB1ng m\u1EF1c kh\u1EAFc; kh\xF4ng th\xEAm text c\u1ED5, con d\u1EA5u ho\u1EB7c gi\u1EA5y c\u0169 che h\xECnh. Gi\u1EEF s\u1EF1 ki\u1EC7n/nh\xE2n v\u1EADt c\u1EE7a truy\u1EC7n, kh\xF4ng t\u1EF1 th\xEAm b\u1EA1o l\u1EF1c ho\u1EB7c b\u1ED1i c\u1EA3nh l\u1ECBch s\u1EED khi l\u1EDDi kh\xF4ng c\xF3."
}, {
  id: "trang-to-mau",
  kieu: "to-mau",
  ten: "M\u1EABu 33: Trang t\xF4 m\xE0u",
  tenNgan: "Trang t\xF4 m\xE0u",
  moTa: "H\xECnh vi\u1EC1n t\u1ED1i, m\u1EA3ng tr\u1EAFng s\u1EA1ch v\xE0 chi ti\u1EBFt m\u1EF1c r\xF5, chuy\u1EC3n \u0111\u1ED9ng nh\u01B0 m\u1ED9t trang t\xF4 m\xE0u s\u1ED1ng d\u1EADy.",
  phuHop: "Truy\u1EC7n thi\u1EBFu nhi, gi\u1EA3i th\xEDch \u0111\u01A1n gi\u1EA3n v\xE0 t\xECnh hu\u1ED1ng c\u1EA7n h\xECnh \xEDt m\xE0u, r\xF5 \u0111\u01B0\u1EDDng n\xE9t.",
  diemNhan: "Vi\u1EC1n s\u1EA1ch & trang tr\u1EAFng",
  nen: "#faf9f3",
  hieuUng: "to-mau",
  yeuCau: "T\u1EA1o h\xECnh gi\u1ED1ng trang t\xF4 m\xE0u chuy\u1EC3n \u0111\u1ED9ng: app v\u1EBD vi\u1EC1n t\u1ED1i, l\xF2ng tr\u1EAFng s\u1EA1ch, kh\xF4ng g\u1EA1ch s\u1EAFc \u0111\u1ED9/texture m\xE0u, kh\xF4ng t\u1EF1 t\xF4 m\xE0u theo th\u1EDDi gian. D\xF9ng silhouette r\xF5 v\xE0 m\u1EA3ng k\xEDn l\u1EDBn b\u1EB1ng extrude m\u1ECFng/sphere d\u1EB9t, camera ch\xEDnh di\u1EC7n; tr\xE1nh qu\xE1 nhi\u1EC1u c\u1EA1nh ho\u1EB7c m\xF4 h\xECnh3D chi ti\u1EBFt v\xEC n\xE9t s\u1EBD r\u1ED1i. M\u1EAFt/m\u0169i l\xE0 h\xECnh \u0111\u01A1n gi\u1EA3n, tay/ch\xE2n/\u0111\u1ED3 v\u1EADt c\xF3 kho\u1EA3ng h\u1EDF \u0111\u1ECDc \u0111\u01B0\u1EE3c. Nh\xE2n v\u1EADt di\u1EC5n h\xE0nh \u0111\u1ED9ng theo mocCau, c\xF3 b\u1EAFt \u0111\u1EA7u/ti\u1EBFp x\xFAc/d\u1EEBng, kh\xF4ng ch\u1EC9 v\u1EBD d\u1EA7n to\xE0n h\xECnh nh\u01B0 Ph\xE1c th\u1EA3o. Gi\u1EEF n\xE9t nh\u1EA5t qu\xE1n v\xE0 l\xF2ng tr\u1EAFng, kh\xF4ng th\xEAm b\xFAt m\xE0u/b\xE0n tay t\xF4 ho\u1EB7c ho\u1EA1t \u0111\u1ED9ng h\u1ECDc t\u1EADp n\u1EBFu l\u1EDDi kh\xF4ng n\xEAu. N\u1ED9i dung v\u1EABn l\xE0 c\xE2u chuy\u1EC7n g\u1ED1c, kh\xF4ng vi\u1EBFt th\xEAm l\u1EDDi h\u01B0\u1EDBng d\u1EABn t\xF4."
}, {
  id: "dat-nung-moc",
  kieu: "dat-nung",
  ten: "M\u1EABu 34: \u0110\u1EA5t nung m\u1ED9c",
  tenNgan: "\u0110\u1EA5t nung m\u1ED9c",
  moTa: "H\xECnh \u0111\u1EA5t nung kh\xF4ng tr\xE1ng men, b\u1EC1 m\u1EB7t h\u1EA1t m\u1ECBn v\xE0 c\xE1c v\u1EC7t t\u1EA1o h\xECnh th\u1EE7 c\xF4ng.",
  phuHop: "Ng\u1EE5 ng\xF4n, v\u0103n h\xF3a, chuy\u1EC7n l\xE0ng qu\xEA v\xE0 nh\u1EEFng t\xECnh hu\u1ED1ng mang c\u1EA3m gi\xE1c m\u1ED9c m\u1EA1c.",
  diemNhan: "\u0110\u1EA5t m\u1ED9c & h\u1EA1t g\u1ED1m",
  nen: "#f5ece3",
  hieuUng: "dat-nung",
  yeuCau: "T\u1EA1o h\xECnh nh\u01B0 t\u01B0\u1EE3ng \u0111\u1EA5t nung m\u1ED9c: kh\u1ED1i ch\u1EAFc, \u0111\u01B0\u1EDDng cong bo v\u1EEBa, \xEDt chi ti\u1EBFt nh\u1ECF; d\xF9ng \u0111\u1EA5t \u0111\u1ECF/kem \u0111\u1EA5t/xanh g\u1ED1m m\u1ED9c theo n\u1ED9i dung. App ph\u1EE7 h\u1EA1t \u0111\u1EA5t m\u1ECBn v\xE0 v\u1EC7t b\xE0n xoay, b\u1EC1 m\u1EB7t kh\xF4 kh\xF4ng b\xF3ng, kh\xE1c G\u1ED1m men r\u1EA1n c\xF3 l\u1EDBp men. Kh\xF4ng t\u1EF1 t\u1EA1o n\u1EE9t v\u1EE1 ho\u1EB7c c\u1EA3nh l\xE0m g\u1ED1m n\u1EBFu l\u1EDDi kh\xF4ng c\xF3. Nh\xE2n v\u1EADt v\u1EABn c\xF3 kh\u1EDBp/h\xE0nh \u0111\u1ED9ng \u0111\xFAng m\u1ED1c, kh\xF4ng ch\u1EC9 xoay t\u01B0\u1EE3ng; ch\xE2n ch\u1EA1m m\u1EB7t \u0111\u1EE1, \u0111\u1ED3 c\u1EA7m theo tay. \xC1nh s\xE1ng m\u1EC1m th\u1EA5y h\u1EA1t v\xE0 d\xE1ng, n\u1EC1n s\xE1ng \u1EA5m, kh\xF4ng b\u1EC7 tr\u01B0ng b\xE0y l\u1EDBn."
}, {
  id: "nut-ban-ke-chuyen",
  kieu: "nut-ban",
  ten: "M\u1EABu 35: N\xFAt b\u1EA7n k\u1EC3 chuy\u1EC7n",
  tenNgan: "N\xFAt b\u1EA7n k\u1EC3 chuy\u1EC7n",
  moTa: "Nh\xE2n v\u1EADt c\xF3 m\u1EB7t b\u1EA7n x\u1ED1p, l\u1ED7 h\u1EA1t v\xE0 c\xE1c m\u1EA3ng m\xE0u t\u1EF1 nhi\xEAn nh\u01B0 \u0111\u1ED3 th\u1EE7 c\xF4ng t\xE1i ch\u1EBF.",
  phuHop: "Thi\xEAn nhi\xEAn, l\u1ED1i s\u1ED1ng gi\u1EA3n d\u1ECB, truy\u1EC7n ng\u1EAFn v\xE0 n\u1ED9i dung c\xF3 c\u1EA3m gi\xE1c g\u1EA7n g\u0169i m\xF4i tr\u01B0\u1EDDng.",
  diemNhan: "B\u1EA7n x\u1ED1p & h\u1EA1t th\xF4",
  nen: "#f1eee5",
  hieuUng: "nut-ban",
  yeuCau: "T\u1EA1o h\xECnh nh\u01B0 \u0111\u1ED3 th\u1EE7 c\xF4ng t\u1EEB n\xFAt b\u1EA7n: m\u1EA3ng tr\u1EE5/kh\u1ED1i bo c\u1EA1nh, th\xE2n \u0111\u1EA7u ch\u1EAFc, \xEDt chi ti\u1EBFt v\xE0 m\xE0u c\xE1t/n\xE2u s\xE1ng/r\xEAu. App ph\u1EE7 l\u1ED7 h\u1EA1t b\u1EA7n x\u1ED1p c\xF3 \u0111\u1ED9 n\u1ED5i v\xE0 nh\xE1m cao, kh\xE1c v\xE2n g\u1ED7 d\u1ECDc ho\u1EB7c \u0111\u1EA5t nung h\u1EA1t m\u1ECBn. Kh\xF4ng t\u1EF1 th\xEAm chai r\u01B0\u1EE3u, t\xE1i ch\u1EBF ho\u1EB7c th\xF4ng \u0111i\u1EC7p m\xF4i tr\u01B0\u1EDDng n\u1EBFu k\u1ECBch b\u1EA3n kh\xF4ng n\xEAu. C\xE1c m\u1EA3nh b\u1EA7n v\u1EABn gh\xE9p th\xE0nh nh\xE2n v\u1EADt nh\u1EADn di\u1EC7n r\xF5; kh\u1EDBp v\xE0 \u0111\u1ED3 c\u1EA7m b\xE1m h\xE0nh \u0111\u1ED9ng, kh\xF4ng ch\u1EC9 l\u0103n n\xFAt chai. Gi\u1EEF n\u1EC1n s\xE1ng, \xE1nh s\xE1ng d\u1ECBu \u0111\u1EC3 \u0111\u1ECDc b\u1EC1 m\u1EB7t."
}];
export const laKieuThuCong = (k?: any) => CAC_MAU_THU_CONG.some((m?: any) => m.kieu === k);
export const timMauThuCong = (k?: any) => CAC_MAU_THU_CONG.find((m?: any) => m.kieu === k);
export const LOI_KE_THU_CONG = "Phim m\u1ED9t gi\u1ECDng k\u1EC3, kh\xF4ng nh\xE9p mi\u1EC7ng/\u0111\u1ED1i tho\u1EA1i nhi\u1EC1u gi\u1ECDng. Gi\u1EEF nguy\xEAn s\u1EF1 ki\u1EC7n, nh\xE2n v\u1EADt v\xE0 l\u1EDDi k\u1EC3, kh\xF4ng \xE9p truy\u1EC7n th\xE0nh b\xE0i gi\u1EA3ng. H\xECnh h\u1ECDc API2 t\u1EF1 thi\u1EBFt k\u1EBF, kh\xF4ng b\xF3 v\xE0o kho h\xECnh ph\u1EB3ng. Gi\u1EEF ID/t\u1EF7 l\u1EC7/m\xE0u/nh\u1EADn di\u1EC7n nh\xE2n v\u1EADt xuy\xEAn c\xE2u, di\u1EC5n h\xE0nh \u0111\u1ED9ng v\xE0 t\u01B0\u01A1ng t\xE1c \u0111\u1EA7u\u2013gi\u1EEFa\u2013cu\u1ED1i theo mocCau; b\u1ED9 ph\u1EADn n\u1ED1i kh\u1EDBp v\xE0 ti\u1EBFp x\xFAc th\u1EADt. M\u1ECDi b\u1ED9 ph\u1EADn ch\u1EE7 th\u1EC3 ch\xEDnh l\xE0 chinh/tieu-diem, h\u1EADu c\u1EA3nh trang-tri; kh\xF4ng ch\u1EC9 xoay \u0111\u1ED3 v\u1EADt tr\xEAn b\u1EC7. Camera \u1ED5n \u0111\u1ECBnh \u0111\u1EE7 g\u1EA7n, chu-tren, hienSan=false, suong=false. Kh\xF4ng t\u1EF1 th\xEAm text, URL, \u1EA3nh ngo\xE0i, s\u1EF1 ki\u1EC7n ho\u1EB7c k\u1EBFt truy\u1EC7n.";
