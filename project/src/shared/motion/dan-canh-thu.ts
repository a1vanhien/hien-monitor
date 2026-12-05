import { LUA_CHON_HINH_THUC, MAU_BOI_CANH, MA_BOI_CANH } from "./boi-canh";
import { docVatGhep } from "./vat-ghep";
import { docTienTrinhCanh } from "./tien-trinh-canh";
const LUA_CHON_DAN_CANH = {
  khongGian: ["phong-vom", "bac-thang", "dao-noi", ...MA_BOI_CANH],
  boCuc: ["trung-tam", "hang-cheo", "vong-cung", "lech-trai", "lech-phai", "hai-ben", "cheo-sau"],
  dienBien: ["nhip-song", "tich-luy", "lon-len"],
  mayQuay: ["luot-ngang", "vong-cung", "tien-gan", "co-dinh", "lui-xa", "nang-len", "ha-thap", "cheo-tien"],
  chuyenCanh: ["hoa-tan", "luot-noi", "quet-trai", "quet-phai", "quet-len", "vong-mo", "manh-cheo", "zoom-noi", "day-ngang", "day-doc", "lat-canh", "mo-rem", "truot-cheo", "mo-suong"]
};
const LUA_CHON_CHUYEN_DONG = {
  xuatHien: ["phong-to", "giu-san", "truot-trai", "truot-phai", "ha-xuong", "xoay-vao", "bay-theo-cung", "mo-dan", "di-cheo", "bat-nay", "lao-tu-xa", "truot-vong", "xoay-lat", "mo-dan-truot", "nhay-len", "xoay-mo"],
  chuyenDong: ["dung-yen", "luot-ngang", "xoay-truc", "lac-nhe", "nhun-len-xuong", "quy-dao-nho", "hinh-so-tam", "quay-dao-doi", "tho-nhe", "dao-nhip", "bap-benh", "luot-sau-truoc"]
};
const CAC_NEN_DONG = ["dung-yen", "luoi-chay", "vong-sang", "cot-luot", "hat-roi", "song-san", "rem-sang", "van-anh-sang"];
function huongDanChuyenDongVat(soLuongRieng: any = false) {
  return `Ch\u1ECDn th\xEAm xuatHien v\xE0 chuyenDong cho t\u1EEBng c\u1EA3nh trong danh s\xE1ch ${JSON.stringify(LUA_CHON_CHUYEN_DONG)}. Hai l\u1EF1a ch\u1ECDn \u0111\u1ED9c l\u1EADp: xuatHien l\xE0 c\xE1ch v\u1EADt v\xE0o c\u1EA3nh; chuyenDong l\xE0 chuy\u1EC3n \u0111\u1ED9ng duy tr\xEC sau \u0111\xF3. giu-san=\u0111\xE3 c\xF3 \u0111\u1EE7 k\xEDch th\u01B0\u1EDBc t\u1EEB \u0111\u1EA7u; truot-trai/phai=tr\u01B0\u1EE3t ngang gi\u1EEF k\xEDch th\u01B0\u1EDBc; ha-xuong=h\u1EA1 t\u1EEB tr\xEAn; bay-theo-cung=bay v\xE0o theo cung; xoay-vao=xoay v\xE0 ti\u1EBFn v\xE0o; phong-to=b\xE9 ra to. chuyenDong: dung-yen=\u0111\u1EE9ng; luot-ngang=l\u01B0\u1EDBt qua l\u1EA1i; xoay-truc=xoay quanh tr\u1EE5c \u0111\u1EE9ng; lac-nhe=l\u1EAFc nh\u1EB9; nhun-len-xuong=nh\xFAn; quy-dao-nho=\u0111i qu\u1EF9 \u0111\u1EA1o nh\u1ECF. mayQuay co-dinh=kh\xF4ng d\u1ECBch camera. Ch\u1ECDn ph\xF9 h\u1EE3p l\u1EDDi/v\u1EADt v\xE0 tr\xE1nh l\u1EB7p t\u1EA5t c\u1EA3 c\u1EA3nh c\xF9ng ki\u1EC3u. Kh\xF4ng c\xF3 m\u1EDF laptop, quay b\xE1nh ri\xEAng, \u0111i b\u1ED9 ho\u1EB7c v\u1EADt l\xFD va ch\u1EA1m. ` + (soLuongRieng ? "S\u1ED1 l\u01B0\u1EE3ng do soLuong quy\u1EBFt \u0111\u1ECBnh, b\u1ED1 c\u1EE5c kh\xF4ng t\u1EF1 nh\xE2n v\u1EADt. " : "S\u1ED1 l\u01B0\u1EE3ng do boCuc quy\u1EBFt \u0111\u1ECBnh nh\u01B0 h\u1EE3p \u0111\u1ED3ng; kh\xF4ng nh\xE2n v\u1EADt ch\u1EC9 \u0111\u1EC3 t\u1EA1o chuy\u1EC3n \u0111\u1ED9ng. ") + `C\xF3 hai field m\u1EDBi th\xEC dienBien c\u0169 kh\xF4ng th\xEAm ph\xF3ng to/t\xEDch l\u0169y.
C\xF3 nenDong ch\u1ECDn trong ${JSON.stringify(CAC_NEN_DONG)}: l\u01B0\u1EDBi tr\u01B0\u1EE3t tr\xEAn s\xE0n, v\xF2ng s\xE1ng quay, c\u1ED9t l\u01B0\u1EDBt h\u1EADu c\u1EA3nh, h\u1EA1t r\u01A1i, s\xF3ng v\xF2ng tr\xEAn s\xE0n, r\xE8m s\xE1ng, v\u1EC7t \xE1nh s\xE1ng qu\xE9t. Ch\xFAng chuy\u1EC3n \u0111\u1ED9ng ri\xEAng, camera c\xF3 th\u1EC3 c\u1ED1 \u0111\u1ECBnh. C\xE1c c\xE1ch v\xE0o m\u1EDBi: mo-dan=m\u1EDD \u0111\u1EBFn r\xF5; di-cheo=tr\u01B0\u1EE3t ch\xE9o; bat-nay=h\u1EA1 v\xE0 n\u1EA3y nh\u1EB9; lao-tu-xa=ti\u1EBFn t\u1EEB s\xE2u; truot-vong=xo\u1EAFn v\u1EC1 gi\u1EEFa; xoay-lat=l\u1EADt v\xE0o; mo-dan-truot=v\u1EEBa m\u1EDD v\u1EEBa tr\u01B0\u1EE3t; nhay-len=b\u1EADt m\u1ED9t nh\u1ECBp; xoay-mo=v\u1EEBa xoay v\u1EEBa r\xF5. Duy tr\xEC m\u1EDBi: hinh-so-tam=\u0111\u01B0\u1EDDng s\u1ED18; quay-dao-doi=v\u1EEBa qu\u1EF9 \u0111\u1EA1o v\u1EEBa t\u1EF1 xoay; tho-nhe=co gi\xE3n nh\u1EB9; dao-nhip=v\u1EEBa d\u1ECBch ngang v\u1EEBa nh\xFAn; bap-benh=nghi\xEAng2tr\u1EE5c; luot-sau-truoc=d\u1ECBch theo chi\u1EC1u s\xE2u. N\u1ED1i m\u1EDBi c\xF3 qu\xE9t tr\xE1i/ph\u1EA3i/l\xEAn, v\xF2ng m\u1EDF, m\xE0n ch\xE9o, zoom n\u1ED1i, \u0111\u1EA9y ngang/d\u1ECDc, l\u1EADt, m\u1EDF r\xE8m, tr\u01B0\u1EE3t ch\xE9o, m\u1EDD s\u01B0\u01A1ng. Root khungChuyen c\xF3 th\u1EC318 (gi\u1EDBi h\u1EA1n6\u201324khung); kh\xF4ng d\xF9ng l\xE0m thay \u0111\u1ED5i l\u1EDDi/th\u1EDDi l\u01B0\u1EE3ng.
`;
}
export function docDanCanhThu(raw?: any, soCanh?: any) {
  const o = raw;
  if (!o || o.api !== 1 || !Number.isInteger(o.hatGiong) || o.hatGiong < 0 || o.hatGiong > 4294967295 || !Array.isArray(o.canh) || o.canh.length !== soCanh) throw new Error("D\xE0n c\u1EA3nh th\u1EED sai phi\xEAn b\u1EA3n, seed ho\u1EB7c s\u1ED1 c\u1EA3nh.");
  if (o.khungChuyen !== void 0 && (!Number.isInteger(o.khungChuyen) || o.khungChuyen < 6 || o.khungChuyen > 24)) throw new Error("Th\u1EDDi gian n\u1ED1i c\u1EA3nh ph\u1EA3i t\u1EEB6 \u0111\u1EBFn24khung.");
  return {
    api: 1,
    hatGiong: o.hatGiong,
    ...(o.khungChuyen === void 0 ? {} : {
      khungChuyen: o.khungChuyen
    }),
    canh: o.canh.map((c?: any) => {
      if (!c || typeof c !== "object") throw new Error("Thi\u1EBFu l\u1EF1a ch\u1ECDn d\xE0n c\u1EA3nh.");
      if (c.nenTrong !== void 0 && typeof c.nenTrong !== "boolean") throw new Error("L\u1EF1a ch\u1ECDn v\u1EADt n\u1EC1n kh\xF4ng h\u1EE3p l\u1EC7.");
      for (const k of Object.keys(LUA_CHON_DAN_CANH)) if (!LUA_CHON_DAN_CANH[k].includes(c[k])) throw new Error(`D\xE0n c\u1EA3nh kh\xF4ng h\u1ED7 tr\u1EE3 ${k}.`);
      if (typeof c.lyDo !== "string" || !c.lyDo.trim() || c.lyDo.length > 600) throw new Error("Thi\u1EBFu l\xFD do d\xE0n c\u1EA3nh.");
      if (c.soLuong !== void 0 && (!Number.isInteger(c.soLuong) || c.soLuong < 1 || c.soLuong > 5)) throw new Error("S\u1ED1 l\u01B0\u1EE3ng v\u1EADt ph\u1EA3i t\u1EEB 1 \u0111\u1EBFn 5.");
      for (const k of Object.keys(LUA_CHON_CHUYEN_DONG)) if (c[k] !== void 0 && !LUA_CHON_CHUYEN_DONG[k].includes(c[k])) throw new Error(`Chuy\u1EC3n \u0111\u1ED9ng kh\xF4ng h\u1ED7 tr\u1EE3 ${k}.`);
      if (c.nenDong !== void 0 && !CAC_NEN_DONG.includes(c.nenDong)) throw new Error("N\u1EC1n \u0111\u1ED9ng kh\xF4ng h\u1ED7 tr\u1EE3.");
      if (c.bienTheNen !== void 0 && (!Number.isInteger(c.bienTheNen) || c.bienTheNen < 0 || c.bienTheNen > 4294967295)) throw new Error("Seed b\u1ED1 tr\xED n\u1EC1n ph\u1EA3i l\xE0 s\u1ED1 nguy\xEAn kh\xF4ng d\u1EA5u 32 bit.");
      const hinhThuc = {};
      for (const k of Object.keys(LUA_CHON_HINH_THUC)) {
        const v = c[k];
        if (v !== void 0) {
          if (!LUA_CHON_HINH_THUC[k].includes(v)) throw new Error(`H\xECnh th\u1EE9c kh\xF4ng h\u1ED7 tr\u1EE3 ${k}.`);
          Object.assign(hinhThuc, {
            [k]: v
          });
        }
      }
      const vatGhep = c.vatGhep === void 0 ? void 0 : docVatGhep(c.vatGhep);
      const tienTrinh = c.tienTrinh === void 0 ? void 0 : docTienTrinhCanh(c.tienTrinh, {
        ...c,
        vatGhep
      });
      return {
        khongGian: c.khongGian,
        boCuc: c.boCuc,
        dienBien: c.dienBien,
        mayQuay: c.mayQuay,
        chuyenCanh: c.chuyenCanh,
        lyDo: c.lyDo,
        ...hinhThuc,
        ...(vatGhep === void 0 ? {} : {
          vatGhep
        }),
        ...(tienTrinh === void 0 ? {} : {
          tienTrinh
        }),
        ...(c.nenTrong === void 0 ? {} : {
          nenTrong: c.nenTrong
        }),
        ...(c.bienTheNen === void 0 ? {} : {
          bienTheNen: c.bienTheNen
        }),
        ...(c.soLuong === void 0 ? {} : {
          soLuong: c.soLuong
        }),
        ...(c.xuatHien === void 0 ? {} : {
          xuatHien: c.xuatHien
        }),
        ...(c.chuyenDong === void 0 ? {} : {
          chuyenDong: c.chuyenDong
        }),
        ...(c.nenDong === void 0 ? {} : {
          nenDong: c.nenDong
        })
      };
    })
  };
}
function toHopBangApp(hatGiong?: any, soCanh?: any) {
  const chon = (ds?: any, i?: any) => ds[(i % ds.length + ds.length) % ds.length];
  return docDanCanhThu({
    api: 1,
    hatGiong,
    canh: Array.from({
      length: soCanh
    }, (_?: any, i?: any) => ({
      khongGian: chon(LUA_CHON_DAN_CANH.khongGian.slice(0, 3), i + hatGiong),
      boCuc: chon(LUA_CHON_DAN_CANH.boCuc.slice(0, 3), i + Math.floor(hatGiong / 2)),
      dienBien: chon(LUA_CHON_DAN_CANH.dienBien, i + Math.floor(hatGiong / 3)),
      // Giữ bộ chọn seed của thử cũ; camera cố định chỉ dành cho phép so mới/chọn rõ ràng.
      mayQuay: chon(LUA_CHON_DAN_CANH.mayQuay.slice(0, 3), i + Math.floor(hatGiong / 5)),
      chuyenCanh: chon(LUA_CHON_DAN_CANH.chuyenCanh.slice(0, 2), i + hatGiong),
      lyDo: "App lu\xE2n phi\xEAn t\u1ED5 h\u1EE3p \u0111\u1EC3 so h\xECnh th\u1EE9c; ch\u01B0a suy ng\u1EEF ngh\u0129a h\xE0nh \u0111\u1ED9ng."
    }))
  }, soCanh);
}
export const MAU_KHONG_GIAN = {
  "phong-vom": {
    nen: "#101726",
    san: "#24334d",
    vien: "#5978aa"
  },
  "bac-thang": {
    nen: "#211915",
    san: "#443229",
    vien: "#a67d50"
  },
  "dao-noi": {
    nen: "#0c2421",
    san: "#24463a",
    vien: "#4b9b7b"
  },
  ...MAU_BOI_CANH
};
