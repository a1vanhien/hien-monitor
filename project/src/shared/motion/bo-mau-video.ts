import { CAC_MAU_MOTION, MAU_MOTION_DAU, timMauMotion } from "../mau-motion";
/* unused harmony import specifier */
var bo_mau_video_timMauMotion;
/* unused harmony import specifier */
var bo_mau_video_nhomMauMotion;
/* unused harmony import specifier */
var bo_mau_video_laMauKeChuyen;
/* unused harmony import specifier */
var bo_mau_video_yeuCauMauTrinhBay;
/* unused harmony import specifier */
var bo_mau_video_dungNguyenLieuPhang;
/* unused harmony import specifier */
var bo_mau_video_MAU_BIEN_TAP_DAC_BIET;
/* unused harmony import specifier */
var bo_mau_video_MAU_NET_TAY;
/* unused harmony import specifier */
var bo_mau_video_HUONG_DAN_NET_TAY;
/* unused harmony import specifier */
var bo_mau_video_MAU_NGUOI_QUE;
/* unused harmony import specifier */
var bo_mau_video_HUONG_DAN_NGUOI_QUE;
/* unused harmony import specifier */
var bo_mau_video_MAU_NGUOI_QUE_DIEN_ANH;
/* unused harmony import specifier */
var bo_mau_video_HUONG_DAN_NGUOI_QUE_DIEN_ANH;
/* unused harmony import specifier */
var bo_mau_video_MAU_CAT_GIAY;
/* unused harmony import specifier */
var bo_mau_video_HUONG_DAN_CAT_GIAY;
/* unused harmony import specifier */
var bo_mau_video_MAU_XE_GOTHIC;
/* unused harmony import specifier */
var bo_mau_video_HUONG_DAN_BAN_VE_3D;
/* unused harmony import specifier */
var bo_mau_video_timPhongCachDacBiet;
/* unused harmony import specifier */
var bo_mau_video_huongDanPhongCachDacBiet;
/* unused harmony import specifier */
var bo_mau_video_timMauYoutube;
/* unused harmony import specifier */
var bo_mau_video_huongDanMauYoutube;
/* unused harmony import specifier */
var bo_mau_video_MAU_THU_VIEN_HOAT_HINH;
/* unused harmony import specifier */
var bo_mau_video_timMauMaNgoai;
const DAU_BO_MAU_VIDEO = CAC_MAU_MOTION.map((m?: any) => ({
  id: m.id,
  phienBan: m.phienBan,
  kieu: m.kieu
}));
function kiemCauTrucBoMau(raw?: any, dau?: any, soCau?: any) {
  if ((dau == null ? void 0 : dau.id) !== "cuon-tranh-lien-hoan") return;
  const canh = raw == null ? void 0 : raw.canh;
  if (!Array.isArray(canh) || canh.length !== soCau || canh.some((c?: any, i?: any) => !Array.isArray(c.cau) || c.cau.length !== 1 || c.cau[0] !== i + 1)) throw new Error("Cu\u1ED9n tranh c\u1EA7n \u0111\xFAng m\u1ED9t c\u1EA3nh cho m\u1ED7i c\xE2u, canh[i].cau=[i+1]; gi\u1EEF h\xECnh \u0111\u1EA7y \u0111\u1EE7 \u1EDF \u0111\u1EA7u/cu\u1ED1i \u0111\u1EC3 cu\u1ED9n n\u1ED1i li\xEAn t\u1EE5c.");
}
export function docDauMauVideo(v?: any) {
  if (v === void 0) return void 0;
  const d = v;
  if (!d || typeof d.id !== "string" || !Number.isSafeInteger(d.phienBan)) throw new Error("Th\xF4ng tin m\u1EABu video kh\xF4ng h\u1EE3p l\u1EC7.");
  if (d.id === MAU_MOTION_DAU && d.phienBan === 1) return void 0;
  const mau = timMauMotion(d.id);
  if (!mau || d.phienBan !== mau.phienBan) throw new Error("Phi\xEAn b\u1EA3n m\u1EABu ch\u01B0a \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3. C\u1EADp nh\u1EADt \u1EE9ng d\u1EE5ng \u0111\u1EC3 m\u1EDF \u0111\xFAng m\u1EABu c\u1EE7a d\u1EF1 \xE1n.");
  return {
    id: mau.id,
    phienBan: mau.phienBan
  };
}
function cauHinhTheoMau(cfg?: any, dau?: any) {
  const d = docDauMauVideo(dau);
  if (!d) return cfg;
  const mau = bo_mau_video_timMauMotion(d.id);
  if (d.id === bo_mau_video_MAU_THU_VIEN_HOAT_HINH) return {
    ...cfg,
    cachTaoHinh: "ai-code",
    cachTimVat: "kho-canh",
    cachChonCanhMotion: void 0,
    maCanhMotion: void 0,
    cachTaoChuMotion: void 0,
    mauRiengMotion: void 0
  };
  if (bo_mau_video_nhomMauMotion(d.id) === "dac-biet") return {
    ...cfg,
    ...mau.macDinh,
    cachTaoHinh: "ai-code",
    cachTimVat: "kho-canh",
    cachChonCanhMotion: void 0,
    maCanhMotion: void 0,
    cachTaoChuMotion: void 0,
    maMauChuMotion: void 0,
    cachChonMauChuMotion: void 0,
    lanSangTaoChuMotion: void 0
  };
  if (mau.kieu === "giai-thich") return cfg;
  if (cfg.cachTaoHinh !== "ai-code") throw new Error("M\u1EABu n\xE0y d\xF9ng AI t\u1EF1 thi\u1EBFt k\u1EBF. Ch\u1ECDn l\u1EA1i c\xE1ch t\u1EA1o h\xECnh trong c\xE0i \u0111\u1EB7t.");
  return {
    ...cfg,
    ...mau.macDinh
  };
}
function huongDanBoMau(dau?: any) {
  if (bo_mau_video_timMauMaNgoai(dau == null ? void 0 : dau.id)) return "\nM\xE3 m\u1EABu ngo\xE0i: ch\u1EC9 \u0111i\u1EC1n n\u1ED9i dung c\xF3 th\u1EADt; kh\xF4ng vi\u1EBFt l\u1EA1i m\xE3 ho\u1EB7c \u0111\u1ED5i b\u1ED1 c\u1EE5c ngu\u1ED3n.";
  const d = docDauMauVideo(dau);
  if (!d) return "";
  const m = bo_mau_video_timMauMotion(d.id);
  if (d.id === bo_mau_video_MAU_THU_VIEN_HOAT_HINH) return "\nD\xF9ng \u0111\xFAng nh\xE2n v\u1EADt v\xE0 \u0111\u1ED9ng t\xE1c trong th\u01B0 vi\u1EC7n mi\u1EC5n ph\xED; AI l\u1EADp c\u1EA3nh, kh\xF4ng t\u1EF1 vi\u1EBFt code v\u1EBD l\u1EA1i nh\xE2n v\u1EADt.";
  const chung = `
B\u1ED8 M\u1EAAU VIDEO \u0110\xC3 CH\u1ECCN: ${m.id}, phi\xEAn b\u1EA3n ${m.phienBan}, ${m.ten}.
Gi\u1EEF NGUY\xCAN l\u1EDDi \u0111\u1ECDc; m\u1EABu \u0111\u1ECBnh h\u01B0\u1EDBng h\xECnh, kh\xF4ng t\u1EF1 vi\u1EBFt th\xEAm n\u1ED9i dung ho\u1EB7c b\u1ECBa s\u1ED1 li\u1EC7u. C\xF9ng m\u1ED9t b\u1ED9 v\u1EADt, m\xE0u v\xE0 quan h\u1EC7 ph\u1EA3i nh\u1EA5t qu\xE1n xuy\xEAn b\xE0i.`;
  const youtube = bo_mau_video_timMauYoutube(d.id);
  if (youtube) return chung + "\n" + bo_mau_video_huongDanMauYoutube(youtube);
  if (bo_mau_video_timPhongCachDacBiet(d.id)) return chung + "\n" + bo_mau_video_huongDanPhongCachDacBiet(d.id);
  if (d.id === bo_mau_video_MAU_NET_TAY) return chung + "\n" + bo_mau_video_HUONG_DAN_NET_TAY;
  if (d.id === bo_mau_video_MAU_NGUOI_QUE) return chung + "\n" + bo_mau_video_HUONG_DAN_NGUOI_QUE;
  if (d.id === bo_mau_video_MAU_NGUOI_QUE_DIEN_ANH) return chung + "\n" + bo_mau_video_HUONG_DAN_NGUOI_QUE_DIEN_ANH;
  if (d.id === bo_mau_video_MAU_XE_GOTHIC) return chung + "\n" + bo_mau_video_HUONG_DAN_BAN_VE_3D;
  if (d.id === bo_mau_video_MAU_CAT_GIAY) return chung + "\n" + bo_mau_video_HUONG_DAN_CAT_GIAY;
  if (d.id === bo_mau_video_MAU_BIEN_TAP_DAC_BIET) return chung + "\nD\xF9ng thi\u1EBFt k\u1EBF bi\xEAn t\u1EADp c\xF3 s\u1EB5n. Ch\u1EC9 tr\xEDch l\u1EDDi th\xE0nh ti\xEAu \u0111\u1EC1 v\xE0 nh\xE3n; kh\xF4ng t\u1EF1 vi\u1EBFt code ho\u1EB7c thay ki\u1EC3u ch\u1EEF, m\xE0u v\xE0 b\u1ED1 c\u1EE5c.";
  if (bo_mau_video_dungNguyenLieuPhang(m.id)) return chung + "\n" + bo_mau_video_yeuCauMauTrinhBay(m.macDinh.mauTrinhBayMotion) + "\n" + (["chieu-bong", "cat-dan", "net-sang"].includes(m.kieu) ? "Ba m\u1EABu m\u1EDBi" : "M\u1EABu n\xE0y") + ' d\xF9ng h\xECnh ph\u1EB3ng c\xF3 s\u1EB5n l\xE0m nguy\xEAn li\u1EC7u, thay y\xEAu c\u1EA7u t\u1EF1 v\u1EBD m\u1ECDi b\u1ED9 ph\u1EADn \u1EDF API chung. AI v\u1EABn t\u1EF1 thi\u1EBFt k\u1EBF c\u1EA3nh/quan h\u1EC7/chuy\u1EC3n \u0111\u1ED9ng theo l\u1EDDi. Gi\u1EEF n\u1EC1n/nenPhu \u0111\xFAng m\xE0u c\u1EE7a m\u1EABu, myThuat.boCuc="chu-tren", hienSan=false, suong=false. Kh\xF4ng s\u1EEDa l\u1EDDi ho\u1EB7c t\u1EF1 th\xEAm k\u1EBFt qu\u1EA3/d\u1EA5u ho\xE0n th\xE0nh. \u01AFu ti\xEAn c\xF9ng m\u1ED9t c\u1EA3nh xuy\xEAn nhi\u1EC1u c\xE2u n\u1EBFu gi\u1EEF \u0111\u01B0\u1EE3c m\u1EA1ch; kh\xF4ng b\u1EAFt bu\u1ED9c m\u1ED7i c\xE2u thay m\u1ED9t \u0111\u1ED3 v\u1EADt.';
  if (bo_mau_video_laMauKeChuyen(m.kieu)) return chung + "\n" + bo_mau_video_yeuCauMauTrinhBay(m.macDinh.mauTrinhBayMotion) + `
TH\u1EC2 HI\u1EC6N B\u1EAET BU\u1ED8C: d\xF9ng sanKhau.myThuat.boCuc="chu-tren", hienSan=false, suong=false. Ch\u1ECDn nen v\xE0 nenPhu c\xF9ng m\xE0u s\xE1ng/trung t\xEDnh \u0111\u1EC3 h\xECnh kh\xF4ng b\u1ECB n\u1EC1n t\u1ED1i chia c\u1EAFt v\u1EDBi khung. Gi\u1EEF ch\u1EE7 th\u1EC3 \u0111\u1EE7 l\u1EDBn, \u01B0u ti\xEAn t\u01B0\u01A1ng t\xE1c v\xE0 di\u1EC5n bi\u1EBFn theo mocCau. C\xE1c th\u1EBB/tr\xEDch l\u1EDDi c\u1EE7a app b\xE1m m\u1ED1c c\xE2u/c\u1EE5m, ch\u01B0a c\u0103n ch\xEDnh x\xE1c t\u1EEBng t\u1EEB; kh\xF4ng h\u1EE9a \u0111\u1ED3ng b\u1ED9 t\u1EEBng t\u1EEB. M\u1ECDi h\xECnh/s\u1ED1/quan h\u1EC7 ph\u1EA3i d\u1EF1a v\xE0o k\u1ECBch b\u1EA3n; kh\xF4ng th\xEAm th\xE0nh c\xF4ng, ph\u1EA3n h\u1ED3i ho\u1EB7c s\u1ED1 li\u1EC7u ch\u01B0a n\xEAu. Kh\xF4ng t\u1EF1 t\u1EA1o text ho\u1EB7c t\xE0i nguy\xEAn \u1EA3nh/URL. App \u0111\xE3 c\xF3 khung m\u1EABu ri\xEAng, code t\u1EADp trung v\xE0o h\xECnh minh h\u1ECDa b\xEAn trong.`;
  if (m.kieu === "so-do") return chung + `
TH\u1EC2 HI\u1EC6N B\u1EAET BU\u1ED8C: s\u01A1 \u0111\u1ED3 quy tr\xECnh nh\xECn ch\xEDnh di\u1EC7n ho\u1EB7c h\u01A1i nghi\xEAng. D\xF9ng c\xE1c tr\u1EA1m/b\u01B0\u1EDBc c\xF3 quan h\u1EC7 v\u1EDBi n\u1ED9i dung, li\xEAn k\u1EBFt b\u1EB1ng \u0111\u01B0\u1EDDng/m\u0169i t\xEAn/h\u1EA1t t\xEDn hi\u1EC7u; th\u1EC3 hi\u1EC7n ti\u1EBFn tr\xECnh theo \u0111\xFAng l\u1EDDi t\u1EEBng c\xE2u. Gi\u1EEF c\xE1c tr\u1EA1m \u0111\xE3 gi\u1EDBi thi\u1EC7u trong c\xF9ng b\u1ED1i c\u1EA3nh, t\xEDn hi\u1EC7u \u0111i t\u1EEB b\u01B0\u1EDBc tr\u01B0\u1EDBc t\u1EDBi b\u01B0\u1EDBc sau; kh\xF4ng thay quy tr\xECnh b\u1EB1ng m\xF4 h\xECnh \u0111\u1ED3 v\u1EADt tr\xEAn b\u1EC7. N\u1EBFu k\u1ECBch b\u1EA3n kh\xF4ng li\u1EC7t k\xEA b\u01B0\u1EDBc, minh h\u1ECDa quan h\u1EC7 nguy\xEAn nh\xE2n\u2013k\u1EBFt qu\u1EA3 c\xF3 trong l\u1EDDi, kh\xF4ng b\u1ECBa quy tr\xECnh. Ch\u1ECDn b\u1ED1 c\u1EE5c chu-tren v\xE0 kh\xF4ng s\xE0n; ch\u1EEBa d\u1EA3i d\u01B0\u1EDBi ph\u1EA7n h\xECnh cho \u0111\u01B0\u1EDDng ti\u1EBFn tr\xECnh c\u1EE7a m\u1EABu, kh\xF4ng vi\u1EBFt ch\u1EEF/s\u1ED1 trong code.`;
  if (m.kieu === "du-lieu") return chung + `
TH\u1EC2 HI\u1EC6N B\u1EAET BU\u1ED8C: b\u1ED1 c\u1EE5c \u0111\u1ED1i chi\u1EBFu c\xE2n \u0111\u1ED1i, hai nh\xF3m \u1EDF tr\xE1i v\xE0 ph\u1EA3i, c\xF9ng m\u1ED1c/c\xF9ng t\u1EF7 l\u1EC7 \u0111\u1EC3 so s\xE1nh c\xF4ng b\u1EB1ng. D\xF9ng c\u1ED9t/kh\u1ED1i/l\u01B0\u1EE3ng t\xEDch l\u0169y ho\u1EB7c \u0111\u01B0\u1EDDng xu h\u01B0\u1EDBng \u0111\xFAng d\u1EEF ki\u1EC7n \u0111\u01B0\u1EE3c n\xEAu; chuy\u1EC3n \u0111\u1ED9ng l\xE0m r\xF5 kh\xE1c bi\u1EC7t thay v\xEC ch\u1EC9 xoay \u0111\u1ED3 v\u1EADt. Kh\xF4ng c\xF3 s\u1ED1 trong l\u1EDDi th\xEC ch\u1EC9 d\xF9ng minh h\u1ECDa \u0111\u1ECBnh t\xEDnh, tuy\u1EC7t \u0111\u1ED1i kh\xF4ng b\u1ECBa ph\u1EA7n tr\u0103m, gi\xE1 ho\u1EB7c th\u1EE9 h\u1EA1ng. K\u1ECBch b\u1EA3n kh\xF4ng c\xF3 hai l\u1EF1a ch\u1ECDn th\xEC \u0111\u1ED1i chi\u1EBFu tr\u1EA1ng th\xE1i tr\u01B0\u1EDBc/sau c\xF3 trong n\u1ED9i dung. Ch\u1ECDn b\u1ED1 c\u1EE5c chu-tren, kh\xF4ng s\xE0n, camera ch\xEDnh di\u1EC7n; gi\u1EEF ch\u1EE7 th\u1EC3 \u1EDF hai ph\xEDa \u0111\u01B0\u1EDDng ph\xE2n c\xE1ch trung t\xE2m, kh\xF4ng bi\u1EBFn th\xE0nh m\u1ED9t m\xF4 h\xECnh duy nh\u1EA5t tr\xEAn b\u1EC7. Ch\u1EEF/s\u1ED1 do l\u1EDBp ch\u1EEF chung tr\xECnh b\xE0y, kh\xF4ng v\u1EBD ch\u1EEF trong code.`;
  return chung + `
TH\u1EC2 HI\u1EC6N B\u1EAET BU\u1ED8C: video gi\u1EA3i th\xEDch tr\u1EF1c quan. M\u1ED7i di\u1EC5n bi\u1EBFn ph\u1EA3i l\xE0m r\xF5 \xFD ngh\u0129a ho\u1EB7c nguy\xEAn nh\xE2n\u2013k\u1EBFt qu\u1EA3 c\u1EE7a c\xE2u \u0111ang \u0111\u1ECDc. \u01AFu ti\xEAn t\xECnh hu\u1ED1ng, v\u1EADt quen thu\u1ED9c v\xE0 thay \u0111\u1ED5i nh\xECn th\u1EA5y \u0111\u01B0\u1EE3c; kh\xF4ng ch\u1EC9 trang tr\xED/\u0111\u1ED3 v\u1EADt xoay ho\u1EB7c \u1EA9n d\u1EE5 kh\xF3 gi\u1EA3i m\xE3. Gi\u1EEF t\u1EF1 do ch\u1ECDn kh\xF4ng gian, ch\u1EA5t li\u1EC7u v\xE0 b\u1ED1 c\u1EE5c ph\xF9 h\u1EE3p n\u1ED9i dung. M\u1EDF b\u1EB1ng h\xECnh n\xEAu v\u1EA5n \u0111\u1EC1, ph\xE1t tri\u1EC3n b\u1EB1ng di\u1EC5n bi\u1EBFn gi\u1EA3i th\xEDch, k\u1EBFt b\u1EB1ng h\xECnh t\u1ED5ng k\u1EBFt \u0111\xFAng l\u1EDDi; kh\xF4ng t\u1EF1 th\xEAm c\xE2u m\u1EDF/k\u1EBFt.`;
}
