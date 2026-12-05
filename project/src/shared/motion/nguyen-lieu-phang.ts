const nguyen_lieu_phang_manh = (ma?: any, ten?: any, d?: any, net: any = "", tam: any = [50, 50], mau: any = "#dba744") => ({
  ma,
  ten,
  d,
  net,
  tam,
  mau
});
const tron = (x?: any, y?: any, r?: any) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
export const NGUYEN_LIEU_PHANG = [{
  ma: "person_standing",
  ten: "Ng\u01B0\u1EDDi \u0111\u1EE9ng",
  tuKhoa: "con ng\u01B0\u1EDDi nh\xE2n v\u1EADt \u0111\u1EE9ng",
  manh: [nguyen_lieu_phang_manh("than", "Th\xE2n v\xE0 ch\xE2n", "M40 36Q50 30 60 36L66 62L58 65L56 90H47L46 65L42 90H33L38 60L32 60Z", "M46 46L45 65", [50, 58], "#386e76"), nguyen_lieu_phang_manh("dau", "\u0110\u1EA7u", tron(50, 20, 11), "", [50, 31], "#d99f7d"), nguyen_lieu_phang_manh("tay", "Tay", "M39 37L31 58L24 74L18 70L26 53L31 35Z M60 36L69 50L79 55L75 62L62 55L53 41Z", "", [58, 37], "#b85c44")]
}, {
  ma: "person_sitting",
  ten: "Ng\u01B0\u1EDDi ng\u1ED3i l\xE0m vi\u1EC7c",
  tuKhoa: "c\xF4ng vi\u1EC7c t\u1EADp trung h\u1ECDc ng\u1ED3i b\xE0n m\xE1y t\xEDnh",
  manh: [nguyen_lieu_phang_manh("than", "Ng\u01B0\u1EDDi v\xE0 gh\u1EBF", "M20 42Q28 34 37 42L44 60L62 66L69 90H59L50 74L28 70Z M12 65H23V90H16Z", "M20 69H45", [28, 61], "#386e76"), nguyen_lieu_phang_manh("dau", "\u0110\u1EA7u", tron(28, 24, 11), "", [28, 35], "#d99f7d"), nguyen_lieu_phang_manh("ban", "B\xE0n v\xE0 m\xE1y t\xEDnh", "M48 40H86V61H48Z M44 65H91V71H86V92H80V71H53V92H47V71H44Z", "M53 45H81V56H53Z M35 47L47 60H62", [66, 65], "#c28d43")]
}, {
  ma: "person_walking",
  ten: "Ng\u01B0\u1EDDi b\u01B0\u1EDBc \u0111i",
  tuKhoa: "h\xE0nh tr\xECnh b\u01B0\u1EDBc ti\u1EBFn \u0111i b\u1ED9 thay \u0111\u1ED5i",
  manh: [nguyen_lieu_phang_manh("than", "Th\xE2n", "M44 34L58 38L54 61L65 81L58 88L43 66L34 87L25 83L40 57Z", "", [48, 56], "#386e76"), nguyen_lieu_phang_manh("dau", "\u0110\u1EA7u", tron(53, 20, 10), "", [53, 30], "#d99f7d"), nguyen_lieu_phang_manh("tay", "Tay", "M43 36L29 48L18 47L17 55L33 58L50 44Z M57 39L67 53L81 54L81 62L62 60L50 47Z", "", [50, 40], "#b85c44")]
}, {
  ma: "hand_holding",
  ten: "B\xE0n tay c\u1EA7m",
  tuKhoa: "n\u1EAFm gi\u1EEF trao nh\u1EADn h\u1ED7 tr\u1EE3 c\u1EA7m",
  manh: [nguyen_lieu_phang_manh("than", "L\xF2ng b\xE0n tay", "M19 63L35 46Q40 42 44 47L36 59L65 55Q81 49 84 55Q87 60 77 65L57 76L29 81Z", "M36 60L53 59", [35, 67], "#d99f7d"), nguyen_lieu_phang_manh("co", "C\u1ED5 tay", "M10 64L24 61L33 83L17 90Z", "", [24, 77], "#386e76")]
}, {
  ma: "head_profile",
  ten: "\u0110\u1EA7u ng\u01B0\u1EDDi nh\xECn nghi\xEAng",
  tuKhoa: "t\u01B0 duy suy ngh\u0129 t\xE2m tr\xED nh\u1EADn th\u1EE9c \u0111\u1EA7u n\xE3o",
  manh: [nguyen_lieu_phang_manh("than", "M\u1EB7t v\xE0 c\u1ED5", "M27 44L72 40L79 54L89 59L79 65L79 76L62 78L63 91H32L36 72Q21 61 27 44Z", "M72 52h3 M63 69h12", [50, 65], "#d99f7d"), nguyen_lieu_phang_manh("nap", "Ph\u1EA7n \u0111\u1EC9nh \u0111\u1EA7u", "M27 44Q21 17 49 12Q75 9 76 40L63 44L53 40L41 44Z", "M30 37Q47 21 68 32", [27, 42], "#386e76")]
}, {
  ma: "eye_focus",
  ten: "Con m\u1EAFt quan s\xE1t",
  tuKhoa: "quan s\xE1t ch\xFA \xFD nh\xECn t\u1EADp trung nh\u1EADn bi\u1EBFt",
  manh: [nguyen_lieu_phang_manh("than", "M\xED m\u1EAFt", "M9 50Q50 9 91 50Q50 91 9 50Z", "M9 50Q50 23 91 50", [50, 50], "#f0d8ad"), nguyen_lieu_phang_manh("dong-tu", "\u0110\u1ED3ng t\u1EED", tron(50, 50, 19), tron(50, 50, 8), [50, 50], "#386e76")]
}, {
  ma: "clock_alarm",
  ten: "\u0110\u1ED3ng h\u1ED3 b\xE1o th\u1EE9c",
  tuKhoa: "th\u1EDDi gian tr\u1EC5 h\u1EA1n b\xE1o th\u1EE9c g\u1EA5p",
  manh: [nguyen_lieu_phang_manh("than", "M\u1EB7t v\xE0 ch\xE2n", tron(50, 53, 31) + "M29 78L21 90H30L36 81Z M64 81L70 90H79L71 78Z", "", [50, 53], "#dba744"), nguyen_lieu_phang_manh("kim", "Kim \u0111\u1ED3ng h\u1ED3", "M48 31H52V51L66 60L63 65L48 55Z", "", [50, 53], "#386e76"), nguyen_lieu_phang_manh("chuong", "Hai chu\xF4ng", "M16 22Q26 5 41 18L21 34Z M59 18Q74 5 84 22L79 34Z", "", [50, 23], "#b85c44")]
}, {
  ma: "document_plan",
  ten: "B\u1EA3n k\u1EBF ho\u1EA1ch",
  tuKhoa: "t\xE0i li\u1EC7u gi\u1EA5y k\u1EBF ho\u1EA1ch c\xF4ng vi\u1EC7c b\xE1o c\xE1o",
  manh: [nguyen_lieu_phang_manh("than", "T\u1EDD gi\u1EA5y", "M22 10H64L80 27V91H22Z", "M32 43H69 M32 54H69 M32 65H62 M32 76H66", [50, 50], "#eee2c4"), nguyen_lieu_phang_manh("goc", "G\xF3c g\u1EA5p", "M64 10V27H80Z", "", [64, 27], "#b85c44")]
}, {
  ma: "checklist_board",
  ten: "B\u1EA3ng danh s\xE1ch",
  tuKhoa: "danh s\xE1ch nhi\u1EC7m v\u1EE5 ki\u1EC3m tra ho\xE0n th\xE0nh",
  manh: [nguyen_lieu_phang_manh("than", "B\u1EA3ng k\u1EB9p", "M20 17H80V93H20Z", "M32 37h9v9h-9Z M32 58h9v9h-9Z M32 79h9v9h-9Z M48 41H70 M48 62H70 M48 83H70", [50, 55], "#dba744"), nguyen_lieu_phang_manh("kep", "K\u1EB9p tr\xEAn", "M35 10H65V27H35Z", "", [50, 18], "#386e76"), nguyen_lieu_phang_manh("dau", "D\u1EA5u ki\u1EC3m", "M29 39L35 45L45 32L49 35L36 52L25 43Z", "", [36, 42], "#386e76")]
}, {
  ma: "lightbulb_idea",
  ten: "B\xF3ng \u0111\xE8n \xFD t\u01B0\u1EDFng",
  tuKhoa: "\xFD t\u01B0\u1EDFng hi\u1EC3u bi\u1EBFt s\xE1ng t\u1EA1o gi\u1EA3i ph\xE1p",
  manh: [nguyen_lieu_phang_manh("than", "B\u1EA7u \u0111\xE8n", "M33 66Q32 59 23 48Q10 19 38 11Q67 2 78 25Q85 43 68 60L66 66Z", "M44 66V47L34 35 M56 66V47L66 35", [50, 42], "#dba744"), nguyen_lieu_phang_manh("dui", "\u0110ui \u0111\xE8n", "M34 70H66V82L59 90H41L34 82Z", "M37 76H63", [50, 72], "#386e76")]
}, {
  ma: "target_bullseye",
  ten: "Bia m\u1EE5c ti\xEAu v\xE0 m\u0169i t\xEAn",
  tuKhoa: "m\u1EE5c ti\xEAu \u0111\xEDch t\u1EADp trung \u0111\u1ECBnh h\u01B0\u1EDBng",
  manh: [nguyen_lieu_phang_manh("than", "Bia", tron(48, 52, 35), tron(48, 52, 23) + tron(48, 52, 10), [48, 52], "#b85c44"), nguyen_lieu_phang_manh("ten", "M\u0169i t\xEAn", "M49 50L78 21L78 10L85 15L94 15L90 24L85 25L56 55L58 63L44 58L40 43Z", "", [49, 52], "#386e76")]
}, {
  ma: "smartphone",
  ten: "\u0110i\u1EC7n tho\u1EA1i",
  tuKhoa: "\u0111i\u1EC7n tho\u1EA1i th\xF4ng b\xE1o m\xE0n h\xECnh m\u1EA1ng x\xE3 h\u1ED9i",
  manh: [nguyen_lieu_phang_manh("than", "Th\xE2n m\xE1y", "M30 7H70Q77 7 77 14V87Q77 94 70 94H30Q23 94 23 87V14Q23 7 30 7Z", "M42 13H58 M47 87H53", [50, 50], "#386e76"), nguyen_lieu_phang_manh("man", "M\xE0n h\xECnh", "M29 22H71V79H29Z", "M35 35H64 M35 44H60 M35 53H64 M35 62H54", [50, 50], "#eee2c4")]
}, {
  ma: "notification_bell",
  ten: "Chu\xF4ng th\xF4ng b\xE1o",
  tuKhoa: "th\xF4ng b\xE1o gi\xE1n \u0111o\u1EA1n nh\u1EAFc nh\u1EDF chu\xF4ng",
  manh: [nguyen_lieu_phang_manh("than", "V\xF2m chu\xF4ng", "M18 73L27 62V42Q26 21 45 18V11H55V18Q74 21 73 42V62L82 73Z", "M30 65H70", [50, 23], "#b85c44"), nguyen_lieu_phang_manh("qua", "Qu\u1EA3 l\u1EAFc", "M39 79H61Q59 93 50 93Q41 93 39 79Z", "", [50, 78], "#dba744")]
}, {
  ma: "coin_stack",
  ten: "Ch\u1ED3ng ti\u1EC1n xu",
  tuKhoa: "ti\u1EC1n xu t\xEDch l\u0169y thu nh\u1EADp ti\u1EC1n b\u1EA1c",
  manh: [nguyen_lieu_phang_manh("than", "Ch\u1ED3ng xu", "M17 55Q50 40 83 55V84Q50 99 17 84Z", "M17 65Q50 80 83 65 M17 75Q50 90 83 75", [50, 74], "#dba744"), nguyen_lieu_phang_manh("xu", "\u0110\u1ED3ng xu tr\xEAn", "M17 44Q50 26 83 44V55Q50 72 17 55Z", "M17 44Q50 62 83 44 M31 43Q50 34 69 43Q50 52 31 43Z", [50, 44], "#eee2c4")]
}, {
  ma: "wallet_bag",
  ten: "V\xED ti\u1EC1n",
  tuKhoa: "v\xED t\xFAi ti\u1EC1n chi ti\xEAu ti\u1EBFt ki\u1EC7m ng\xE2n s\xE1ch",
  manh: [nguyen_lieu_phang_manh("than", "Th\xE2n v\xED", "M12 31L78 20V33H88V86H12Z", "M18 38H81 M18 77H81", [50, 57], "#b85c44"), nguyen_lieu_phang_manh("nap", "N\u1EAFp v\xED", "M60 49H92V70H60Q53 60 60 49Z", tron(68, 59, 3), [84, 59], "#dba744")]
}, {
  ma: "price_tag",
  ten: "Th\u1EBB gi\xE1",
  tuKhoa: "gi\xE1 c\u1EA3 gi\xE1 tr\u1ECB mua b\xE1n m\u1ECF neo",
  manh: [nguyen_lieu_phang_manh("than", "Nh\xE3n gi\xE1", "M15 30H65L91 53L65 78H15Z", tron(70, 53, 5) + "M26 44H53 M26 57H48", [50, 53], "#dba744"), nguyen_lieu_phang_manh("day", "D\xE2y treo", "M73 51Q99 24 83 12L80 17Q92 27 70 47Z", "", [72, 50], "#386e76")]
}, {
  ma: "lock_and_key",
  ten: "\u1ED4 kh\xF3a v\xE0 ch\xECa kh\xF3a",
  tuKhoa: "kh\xF3a b\u1EA3o v\u1EC7 m\u1EDF gi\u1EA3i ph\xE1p r\xE0o c\u1EA3n",
  manh: [nguyen_lieu_phang_manh("than", "Th\xE2n \u1ED5 kh\xF3a", "M12 43H60V87H12Z", tron(36, 60, 5) + "M34 63H38V73H34Z", [36, 65], "#dba744"), nguyen_lieu_phang_manh("cang", "C\xE0ng kh\xF3a", "M20 43V24Q20 8 36 8Q52 8 52 24V43H45V24Q45 16 36 16Q27 16 27 24V43Z", "", [24, 42], "#386e76"), nguyen_lieu_phang_manh("chia", "Ch\xECa kh\xF3a", tron(79, 29, 12) + "M75 40H83V79H91V87H75Z", tron(79, 29, 5), [79, 29], "#b85c44")]
}, {
  ma: "wall_barrier",
  ten: "T\u01B0\u1EDDng r\xE0o ch\u1EAFn",
  tuKhoa: "r\xE0o c\u1EA3n t\u01B0\u1EDDng ch\u01B0\u1EDBng ng\u1EA1i ng\u0103n c\xE1ch",
  manh: [nguyen_lieu_phang_manh("than", "T\u01B0\u1EDDng g\u1EA1ch", "M8 18H92V88H8Z", "M8 40H92 M8 64H92 M35 18V40 M65 18V40 M23 40V64 M52 40V64 M80 40V64 M36 64V88 M66 64V88", [50, 53], "#b85c44"), nguyen_lieu_phang_manh("chan", "Ch\xE2n t\u01B0\u1EDDng", "M4 88H96V94H4Z", "", [50, 88], "#386e76")]
}, {
  ma: "balance_scale",
  ten: "C\xE2n \u0111\xF2n b\u1EA9y",
  tuKhoa: "c\xE2n b\u1EB1ng \u0111\xE1nh \u0111\u1ED5i \xE1p l\u1EF1c ph\xE2n b\u1ED5",
  manh: [nguyen_lieu_phang_manh("than", "Tr\u1EE5 c\xE2n", "M46 20H54V83H70V91H30V83H46Z", "", [50, 50], "#386e76"), nguyen_lieu_phang_manh("don", "\u0110\xF2n v\xE0 \u0111\u0129a c\xE2n", "M10 29H90V35H10Z M12 35L1 65H23Z M77 65L88 35L99 65Z", "M1 65Q12 80 23 65 M77 65Q88 80 99 65", [50, 32], "#dba744")]
}, {
  ma: "knot_tangle",
  ten: "N\xFAt d\xE2y r\u1ED1i",
  tuKhoa: "r\u1ED1i r\u1EAFm qu\xE1 t\u1EA3i n\xFAt th\u1EAFt kh\xF3 kh\u0103n suy ngh\u0129",
  manh: [nguyen_lieu_phang_manh("than", "S\u1EE3i d\xE2y r\u1ED1i", "", "M5 55C28 55 20 13 47 14C84 15 75 81 44 75C8 68 42 30 63 39C92 51 66 95 46 84C18 66 63 16 81 35C94 52 82 68 95 55", [50, 50], "#b85c44"), nguyen_lieu_phang_manh("dau", "Hai \u0111\u1EA7u d\xE2y", "", "M5 55H15 M85 55H95", [50, 50], "#386e76")]
}];
const DAU_NGUYEN_LIEU_PHANG = {
  phienBan: 1,
  ds: NGUYEN_LIEU_PHANG.map((n?: any) => ({
    ma: n.ma,
    manh: n.manh.map((m?: any) => m.ma)
  }))
};
export function timNguyenLieuPhang(ma?: any) {
  return NGUYEN_LIEU_PHANG.find((n?: any) => n.ma === ma);
}
const MAU_DUNG_NGUYEN_LIEU = ["ban-den-chieu-bong", "tap-chi-cat-dan", "tia-sang-duong-dan", "kinh-lup-soi-chi-tiet", "dai-truyen-tranh", "san-khau-mua-roi", "bang-chuyen-y-tuong", "vong-xoay-kham-pha", "sach-lat-ke-chuyen"];
const dungNguyenLieuPhang = (id?: any) => MAU_DUNG_NGUYEN_LIEU.includes(id ?? "");
function huongDanNguyenLieuPhang(goi: any = "ba m\u1EABu m\u1EDBi") {
  return `
KHO NGUY\xCAN LI\u1EC6U PH\u1EB2NG v1 (h\xECnh t\u1EF1 v\u1EBD th\u1EADt, KH\xD4NG ph\u1EA3i c\u1EA3nh s\u1EB5n):
${NGUYEN_LIEU_PHANG.map((n?: any) => `${n.ma}: ${n.ten}, b\u1ED9 ph\u1EADn ${n.manh.map((m?: any) => m.ma).join("/")}`).join("\n")}
V\u1EDBi ${goi} CH\u1EC8 d\xF9ng v\u1EADt hinh:"nguyen-lieu", thamSo:[c\u1EE1] (.2..4); nguyenLieu:{ma:"smartphone",phan:"toan-bo",bong:"wall_barrier"}. phan m\u1EB7c \u0111\u1ECBnh toan-bo ho\u1EB7c \u0111\xFAng m\xE3 b\u1ED9 ph\u1EADn trong b\u1EA3ng; bong t\xF9y ch\u1ECDn l\xE0 m\xE3 h\xECnh \u1EA9n d\u1EE5, ch\u1EC9 B\xE0n \u0111\xE8n s\u1EED d\u1EE5ng. Kh\xF4ng URL/SVG/path/code ri\xEAng, kh\xF4ng field l\u1EA1. M\u1ECDi v\u1EADt v\u1EABn B\u1EAET BU\u1ED8C c\xF3 vatLieu nh\u01B0 API chung, k\u1EC3 c\u1EA3 khi d\xF9ng m\xE0u s\u1EB5n c\u1EE7a m\u1EA3nh c\u1EAFt. V\xED d\u1EE5 v\u1EADt \u0111\u1EA7y \u0111\u1EE7: {id:"dt",hinh:"nguyen-lieu",thamSo:[1],nguyenLieu:{ma:"smartphone",phan:"toan-bo"},vatLieu:{mau:"#f6f7eb",nham:1,kimLoai:0,van:"tron"},viTri:[0,2,0],goc:[0,0,0],tiLe:[1,1,1],mo:1}. M\u1ECDi c\xF4ng th\u1EE9c mo/net ph\u1EA3i k\u1EB9p Math.max(0,Math.min(1,x)) \u1EDF c\u1EA3 tr\u01B0\u1EDBc/sau pha, kh\xF4ng ch\u1EC9 khung gi\u1EEFa. H\xECnh chu\u1EA9n r\u1ED9ng/cao t\u1ED1i \u0111a2\u0111\u01A1n v\u1ECB, g\u1ED1c gi\u1EEFa h\xECnh. Ch\u1ECDn h\xECnh \u0111\xFAng ngh\u0129a, t\u1EF1 gh\xE9p/chuy\u1EC3n \u0111\u1ED9ng theo l\u1EDDi; kh\xF4ng b\u1EAFt m\u1ECDi b\xE0i d\xF9ng c\xF9ng ba v\u1EADt. C\xF3 th\u1EC3 d\xF9ng nhi\u1EC1u v\u1EADt c\xF9ng ma nh\u01B0ng id kh\xE1c; khi t\xE1ch b\u1ED9 ph\u1EADn ph\u1EA3i c\xF9ng v\u1ECB tr\xED/c\u1EE1/g\xF3c \u0111\u1EC3 gi\u1EEF neo, r\u1ED3i chuy\u1EC3n b\u1ED9 ph\u1EADn c\u1EA7n t\xE1c \u0111\u1ED9ng. Kh\xF4ng v\u1EBD l\u1EA1i b\u1ED9 ph\u1EADn c\xF2n gi\u1EEF trong toan-bo g\xE2y tr\xF9ng. net:[t\u1EEB,\u0111\u1EBFn] trong0..1,t\u1EEB<=\u0111\u1EBFn \u0111i\u1EC1u khi\u1EC3n r\xFAt/v\u1EBD n\xE9t m\u1EABu Tia s\xE1ng, m\u1EB7c \u0111\u1ECBnh[0,1]. phongBong:.6..3 v\xE0 den:[x,y] (chu\u1EA9n h\xF3a0..1 trong s\xE2n kh\u1EA5u) \u0111i\u1EC1u khi\u1EC3n b\xF3ng/ngu\u1ED3n s\xE1ng \u1EDF B\xE0n \u0111\xE8n, m\u1EB7c \u0111\u1ECBnh phongBong1.6/den[.12,.75]. viTri/goc/tiLe/mo/vaiTro v\xE0 mocCau d\xF9ng nh\u01B0 API chung. Gi\u1EEF camera ch\xEDnh di\u1EC7n [0,2,12] nh\xECn[0,2,0], m\u1ECDi v\u1EADt n\u1EB1m XY,z=0. Kh\xF4ng d\u1EF1ng n\u1EC1n/b\u1EC7/th\u1EBB thay ch\u1EE7 th\u1EC3; app t\u1EF1 d\u1EF1ng n\u1EC1n v\xE0 \xE1nh s\xE1ng. H\xECnh m\u1EDBi ngo\xE0i kho ph\u1EA3i n\xF3i r\xF5 gi\u1EDBi h\u1EA1n, kh\xF4ng b\u1ECBa m\xE3. Th\u1EC3 hi\u1EC7n thay \u0111\u1ED5i c\xF3 ngh\u0129a xuy\xEAn c\xE1c m\u1ED1c c\xE2u, kh\xF4ng ch\u1EC9 l\u1EAFc/xoay trang tr\xED.`;
}
