import { kiemMinhHoaPhang } from "./minh-hoa-phang";
export const MAU_NGUOI_QUE = "nguoi-que";
export const NEN_NGUOI_QUE = "#fffefa";
export const MUC_NGUOI_QUE = "#20232a";
export const NHAN_NGUOI_QUE = "#2855a6";
export const THONG_TIN_NGUOI_QUE = {
  ten: "Ho\u1EA1t h\xECnh ng\u01B0\u1EDDi que",
  moTa: "Ng\u01B0\u1EDDi que n\xE9t \u0111en tr\xEAn n\u1EC1n s\xE1ng, d\xF9ng c\u1EED ch\u1EC9 v\xE0 \u0111\u1EA1o c\u1EE5 \u0111\u1EC3 di\u1EC5n l\u1EA1i l\u1EDDi k\u1EC3.",
  phuHop: "Chuy\u1EC7n \u0111\u1EDDi th\u01B0\u1EDDng, ki\u1EBFn th\u1EE9c, t\xE2m l\xFD, l\u1ECBch s\u1EED v\xE0 t\xECnh hu\u1ED1ng h\xE0i c\xF3 m\u1ED9t gi\u1ECDng k\u1EC3."
};
export const HUONG_DAN_NGUOI_QUE = `HO\u1EA0T H\xCCNH NG\u01AF\u1EDCI QUE 2D: \u0111\u1EA7u tr\xF2n s\xE1ng c\xF3 vi\u1EC1n m\u1EF1c, m\u1EAFt ch\u1EA5m v\xE0 mi\u1EC7ng \u0111\u01A1n gi\u1EA3n; th\xE2n l\xE0 m\u1ED9t n\xE9t, tay ch\xE2n l\xE0 n\xE9t n\u1ED1i \u1EDF kh\u1EDBp. Gi\u1EEF d\xE1ng ng\u01B0\u1EDDi que xuy\xEAn phim. C\xF3 th\u1EC3 d\xF9ng m\u1ED9t d\u1EA5u hi\u1EC7u ri\xEAng nh\u01B0 k\xEDnh, t\xF3c ho\u1EB7c m\u0169 n\u1EBFu c\u1EA7n ph\xE2n bi\u1EC7t vai. D\xF9ng n\u1EC1n ${NEN_NGUOI_QUE}, m\u1EF1c ${MUC_NGUOI_QUE}, m\u1ED9t m\xE0u nh\u1EA5n cho \u0111\u1ED3 v\u1EADt c\u1EA7n ch\xFA \xFD. H\u1EADu c\u1EA3nh v\xE0i n\xE9t c\xF3 ngh\u0129a, kh\xF4ng d\xF9ng m\u1EA3ng l\u1EDBn ph\u1EE7 n\u1EC1n, \u0111\u1ED5 b\xF3ng 3D ho\u1EB7c d\u1EF1ng b\u1EA3ng ch\u1EEF. App hi\u1EC3n th\u1ECB ph\u1EE5 \u0111\u1EC1.
Thi\u1EBFt k\u1EBF m\u1EDBi theo c\xE2u chuy\u1EC7n. L\u1EA5y m\u1ED9t t\xECnh hu\u1ED1ng c\u1EE5 th\u1EC3, \u0111\u1EC3 nh\xE2n v\u1EADt nh\xECn, \u0111i, ch\u1EC9, c\u1EA7m, trao ho\u1EB7c ph\u1EA3n \u1EE9ng \u0111\xFAng l\u1EDDi. C\xF9ng m\u1ED9t nh\xE2n v\u1EADt gi\u1EEF t\u1EF7 l\u1EC7 \u0111\u1EA7u/th\xE2n v\xE0 d\u1EA5u hi\u1EC7u nh\u1EADn di\u1EC7n qua c\xE1c c\u1EA3nh. Tay c\u1EA7m v\u1EADt ph\u1EA3i gi\u1EEF c\xF9ng t\u1ECDa \u0111\u1ED9 c\u1ED5 tay; khu\u1EF7u n\u1ED1i hai \u0111o\u1EA1n tay, \u0111\u1EA7u g\u1ED1i n\u1ED1i hai \u0111o\u1EA1n ch\xE2n. Gi\u1EEF ch\xE2n tr\u1EE5 t\u1EA1i m\u1EB7t \u0111\u1EA5t trong nh\u1ECBp b\u01B0\u1EDBc. D\xF9ng m\u1ED1c mocCau cho chu\u1EA9n b\u1ECB, h\xE0nh \u0111\u1ED9ng v\xE0 k\u1EBFt qu\u1EA3. Tr\xE1nh nh\xE2n v\u1EADt \u0111\u1EE9ng n\xF3i su\u1ED1t, nh\xFAn c\u1EA3 c\u1EE5m ho\u1EB7c quay \u0111\u1ED3 v\u1EADt v\xF4 c\u1EDB. Khi minh h\u1ECDa v\u1EADt ho\u1EB7c s\u01A1 \u0111\u1ED3, c\xF3 th\u1EC3 chuy\u1EC3n sang c\u1EADn c\u1EA3nh \u0111\u1EC3 l\xE0m r\xF5 chi ti\u1EBFt.
Chi\u1EBFu XY, Z ch\u1EC9 \u0111\u1EC3 ph\xE2n l\u1EDBp. \u0110\u1EA7u d\xF9ng sphere d\u1EB9t theo Z, \u0111\u1EA1o c\u1EE5 d\xF9ng box ho\u1EB7c extrude m\u1ECFng; n\xE9t c\xF3 th\u1EC3 d\xF9ng tube hay segment v\u1EDBi b\xE1n k\xEDnh kho\u1EA3ng .035\u2013.065 cho th\xE2n/tay/ch\xE2n, m\u1EA3nh h\u01A1n cho m\u1EB7t. M\u1ECDi v\u1EADt li\u1EC7u l\xE0 {mau:'#RRGGBB',nham:1,kimLoai:0,van:'tron'}. V\u1EDBi tube th\u1EB3ng, gi\u1EEF diem c\u1EE5c b\u1ED9 [[0,0,0],[1,0,0]], viTri \u1EDF kh\u1EDBp \u0111\u1EA7u, gocZ=atan2(dy,dx), tiLe=[hypot(dx,dy),1,1]. Nh\u01B0 v\u1EADy n\xE9t ch\u1EA1m \u0111\xFAng \u0111i\u1EC3m k\u1EBF ti\u1EBFp m\xE0 kh\xF4ng \u0111\u1ED5i b\u1EC1 d\xE0y theo chi\u1EC1u d\xE0i. Tr\xE1nh mesh, lathe v\xE0 nguy\xEAn li\u1EC7u kho. G\u1EAFn vaiTro 'trang-tri' cho n\xE9t c\u1EA3nh xa; nh\xE2n v\u1EADt v\xE0 \u0111\u1EA1o c\u1EE5 \u0111ang t\u01B0\u01A1ng t\xE1c \u1EDF v\xF9ng trung t\xE2m, ch\u1EEBa d\u1EA3i d\u01B0\u1EDBi cho ph\u1EE5 \u0111\u1EC1. N\u1EBFu xu\u1EA5t d\u1ECDc v\u1EABn ph\u1EA3i th\u1EA5y r\xF5 \u0111\u1EA7u, tay v\xE0 \u0111\u1EA1o c\u1EE5. Gi\u1EEF h\xECnh \u0111\u1EE7 l\u1EDBn v\xE0 \u0111\u1ECDc \u0111\u01B0\u1EE3c \u1EDF k\xEDch th\u01B0\u1EDBc \u0111i\u1EC7n tho\u1EA1i.`;
const HUONG_DAN_HINH_NGUOI_QUE = `H\u1EE2P \u0110\u1ED2NG NH\xC2N V\u1EACT: \xEDt nh\u1EA5t m\u1ED9t khung c\xF3 tr\u1ECDn m\u1ED9t ng\u01B0\u1EDDi que v\u1EDBi c\xE1c ID [t\xEAn]-dau, [t\xEAn]-mat-trai, [t\xEAn]-mat-phai, [t\xEAn]-mieng, [t\xEAn]-than, [t\xEAn]-tay-trai, [t\xEAn]-tay-phai, [t\xEAn]-chan-trai, [t\xEAn]-chan-phai. [t\xEAn] l\xE0 ti\u1EC1n t\u1ED1 ri\xEAng cho t\u1EEBng ng\u01B0\u1EDDi. C\u1EA3nh c\xF3 \u0111\u1EA7u ng\u01B0\u1EDDi ph\u1EA3i c\xF3 m\u1EAFt v\xE0 mi\u1EC7ng c\xF9ng khung; c\u1EA3nh c\u1EADn \u0111\u1EA1o c\u1EE5 c\xF3 th\u1EC3 kh\xF4ng v\u1EBD ng\u01B0\u1EDDi. V\u1EBD \u0111\u1EA7u m\xE0u #ffffff ho\u1EB7c ${NEN_NGUOI_QUE}, h\xECnh sphere v\u1EDBi Z m\u1ECFng; m\u1EAFt v\xE0 mi\u1EC7ng m\u1EF1c n\u1EB1m tr\u01B0\u1EDBc \u0111\u1EA7u, kh\xF4ng d\xF9ng \u0111\u1EA7u \u0111\u1EB7c m\xE0u \u0111en. Cho c\xE1c \u0111\u1EA7u m\xFAt tay/ch\xE2n ph\u1EE5 n\u1ED1i \u0111\xFAng khu\u1EF7u/g\u1ED1i, \u0111\u1EB7t ID kh\xE1c cho \u0111o\u1EA1n ph\u1EE5. Kh\xF4ng che ch\xE2n b\u1EB1ng m\u1ED9t chi\u1EBFc b\xE0n l\u1EDBn n\u1EBFu m\u1ECDi c\u1EA3nh \u0111\u1EC1u c\u1EA7n d\xF9ng b\xE0n.
\u0110\u1EA1o c\u1EE5 m\u1EB7t quan tr\u1ECDng ph\u1EA3i nh\xECn ch\xEDnh di\u1EC7n trong XY. V\xED d\u1EE5 s\xE1ch m\u1EDF c\xF3 hai \u0111a gi\xE1c trang gi\u1EA5y tr\xEAn XY, n\u1EBFp g\xE1y v\xE0 m\u1ED9t trang \u0111\u1ED9ng. \u0110i\u1EC7n tho\u1EA1i n\u1EB1m tr\xEAn b\xE0n v\u1EABn v\u1EBD ki\u1EC3u ph\u1ED1i c\u1EA3nh 2D c\xE1ch \u0111i\u1EC7u, m\u1EB7t m\xE0n h\xECnh c\xF3 chi\u1EC1u cao Y r\xF5 r\xE0ng; \u0111\u1EEBng d\u1EF1ng box cao .05 theo Y v\u1EDBi m\u1EB7t l\u1EDBn tr\xEAn XZ v\xEC s\u1EBD ch\u1EC9 th\u1EA5y c\u1EA1nh. H\xE0nh \u0111\u1ED9ng ch\xEDnh ph\u1EA3i th\u1EF1c s\u1EF1 \u0111\u1ED5i v\u1ECB tr\xED ho\u1EB7c h\xECnh theo m\u1ED1c c\xE2u, nh\u01B0 b\xE0n tay ch\u1EA1m \u0111i\u1EC7n tho\u1EA1i r\u1ED3i n\xE2ng/xoay \u0111\u1EC3 l\u1ED9 m\u1EB7t l\u01B0ng; kh\xF4ng thay \u0111\u1ED9ng t\xE1c b\u1EB1ng l\u1EDDi m\xF4 t\u1EA3 trong yTuong. Khi g\u1ED9p c\u1EA3nh d\xF9ng mocCau t\u01B0\u01A1ng \u0111\u1ED1i; t lu\xF4n b\u1EAFt \u0111\u1EA7u l\u1EA1i \u1EDF \u0111\u1EA7u m\u1ED7i c\u1EA3nh.`;
export function kiemDuLieuNguoiQue(data?: any) {
  kiemMinhHoaPhang(data, THONG_TIN_NGUOI_QUE.ten);
  let coToanThan = false;
  for (const [i, canh] of data.canh.entries()) {
    let coDau = false,
      coMat = false;
    for (const khung of canh.khung) {
      const vat = khung.vat.filter((v?: any) => v.ma && v.o > 0.1 && v.s.every((s?: any) => s > 1e-3));
      const theoMa: Set<any> = new Set(vat.map((v?: any) => v.ma));
      for (const dau of vat.filter((v?: any) => v.ma.endsWith("-dau"))) {
        coDau = true;
        const ten = dau.ma.slice(0, -4),
          hinh = data.mauVat[dau.m];
        const mau = typeof hinh.vatLieu === "object" ? hinh.vatLieu.mau.toLowerCase() : "";
        const coDu = (phan?: any) => phan.every((duoi?: any) => theoMa.has(ten + "-" + duoi));
        if (hinh.hinh !== "sphere" || mau !== "#ffffff" && mau !== NEN_NGUOI_QUE || !coDu(["mat-trai", "mat-phai", "mieng"])) continue;
        coMat = true;
        if (coDu(["than", "tay-trai", "tay-phai", "chan-trai", "chan-phai"])) coToanThan = true;
      }
      if (coMat && coToanThan) break;
    }
    if (coDau && !coMat) throw new Error(`C\u1EA3nh ${i + 1} c\u1EA7n \u0111\u1EA7u ng\u01B0\u1EDDi que tr\xF2n s\xE1ng, hai m\u1EAFt v\xE0 mi\u1EC7ng c\xF9ng khung. D\xF9ng \u0111\xFAng ID theo h\u1EE3p \u0111\u1ED3ng nh\xE2n v\u1EADt.`);
  }
  if (!coToanThan) throw new Error("C\u1EA7n \xEDt nh\u1EA5t m\u1ED9t khung c\xF3 ng\u01B0\u1EDDi que v\u1EDBi \u0111\u1EA7u, m\u1EAFt, mi\u1EC7ng, th\xE2n, hai tay v\xE0 hai ch\xE2n. D\xF9ng \u0111\xFAng ID theo h\u1EE3p \u0111\u1ED3ng nh\xE2n v\u1EADt.");
}
