import { FPS } from "./khoa";
import { HUONG_DAN_NGUYEN_LIEU_CAT_GIAY, HUONG_DAN_VAT_GIAY_RIENG } from "./cat-giay-nguyen-lieu";
export const MAU_CAT_GIAY = "minh-hoa-cat-giay";
export const KIEU_CAT_GIAY = "cat-giay-minh-hoa";
export const CAT_GIAY_API = 3;
const HINH_CAT_GIAY = ["extrude", "sphere", "box", "roundedBox", "cylinder", "cone", "tube", "torus"];
export function mauNenCatGiay(mau?: any) {
  const rgb = [1, 3, 5].map((i?: any) => parseInt(mau.slice(i, i + 2), 16) / 255);
  const sang = rgb.map((v?: any) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return sang[0] * 0.2126 + sang[1] * 0.7152 + sang[2] * 0.0722 >= 0.35 ? mau : "#f4e8ca";
}
export function kiemDuLieuCatGiay(data?: any, moc?: any) {
  var _a;
  if (!((_a = data.sanKhau) == null ? void 0 : _a.myThuat) || data.sanKhau.myThuat.hienSan || data.sanKhau.myThuat.boCuc !== "chu-tren") throw new Error("C\u1EAFt gi\u1EA5y c\u1EA7n b\u1ED1 c\u1EE5c chu-tren, kh\xF4ng s\xE0n v\xE0 s\xE2n kh\u1EA5u \u0111\u1EA7y \u0111\u1EE7.");
  if (!data.mauVat.length || data.mauVat.some((m?: any) => !HINH_CAT_GIAY.includes(m.hinh) || typeof m.vatLieu !== "object")) throw new Error("C\u1EAFt gi\u1EA5y d\xF9ng m\u1EA3ng m\xE0u ri\xEAng v\u1EDBi extrude/sphere/box/roundedBox/cylinder/cone/tube/torus; kh\xF4ng d\xF9ng mesh/lathe/nguyen-lieu ho\u1EB7c v\u1EADt li\u1EC7u kim lo\u1EA1i m\u1EB7c \u0111\u1ECBnh.");
  const canhThieuBoPhan = data.canh.flatMap((c?: any, i?: any) => c.khung.some((k?: any) => k.vat.filter((v?: any) => !v.trangTri && v.o > 0.1).length >= 3) ? [] : [`${i + 1} (${Math.max(0, ...c.khung.map((k?: any) => k.vat.filter((v?: any) => !v.trangTri && v.o > 0.1).length))} b\u1ED9 ph\u1EADn ch\xEDnh)`]);
  if (canhThieuBoPhan.length) throw new Error(`C\u1EA3nh ${canhThieuBoPhan.join(", ")} ch\u01B0a c\xF3 \xEDt nh\u1EA5t 3 b\u1ED9 ph\u1EADn k\u1EC3 chuy\u1EC7n c\xF9ng xu\u1EA5t hi\u1EC7n trong m\u1ED9t khung. B\u1ED5 sung nh\xE2n v\u1EADt, \u0111\u1EA1o c\u1EE5 ho\u1EB7c chi ti\u1EBFt li\xEAn quan \u0111\xFAng k\u1ECBch b\u1EA3n; \u0111\xE1nh vaiTro:"trang-tri" ch\u1EC9 cho n\u1EC1n v\xE0 chi ti\u1EBFt ph\u1EE5. Kh\xF4ng b\u1ECBa s\u1EF1 ki\u1EC7n.`);
  if (data.nguyenLieuCatGiay === 1) {
    const thieu = data.canh.flatMap((c?: any, i?: any) => c.khung.some((k?: any) => k.vat.some((v?: any) => v.o > 0.1 && v.s.every((s?: any) => s > 1e-3) && !v.trangTri && /^cg-(nv|dc|rieng)-/.test(v.ma ?? ""))) ? [] : [i + 1]);
    if (thieu.length) throw new Error(`C\u1EA3nh ${thieu.join(", ")} c\u1EA7n ch\u1EE7 th\u1EC3 t\u1EEB catGiayNhanVat/catGiayDaoCu ho\u1EB7c catGiayVatRieng c\xF3 chi ti\u1EBFt nh\u1EADn di\u1EC7n; kh\xF4ng ch\u1EC9 v\xE0i h\u1ED9p ho\u1EB7c h\u1EADu c\u1EA3nh. Gi\u1EEF \u0111\xFAng k\u1ECBch b\u1EA3n.`);
    if (moc) {
      kiemDiemTuaCatGiay(data);
      kiemTayCamCatGiay(data, moc);
      kiemBoiCanhCatGiay(data, moc);
    }
  }
}
function kiemBoiCanhCatGiay(data?: any, moc?: any) {
  for (const [i, c] of data.canh.entries()) {
    const loi = moc.cau.filter((m?: any) => m.ketThuc * FPS > c.tu && m.batDau * FPS < c.den).map((m?: any) => m.loi).join(" ");
    if (/(?:ngoài|khu|trong)\s+vườn/iu.test(loi) && !/(?:phòng|trong nhà)/iu.test(loi) && c.khung.some((k?: any) => k.vat.some((v?: any) => {
      var _a;
      return v.o > 0.1 && ((_a = v.ma) == null ? void 0 : _a.startsWith("cg-bc-")) && v.ma.endsWith("-khung-cua");
    }))) throw new Error(`C\u1EA3nh ${i + 1}: l\u1EDDi n\xF3i \u1EDF v\u01B0\u1EDDn nh\u01B0ng \u0111ang d\xF9ng b\u1ED1i c\u1EA3nh ph\xF2ng c\xF3 c\u1EEDa s\u1ED5/k\u1EC7. D\xF9ng catGiayBoiCanh v\u1EDBi kieu:'vuon' v\xE0 gi\u1EEF m\xF4i tr\u01B0\u1EDDng \u1EA5y qua c\xE1c c\xE2u li\xEAn quan; kh\xF4ng \u0111\u1ED5i l\u1EDDi \u0111\u1EC3 kh\u1EDBp h\xECnh.`);
  }
}
function kiemDiemTuaCatGiay(data?: any) {
  var _a;
  for (const [i, c] of data.canh.entries()) for (const k of c.khung) {
    const d = ((_a = k.tuongTacCatGiay) == null ? void 0 : _a.daoCu) ?? [];
    for (const vat of d) {
      if (!vat.chan || vat.treo) continue;
      const [x, y] = vat.chan,
        saiSo = 0.08 * vat.co;
      if (Math.abs(y) < saiSo || d.some((b?: any) => b.id !== vat.id && b.matBan && Math.abs(x - b.matBan.tam[0]) < b.matBan.rong / 2 && Math.abs(y - b.matBan.tam[1]) < saiSo)) continue;
      throw new Error(`C\u1EA3nh ${i + 1}: ${vat.kieu} id=${vat.id} \u0111ang l\u01A1 l\u1EEDng/xuy\xEAn m\u1EB7t \u0111\u1EE1, ch\xE2n \u1EDFy=${y.toFixed(3)}. B\xE0n/gh\u1EBF/\u0111\xE8n m\u1EB7c \u0111\u1ECBnh y l\xE0 CH\xC2N, \u0111\u1EB7t y=0tr\xEAn s\xE0n; \u0111\xE8n tr\xEAn b\xE0n chu\u1EA9n y=1.77*coB\xE0n. Ch\u1EADu m\u1EB7c \u0111\u1ECBnh neo s\xE0n theo matDat:0, b\u1ECF neo:"tam" v\xE0 y t\u1EF1 t\xEDnh; \u0111\u1EB7t tr\xEAn b\xE0n d\xF9ng matDat=caoM\u1EB7tB\xE0n. V\u1EDBi neo:"tam", t\xE2mY=caoM\u1EB7t\u0110\u1EE1+.76*coCh\u1EADu. K\xEDnh hi\u1EC3n vi \u0111\u1EB7t t\xE2m cao h\u01A1n m\u1EB7t \u0111\u1EE1 .8*co. V\u1EBD m\u1EB7t \u0111\u1EE1 \u0111\xFAng ch\u1ED7 n\u1EBFu l\u1EDDi c\xF3; ch\u1EC9 d\xF9ng treo:true cho v\u1EADt th\u1EADt s\u1EF1 treo/bay trong k\u1ECBch b\u1EA3n. Kh\xF4ng th\xEAm s\u1EF1 ki\u1EC7n.`);
    }
  }
}
function kiemTayCamCatGiay(data?: any, moc?: any) {
  var _a;
  const mang = [["t\u01B0\u1EDBi", "binh-tuoi"], ["\u0111\u0129a", "dia-nuoi-cay"], ["s\xE1ch", "sach"], ["c\u1ED1c|ly", "coc"], ["vali", "vali"], ["\u0111i\u1EC7n tho\u1EA1i", "dien-thoai"]];
  for (const [i, c] of data.canh.entries()) for (const cau of moc.cau) {
    if (cau.ketThuc * FPS <= c.tu || cau.batDau * FPS >= c.den || !/(?:cầm|nâng|nhặt|trao|xách|tưới)/iu.test(cau.loi) || /(?:không|chưa|đừng|chẳng)\s+(?:cầm|nâng|nhặt|trao|xách|tưới)/iu.test(cau.loi)) continue;
    const kieu = (_a = mang.find(([tu]: any) => new RegExp(tu, "iu").test(cau.loi))) == null ? void 0 : _a[1];
    if (!kieu) continue;
    const khung = c.khung.slice(Math.max(0, Math.floor(cau.batDau * FPS) - c.tu), Math.min(c.khung.length, Math.ceil(cau.ketThuc * FPS) - c.tu));
    const ds = khung.filter((k?: any) => {
      var _a2;
      return ((_a2 = k.tuongTacCatGiay) == null ? void 0 : _a2.nguoi.length) && k.tuongTacCatGiay.daoCu.some((d?: any) => d.kieu === kieu);
    });
    if (!ds.length) continue;
    if (kieu === "binh-tuoi" && !khung.some((k?: any) => k.vat.some((v?: any) => {
      var _a2;
      return v.o > 0.1 && ((_a2 = v.ma) == null ? void 0 : _a2.startsWith("cg-nuoc-"));
    }))) throw new Error(`C\u1EA3nh ${i + 1}: l\u1EDDi t\u01B0\u1EDBi n\u01B0\u1EDBc nh\u01B0ng ch\u01B0a c\xF3 d\xF2ng n\u01B0\u1EDBc th\u1EADt. D\xF9ng catGiayTuoiCay({nguoi,binh,cay,t}); helper tr\u1EA3 ng\u01B0\u1EDDi, b\xECnh, c\xE2y v\xE0 n\u01B0\u1EDBc, kh\xF4ng push l\u1EA1i c\xE1c ph\u1EA7n n\xE0y.`);
    const cham = ds.map((k?: any) => k.tuongTacCatGiay.daoCu.filter((d?: any) => d.kieu === kieu).every((d?: any) => k.tuongTacCatGiay.nguoi.some((n?: any) => [n.tayTrai, n.tayPhai].some((t?: any) => Math.hypot(t[0] - d.cam[0], t[1] - d.cam[1]) <= 0.16 * n.co))));
    if (cham.filter(Boolean).length < ds.length * 0.5 || !cham[cham.length - 1]) throw new Error(`C\u1EA3nh ${i + 1}: l\u1EDDi c\xF3 c\u1EA7m/n\xE2ng/t\u01B0\u1EDBi nh\u01B0ng tay ch\u01B0a gi\u1EEF \u0111\xFAng \u0111i\u1EC3m n\u1EAFm c\u1EE7a ${kieu}. D\xF9ng catGiayCamDaoCu({nguoi,daoCu,tay:'phai'}) ho\u1EB7c tayPhaiDen/tayTraiDen theo mocDaoCuCatGiay; d\u1ECBch ng\u01B0\u1EDDi n\u1EBFu qu\xE1 t\u1EA7m, gi\u1EEF ti\u1EBFp x\xFAc \u1EDF n\u1EEDa sau v\xE0 cu\u1ED1i h\xE0nh \u0111\u1ED9ng. Kh\xF4ng ch\u1EC9 cho v\u1EADt t\u1EF1 bay l\xEAn. Kh\xF4ng s\u1EEDa l\u1EDDi.`);
  }
}
export const HUONG_DAN_CAT_GIAY = `M\u1EAAU C\u1EAET GI\u1EA4Y MINH H\u1ECCA theo tham chi\u1EBFu @samissudo: h\xECnh \u1EA3nh l\xE0 ch\xEDnh, ch\u1EEF CH\u1EC8 \u1EDF ph\u1EE5 \u0111\u1EC1 do app v\u1EBD. KH\xD4NG t\u1EA1o title card, th\u1EBB ch\u1EEF, ch\u1EEF l\u1EDBn, giao di\u1EC7n gi\u1EA3 ho\u1EB7c d\u1EF1ng m\u1ED9t bi\u1EC3u t\u01B0\u1EE3ng r\u1ED3i l\u1EAFc to\xE0n c\u1EA3nh.
AI t\u1EF1 thi\u1EBFt k\u1EBF M\u1EDAI n\u1ED9i dung, quan h\u1EC7 v\xE0 h\xE0nh \u0111\u1ED9ng theo k\u1ECBch b\u1EA3n; d\xF9ng b\u1ED9 h\xECnh gi\u1EA5y chu\u1EA9n b\xEAn d\u01B0\u1EDBi thay v\xEC v\u1EBD l\u1EA1i ng\u01B0\u1EDDi/\u0111\u1EA1o c\u1EE5 \u0111\xE3 c\xF3. Kh\xF4ng ch\u1ECDn l\u1EA1i 8 c\u1EA3nh Fleming ho\u1EB7c \xE9p n\u1ED9i dung v\xE0o v\u1EADt trong v\xED d\u1EE5. Ng\u01B0\u1EDDi d\xF9ng catGiayNhanVat, v\u1EADt c\xF3 s\u1EB5n d\xF9ng catGiayDaoCu; v\u1EADt thi\u1EBFu t\u1EF1 thi\u1EBFt k\u1EBF b\u1EB1ng catGiayVatRieng/h\xECnh h\u1ECDcXY. Kh\xF4ng d\u1EF1ng l\u1EA1i m\u1EB7t/tay/ch\xE2n sau khi \u0111\xE3 g\u1ECDi facade. Gi\u1EEF nh\u1EADn di\u1EC7n ng\u01B0\u1EDDi/v\u1EADt xuy\xEAn c\xE1c c\xE2u li\xEAn quan. Ng\u01B0\u1EDDi ph\u1EA3i c\xF3 t\xF3c, m\u1EAFt, m\u0169i, tay, ch\xE2n, qu\u1EA7n \xE1o v\xE0 \u0111\u1EA1o c\u1EE5; b\u1ED1 c\u1EE5c c\xF3 c\u1EA3nh g\u1EA7n/xa v\xE0 c\u1EADn chi ti\u1EBFt \u0111\xFAng l\xFAc. M\u1ED7i c\u1EA3nh c\xF3 nhi\u1EC1u m\u1EA3ng gi\u1EA5y c\xF3 ngh\u0129a, th\u01B0\u1EDDng25\u2013110m\u1EA3ng v\xE0 t\u1ED1i \u0111a180v\u1EADt; kh\xF4ng nh\u1ED3i v\u1EADt \u0111\u1EC3 \u0111\u1EE7 s\u1ED1; m\xE0u c\xF3 ch\u1EE7 \xFD, kh\xF4ng nhi\u1EC1u c\u1EA7u r\u1EDDi gi\u1EA3 m\xF4 h\xECnh3D. M\u1ED6I C\u1EA2NH ph\u1EA3i c\xF3 \xEDt nh\u1EA5t m\u1ED9t khung trong \u0111\xF3 \u0111\u1ED3ng th\u1EDDi nh\xECn th\u1EA5y t\u1EEB 3 b\u1ED9 ph\u1EADn k\u1EC3 chuy\u1EC7n tr\u1EDF l\xEAn (nh\xE2n v\u1EADt, \u0111\u1EA1o c\u1EE5, b\u1ED9 ph\u1EADn c\u01A1 th\u1EC3, chi ti\u1EBFt c\u1EE7a v\u1EADt ho\u1EB7c m\xF4i tr\u01B0\u1EDDng g\u1EA7n c\xF3 \xFD ngh\u0129a); vaiTro m\u1EB7c \u0111\u1ECBnh l\xE0 chinh, ch\u1EC9 n\u1EC1n xa/chi ti\u1EBFt ph\u1EE5 m\u1EDBi l\xE0 trang-tri. Kh\xF4ng t\xEDnh h\u1EA1t gi\u1EA5y, v\u1EADt \u1EA9n/\u0111ang bi\u1EBFn m\u1EA5t ho\u1EB7c \u0111\u1ED3 trang tr\xED xa \u0111\u1EC3 \u0111\u1EE7 s\u1ED1. Khi nh\u1EADn l\u1ED7i ki\u1EC3m tra c\xF3 s\u1ED1 c\u1EA3nh, s\u1EEDa ch\xEDnh c\xE1c c\u1EA3nh \u0111\xF3 v\xE0 gi\u1EEF nguy\xEAn n\u1ED9i dung k\u1ECBch b\u1EA3n; kh\xF4ng th\xEAm s\u1EF1 ki\u1EC7n ch\u1EC9 \u0111\u1EC3 t\u0103ng s\u1ED1 v\u1EADt.
V\u1EBD nh\u01B0 gi\u1EA5y m\xE0u x\xE9 m\xE9p, g\u1EA7n ch\xEDnh di\u1EC7n trong m\u1EB7t ph\u1EB3ng XY; Z ch\u1EC9 l\xE0 th\u1EE9 t\u1EF1 l\u1EDBp (Z l\u1EDBn \u1EDF tr\u01B0\u1EDBc), \u0111\u1ED9 d\xE0y extrude .02. B\u1ED9 v\u1EBD s\u1EBD ph\u1EE7 h\u1EA1t gi\u1EA5y, m\xE9p x\xE9 s\xE1ng v\xE0 b\xF3ng ng\u1EAFn; \u0111\u1EEBng t\u1EF1 sinh h\u1EA1t/texture b\u1EB1ng h\xE0ng ngh\xECn v\u1EADt. D\xF9ng extrude cho \u0110\u01AF\u1EDCNG VI\u1EC0N RI\xCANG (t\xF3c/\xE1o/nh\xE0/l\xE1/\u0111\u1EA1o c\u1EE5), sphere cho v\xF2ng tr\xF2n d\u1EB9t/m\u1EAFt/m\xE1, box cho v\u1EADt ch\u1EEF nh\u1EADt, tube cho n\xE9t/m\u0169i/c\xE0nh, cylinder/cone/torus n\u1EBFu th\u1EADt c\u1EA7n. \u01AFu ti\xEAn extrude thay roundedBox cho gi\u1EA5y m\u1ECFng: roundedBox v\u1EABn l\xE0 h\xECnh h\u1ECDc3D, b\xE1n k\xEDnh ph\u1EA3i <=min(r\u1ED9ng,cao,S\xC2U)/2, v\xED d\u1EE5 s\xE2u .02 th\xEC bo t\u1ED1i \u0111a .01. Mu\u1ED1n g\xF3c cong l\u1EDBn h\xE3y t\xEDnh \u0111a gi\xE1c extrude v\u1EDBi c\xE1c \u0111i\u1EC3m cung; kh\xF4ng t\u0103ng b\xE1n k\xEDnh v\u01B0\u1EE3t chi\u1EC1u s\xE2u. Kh\xF4ng mesh/lathe/nguyen-lieu. V\u1EADt li\u1EC7u lu\xF4n {mau:'#RRGGBB',nham:1,kimLoai:0,van:'tron'}.
N\u1EC0N GI\u1EA4Y S\xC1NG L\xC0 \u0110\u1EB6C TR\u01AFNG C\u1ED0 \u0110\u1ECANH C\u1EE6A M\u1EAAU, \xE1p d\u1EE5ng c\u1EA3 b\u01B0\u1EDBc \xFD t\u01B0\u1EDFng l\u1EABn vi\u1EBFt m\xE3, \u01B0u ti\xEAn h\u01A1n h\u01B0\u1EDBng d\u1EABn t\u1EF1 ch\u1ECDn n\u1EC1n c\u1EE7a API3D chung. sanKhau.nen v\xE0 myThuat.nenPhu c\xF9ng m\xE0u gi\u1EA5y kem #f4e8ca, tr\u1EAFng ng\xE0 #f7f3ea, xanh tr\u1EDDi nh\u1EA1t #b9dce3 ho\u1EB7c m\xE0u gi\u1EA5y s\xE1ng t\u01B0\u01A1ng \u0111\u01B0\u01A1ng. KH\xD4NG ch\u1ECDn n\u1EC1n xanh \u0111en/\u0111en cho to\xE0n video d\xF9 l\u1EDDi k\u1EC3 ban \u0111\xEAm, bu\u1ED3n ho\u1EB7c b\u1EBF t\u1EAFc. Th\u1EC3 hi\u1EC7n \u0111\xEAm b\u1EB1ng c\u1EEDa s\u1ED5, tr\u0103ng, \u0111\u1ED3ng h\u1ED3, \u0111\xE8n b\xE0n v\xE0 b\xF3ng c\u1EE5c b\u1ED9 tr\xEAn gi\u1EA5y s\xE1ng; kh\xF4ng d\u1EF1ng t\u1EA5m geometry t\u1ED1i ph\u1EE7 c\u1EA3 khung. M\xE0u nh\xE2n v\u1EADt/\u0111\u1EA1o c\u1EE5: xanh r\xEAu #6d9d83, \u0111\u1ECF g\u1EA1ch #cb5f50, v\xE0ng \u0111\u1EA5t #e5af55, m\u1EF1c #263d53; ph\u1ED1i t\u01B0\u01A1ng ph\u1EA3n r\xF5 v\u1EDBi gi\u1EA5y. myThuat={phienBan:1,nenPhu:nen,boCuc:'chu-tren',hienSan:false,suong:false,viTriDen:[-3,8,5],denNen:.7}.
Thi\u1EBFt k\u1EBF ch\u1EE7 th\u1EC3 ch\u1EE7 y\u1EBFu x=-3..3,y=0..7,z=-1..1. M\u1ED7i c\u1EA3nh c\xF3 v\xF9ng nh\xECn ri\xEAng c\u1ED1 \u0111\u1ECBnh theo to\xE0n di\u1EC5n bi\u1EBFn: c\u1EADn \u0111\u1ED3ng h\u1ED3/\u0111\u0129a/chi ti\u1EBFt ph\u1EA3i l\u1EDBn, kh\xF4ng gi\u1EEF c\u1EE1 nh\u1ECF c\u1EE7a c\u1EA3nh to\xE0n ph\xF2ng. D\u1ECDc: b\u1ED1 c\u1EE5c cao theo khung, x\u1EBFp m\xF4i tr\u01B0\u1EDDng th\xE0nh nhi\u1EC1u l\u1EDBp tr\xEAn/d\u01B0\u1EDBi, kh\xF4ng tr\u1EA3i m\u1ECDi \u0111\u1ED3 ngang th\xE0nh m\u1ED9t d\u1EA3i m\u1ECFng. Kh\xF4ng th\xEAm m\u1ED9t v\u1EADt ch\xEDnh r\u1EA5t xa l\xE0m c\u1EA3 c\u1EA3nh thu nh\u1ECF. Ch\u1EEBa v\xF9ng d\u01B0\u1EDBi cho sub. Camera [0,3.5,12] nh\xECn [0,3.5,0]; b\u1ED9 v\u1EBD gi\u1EA5y chi\u1EBFu theo XY, kh\xF4ng d\xF9ng camera ph\u1ED1i c\u1EA3nh3D. cylinder v\u1EABn theo API3D tr\u1EE5c Y: \u0111\u0129a tr\xF2n mu\u1ED1n h\u01B0\u1EDBng m\u1EB7t ra tr\u01B0\u1EDBc th\xEC xoay X=PI/2; sphere d\u1EB9t theo Z kh\xF4ng c\u1EA7n xoay. T\u1EEBng b\u1ED9 ph\u1EADn c\xF3 id b\u1EC1n; gh\xE9p tay/\u0111\u1ED3 c\u1EA7m v\xE0 kh\u1EDBp \u0111\xFAng khi chuy\u1EC3n \u0111\u1ED9ng. \u0110\u1EB7t tr\u1EA1ng th\xE1i \u0111\u1EA7u/gi\u1EEFa/cu\u1ED1i theo mocCau th\u1EADt: \u0111i v\u1EC1, n\xE2ng v\u1EADt, m\u1EDF n\u1EAFp, soi chi ti\u1EBFt, lan/t\xE1ch/gom theo \xFD ngh\u0129a. Gi\u1EEF h\xECnh th\u1EA5y \u0111\u01B0\u1EE3c \u1EDF cu\u1ED1i. Kh\xF4ng ch\u1EC9 zoom/xoay hay nh\xFAn c\u1EA3 c\u1EE5m thay cho h\xE0nh \u0111\u1ED9ng. Kh\xF4ng d\xF9ng t\u1EEB/\u0111\u1ED3 v\u1EADt trong v\xED d\u1EE5 n\u1EBFu k\u1ECBch b\u1EA3n kh\xF4ng n\xF3i t\u1EDBi. Kh\xF4ng th\xEAm s\u1EF1 ki\u1EC7n, k\u1EBFt qu\u1EA3, bi\u1EC3u \u0111\u1ED3 ho\u1EB7c s\u1ED1 li\u1EC7u ngo\xE0i l\u1EDDi.
${HUONG_DAN_NGUYEN_LIEU_CAT_GIAY}
${HUONG_DAN_VAT_GIAY_RIENG}`;
