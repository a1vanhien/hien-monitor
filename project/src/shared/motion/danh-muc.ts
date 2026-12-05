const chuoi = (v?: any, max?: any, macDinh: any = "") => {
  const s = typeof v === "string" ? v.replace(/\s+/g, " ").trim() : typeof v === "number" ? String(v) : "";
  if (!s) return macDinh;
  const tran = Math.round(max * 1.4);
  if (s.length <= tran) return s;
  const cat = s.slice(0, tran + 1).lastIndexOf(" ");
  return (cat > max / 2 ? s.slice(0, cat) : s.slice(0, tran)).replace(/[\s,;:·-]+$/, "");
};
const so = (v?: any, min?: any, max?: any, macDinh?: any) => {
  const n = typeof v === "number" ? v : typeof v === "string" ? Number(v.replace(/[^\d.,-]/g, "").replace(/\.(?=\d{3}\b)/g, "").replace(",", ".")) : NaN;
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : macDinh;
};
const chon = (v?: any, ds?: any, macDinh?: any) => ds.includes(v) ? v : macDinh;
const mang = (v?: any) => Array.isArray(v) ? v : [];
const doiTuong = (v?: any) => v && typeof v === "object" && !Array.isArray(v) ? v : {};
const VAT = ["xu", "khoi", "thoi"];
const HINH = ["dong-ho", "bong-den", "o-khoa", "muc-tieu", "kim-cuong", "trai-tim", "dia-cau", "dong-xu", "dien-thoai", "nao"];
const QUAN_HE_CANH = ["tich-luy", "hao-hut", "lua-chon", "dinh-luong", "xu-huong", "so-sanh", "danh-doi", "chu-trinh", "tien-trinh", "khai-niem", "bieu-tuong", "ty-le", "buong-bo", "rui-ro", "day-chuyen", "nguong"];
const doiBen = (v?: any, macDinh?: any) => {
  const o = doiTuong(v);
  return {
    nhan: chuoi(o.nhan, 16, macDinh),
    giaTri: so(o.giaTri, 0, 1e15, 1),
    chu: chuoi(o.chu, 14, "")
  };
};
export const DANH_MUC = {
  chong: {
    ten: "chong",
    tuKho: 1,
    nguNghia: {
      nhom: "chong-vat",
      quanHe: ["tich-luy", "so-sanh"],
      khongDungKhi: "Kh\xF4ng g\xE1n c\xE1c c\u1ED9t cao th\u1EA5p th\xE0nh s\u1ED1 li\u1EC7u th\u1EADt khi l\u1EDDi ch\u1EC9 n\xF3i \u0111\u1ECBnh t\xEDnh.",
      suThat: ["cot[].cao", "cot[].nhan"]
    },
    moTa: "V\xE0i c\u1ED9t v\u1EADt 3D (xu v\xE0ng / kh\u1ED1i / th\u1ECFi) r\u01A1i xu\u1ED1ng ch\u1ED3ng l\xEAn nhau, cao th\u1EA5p kh\xE1c nhau, nh\xE3n d\u01B0\u1EDBi ch\xE2n m\u1ED7i c\u1ED9t. M\xE1y quay l\u01B0\u1EE3n quanh.",
    dungKhi: "t\xEDch lu\u1EF9, t\u0103ng d\u1EA7n theo th\u1EDDi gian, so v\xE0i m\u1EE9c (2\u20135 m\u1EE9c), \xABb\u1ECF v\xE0o bao nhi\xEAu\xBB.",
    thamSo: '{"cot":[{"nhan":"\u226416 k\xFD t\u1EF1","cao":s\u1ED1 t\u01B0\u01A1ng \u0111\u1ED1i}], 1\u20135 c\u1ED9t, "vat":"xu"|"khoi"|"thoi"}',
    viDu: {
      cot: [{
        nhan: "N\u0102M 1",
        cao: 1
      }, {
        nhan: "N\u0102M 5",
        cao: 2
      }, {
        nhan: "N\u0102M 10",
        cao: 4
      }],
      vat: "xu"
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      let cot = mang(o.cot).slice(0, 5).map((c?: any, i?: any) => {
        const x = doiTuong(c);
        return {
          nhan: chuoi(x.nhan, 16, ""),
          cao: so(x.cao, 0, 1e15, i + 1)
        };
      });
      if (!cot.length) cot = [{
        nhan: "",
        cao: 1
      }, {
        nhan: "",
        cao: 2
      }, {
        nhan: "",
        cao: 3
      }];
      return {
        cot,
        vat: chon(o.vat, VAT, "xu")
      };
    }
  },
  "ho-sau": {
    ten: "ho-sau",
    tuKho: 1,
    nguNghia: {
      nhom: "ho-that-thoat",
      quanHe: ["hao-hut", "rui-ro"],
      khongDungKhi: "Kh\xF4ng d\xF9ng cho t\xEDch lu\u1EF9/t\u0103ng tr\u01B0\u1EDFng c\xF3 l\u1EE3i.",
      suThat: ["nhan"]
    },
    moTa: 'M\u1ED9t h\u1ED1 s\xE2u \u0111en vi\u1EC1n s\xE1ng gi\u1EEFa s\xE0n, v\u1EADt (xu / kh\u1ED1i / th\u1ECFi) r\u01A1i tu\u1ED9t v\xE0o; "nhanh" th\xEC v\u1EADt \u0111\u1ED5 d\u1ED3n v\xE0 vi\u1EC1n h\u1ED1 \u0111\u1EADp \u0111\u1ECF. Nh\xE3n l\u01A1 l\u1EEDng tr\xEAn h\u1ED1.',
    dungKhi: "m\u1EA5t m\xE1t, l\xE3ng ph\xED, ti\u1EC1n/th\u1EDDi gian bi\u1EBFn m\u1EA5t, \u0111\u1ED5 th\xEAm v\xE0o ch\u1ED7 kh\xF4ng \u0111\xE1y.",
    thamSo: '{"vat":"xu"|"khoi"|"thoi","nhanh":true|false,"nhan":"\u226418 k\xFD t\u1EF1, c\xF3 th\u1EC3 r\u1ED7ng"}',
    viDu: {
      vat: "xu",
      nhanh: false,
      nhan: ""
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      return {
        vat: chon(o.vat, VAT, "xu"),
        nhanh: o.nhanh === true,
        nhan: chuoi(o.nhan, 18, "")
      };
    }
  },
  "con-duong": {
    ten: "con-duong",
    tuKho: 1,
    nguNghia: {
      nhom: "duong-di",
      quanHe: ["lua-chon", "tien-trinh"],
      khongDungKhi: "Kh\xF4ng t\u1EF1 ch\u1ECDn m\u1ED9t b\xEAn khi k\u1ECBch b\u1EA3n ch\u01B0a ch\u1ECDn; kh\xF4ng \u0111\u1ED5i t\xEAn hai l\u1EF1a ch\u1ECDn.",
      suThat: ["nhanh", "chon", "chuCuoi"]
    },
    moTa: 'Con \u0111\u01B0\u1EDDng \xF4 s\xE1ng d\u1EA7n v\u1EC1 ph\xEDa qu\u1EA3 c\u1EA7u s\xE1ng \u1EDF ch\xE2n tr\u1EDDi, m\xE1y quay ti\u1EBFn t\u1EDBi. C\xF3 "nhanh" th\xEC \u0111\u01B0\u1EDDng r\u1EBD \u0111\xF4i, nh\xE1nh \u0111\u01B0\u1EE3c ch\u1ECDn s\xE1ng l\xEAn. Ch\u1EEF k\u1EBFt l\u1EDBn hi\u1EC7n \u1EDF n\u1EEDa sau c\u1EA3nh.',
    dungKhi: "t\u01B0\u01A1ng lai, h\u01B0\u1EDBng \u0111i, l\u1EF1a ch\u1ECDn, l\u1EDDi k\u1EBFt / c\xE2u h\u1ECFi cu\u1ED1i video.",
    thamSo: '{"chuCuoi":"\u226428 k\xFD t\u1EF1, c\xF3 th\u1EC3 r\u1ED7ng","nhanh":null ho\u1EB7c ["nh\xE3n tr\xE1i \u226414","nh\xE3n ph\u1EA3i \u226414"],"chon":0|1}',
    viDu: {
      chuCuoi: "B\u1EAET \u0110\u1EA6U T\u1EEA H\xD4M NAY",
      nhanh: null,
      chon: 0
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      const n = mang(o.nhanh);
      return {
        chuCuoi: chuoi(o.chuCuoi, 28, ""),
        nhanh: n.length >= 2 ? [chuoi(n[0], 14, "A"), chuoi(n[1], 14, "B")] : null,
        chon: o.chon === 1 ? 1 : 0
      };
    }
  },
  "so-nhay": {
    ten: "so-nhay",
    tuKho: 1,
    nguNghia: {
      nhom: "con-so",
      quanHe: ["dinh-luong"],
      khongDungKhi: "Kh\xF4ng c\xF3 con s\u1ED1 c\u1EE5 th\u1EC3 trong l\u1EDDi th\xEC kh\xF4ng t\u1EF1 \u0111i\u1EC1n con s\u1ED1 minh ho\u1EA1.",
      suThat: ["tu", "den", "donVi", "tienTo"]
    },
    moTa: 'Con s\u1ED1 l\u1EDBn ch\u1EA1y t\u1EEB "tu" t\u1EDBi "den" k\xE8m \u0111\u01A1n v\u1ECB v\xE0 nh\xE3n nh\u1ECF; ph\xEDa sau l\xE0 h\xE0ng c\u1ED9t s\xE1ng 3D d\xE2ng theo s\u1ED1. S\u1ED1 gi\u1EA3m th\xEC chuy\u1EC3n m\xE0u c\u1EA3nh b\xE1o.',
    dungKhi: "c\xF3 M\u1ED8T con s\u1ED1 \u0111\xE1ng nh\u1EDB trong c\xE2u (ti\u1EC1n, ph\u1EA7n tr\u0103m, s\u1ED1 n\u0103m, s\u1ED1 ng\u01B0\u1EDDi).",
    thamSo: '{"tu":s\u1ED1,"den":s\u1ED1,"donVi":"\u226410 k\xFD t\u1EF1","nhan":"\u226422 k\xFD t\u1EF1","tienTo":"\u22643 k\xFD t\u1EF1, vd + ho\u1EB7c x, c\xF3 th\u1EC3 r\u1ED7ng"}',
    viDu: {
      tu: 0,
      den: 100,
      donVi: "TRI\u1EC6U",
      nhan: "SAU 10 N\u0102M",
      tienTo: ""
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      return {
        tu: so(o.tu, -1e15, 1e15, 0),
        den: so(o.den, -1e15, 1e15, 100),
        donVi: chuoi(o.donVi, 10, ""),
        nhan: chuoi(o.nhan, 22, ""),
        tienTo: chuoi(o.tienTo, 3, "")
      };
    }
  },
  "bieu-do": {
    ten: "bieu-do",
    tuKho: 1,
    nguNghia: {
      nhom: "duong-cong",
      quanHe: ["xu-huong", "tich-luy", "hao-hut"],
      khongDungKhi: "\u0110\u01B0\u1EDDng \u0111\u1ECBnh t\xEDnh kh\xF4ng \u0111\u01B0\u1EE3c di\u1EC5n gi\u1EA3i th\xE0nh s\u1ED1 li\u1EC7u \u0111o th\u1EADt ho\u1EB7c \u0111\u1ED5i chi\u1EC1u t\u0103ng/gi\u1EA3m.",
      suThat: ["diem", "nhanDau", "nhanCuoi"]
    },
    moTa: "\u0110\u01B0\u1EDDng bi\u1EC3u \u0111\u1ED3 ph\xE1t s\xE1ng t\u1EF1 v\u1EBD d\u1EA7n tr\xEAn s\xE0n l\u01B0\u1EDBi 3D, \u0111\u1EA7u \u0111\u01B0\u1EDDng l\xE0 qu\u1EA3 c\u1EA7u s\xE1ng, m\xE1y quay tr\u01B0\u1EE3t theo. Nh\xE3n \u1EDF \u0111i\u1EC3m \u0111\u1EA7u, \u0111i\u1EC3m cu\u1ED1i, \u0111\u1EC9nh.",
    dungKhi: "xu h\u01B0\u1EDBng theo th\u1EDDi gian, \u0111\u01B0\u1EDDng cong (t\u0103ng v\u1ECDt, t\u1EE5t d\u1ED1c, l\xEAn r\u1ED3i xu\u1ED1ng, ch\u1EEF U).",
    thamSo: '{"diem":[3\u201312 s\u1ED1, h\xECnh d\u1EA1ng \u0111\u01B0\u1EDDng],"nhanDau":"\u226414","nhanCuoi":"\u226414","nhanDinh":"\u226416 nh\xE3n t\u1EA1i \u0111i\u1EC3m cao nh\u1EA5t, c\xF3 th\u1EC3 r\u1ED7ng"}',
    viDu: {
      diem: [1, 1.2, 1.5, 2, 3, 5, 8],
      nhanDau: "H\xD4M NAY",
      nhanCuoi: "30 N\u0102M",
      nhanDinh: ""
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      let diem = mang(o.diem).map((v?: any) => so(v, -1e15, 1e15, NaN)).filter((v?: any) => Number.isFinite(v)).slice(0, 12);
      if (diem.length < 3) diem = [1, 2, 3, 5, 8];
      return {
        diem,
        nhanDau: chuoi(o.nhanDau, 14, ""),
        nhanCuoi: chuoi(o.nhanCuoi, 14, ""),
        nhanDinh: chuoi(o.nhanDinh, 16, "")
      };
    }
  },
  "so-sanh": {
    ten: "so-sanh",
    tuKho: 1,
    nguNghia: {
      nhom: "hai-be",
      quanHe: ["so-sanh"],
      khongDungKhi: "Kh\xF4ng b\u1ECBa gi\xE1 tr\u1ECB hai b\xEAn ho\u1EB7c tr\xE1o b\xEAn \u0111\u1EC3 t\u1EA1o kh\xE1c bi\u1EC7t.",
      suThat: ["trai.giaTri", "phai.giaTri", "trai.nhan", "phai.nhan"]
    },
    moTa: 'Hai b\u1EC7 \u0111\u1EE9ng hai b\xEAn, m\u1ED7i b\u1EC7 m\u1ED9t c\u1ED9t s\xE1ng cao theo gi\xE1 tr\u1ECB; b\xEAn l\u1EDBn h\u01A1n r\u1EF1c m\xE0u nh\u1EA5n, b\xEAn nh\u1ECF t\u1ED1i d\u1EA7n. Ch\u1EEF "VS" gi\u1EEFa.',
    dungKhi: "so hai th\u1EE9: hai l\u1EF1a ch\u1ECDn, tr\u01B0\u1EDBc/sau, ng\u01B0\u1EDDi A/ng\u01B0\u1EDDi B, hai con s\u1ED1.",
    thamSo: '{"trai":{"nhan":"\u226416","giaTri":s\u1ED1,"chu":"\u226414 ch\u1EEF hi\u1EC7n tr\xEAn c\u1ED9t, vd 10 TRI\u1EC6U, c\xF3 th\u1EC3 r\u1ED7ng"},"phai":{c\xF9ng d\u1EA1ng}}',
    viDu: {
      trai: {
        nhan: "G\u1EECI TI\u1EBET KI\u1EC6M",
        giaTri: 3,
        chu: ""
      },
      phai: {
        nhan: "\u0110\u1EA6U T\u01AF",
        giaTri: 8,
        chu: ""
      }
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      return {
        trai: doiBen(o.trai, "A"),
        phai: doiBen(o.phai, "B")
      };
    }
  },
  "can-bang": {
    ten: "can-bang",
    tuKho: 1,
    nguNghia: {
      nhom: "can-don",
      quanHe: ["danh-doi", "so-sanh"],
      khongDungKhi: "Kh\xF4ng t\u1EF1 kh\u1EB3ng \u0111\u1ECBnh b\xEAn n\u1EB7ng h\u01A1n khi l\u1EDDi kh\xF4ng x\xE1c \u0111\u1ECBnh.",
      suThat: ["trai", "phai", "nghieng"]
    },
    moTa: "Chi\u1EBFc c\xE2n \u0111\xF2n kim lo\u1EA1i, hai \u0111\u0129a treo, \u0111\xF2n c\xE2n nghi\xEAng d\u1EA7n v\u1EC1 b\xEAn n\u1EB7ng h\u01A1n. Nh\xE3n d\u01B0\u1EDBi m\u1ED7i \u0111\u0129a.",
    dungKhi: "\u0111\xE1nh \u0111\u1ED5i, \u0111\u01B0\u1EE3c/m\u1EA5t, c\xE1n c\xE2n gi\u1EEFa hai th\u1EE9.",
    thamSo: '{"trai":"\u226414","phai":"\u226414","nghieng":"trai"|"phai"|"can"}',
    viDu: {
      trai: "TH\u1EDCI GIAN",
      phai: "TI\u1EC0N B\u1EA0C",
      nghieng: "trai"
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      return {
        trai: chuoi(o.trai, 14, ""),
        phai: chuoi(o.phai, 14, ""),
        nghieng: chon(o.nghieng, ["trai", "phai", "can"], "trai")
      };
    }
  },
  "vong-lap": {
    ten: "vong-lap",
    tuKho: 1,
    nguNghia: {
      nhom: "vong-tron",
      quanHe: ["chu-trinh"],
      khongDungKhi: "Ti\u1EBFn tr\xECnh ch\u1EC9 \u0111i m\u1ED9t chi\u1EC1u kh\xF4ng \u0111\u01B0\u1EE3c bi\u1EBFn th\xE0nh v\xF2ng quay l\u1EB7p.",
      suThat: ["buoc"]
    },
    moTa: "V\xF2ng tr\xF2n s\xE1ng n\u1EB1m ngang, 3\u20135 qu\u1EA3 c\u1EA7u tr\xEAn v\xF2ng, m\u1ED9t lu\u1ED3ng s\xE1ng ch\u1EA1y v\xF2ng quanh th\u1EAFp t\u1EEBng qu\u1EA3; nh\xE3n c\u1EA1nh m\u1ED7i qu\u1EA3. M\xE1y quay nh\xECn ch\xE9o t\u1EEB tr\xEAn.",
    dungKhi: "v\xF2ng l\u1EB7p, chu tr\xECnh, th\xF3i quen l\u1EB7p l\u1EA1i, nguy\xEAn nh\xE2n \u2013 k\u1EBFt qu\u1EA3 quay v\xF2ng.",
    thamSo: '{"buoc":[3\u20135 nh\xE3n, m\u1ED7i nh\xE3n \u226414 k\xFD t\u1EF1]}',
    viDu: {
      buoc: ["G\u1EE2I \xDD", "TH\xC8M MU\u1ED0N", "H\xC0NH \u0110\u1ED8NG", "PH\u1EA6N TH\u01AF\u1EDENG"]
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      let buoc = mang(o.buoc).map((b?: any) => chuoi(b, 14, "")).filter(Boolean).slice(0, 5);
      if (buoc.length < 3) buoc = [...buoc, "\u2026", "\u2026", "\u2026"].slice(0, 3);
      return {
        buoc
      };
    }
  },
  "bac-thang": {
    ten: "bac-thang",
    tuKho: 1,
    nguNghia: {
      nhom: "bac-thang",
      quanHe: ["tien-trinh", "tich-luy"],
      khongDungKhi: "Kh\xF4ng \u0111\u1EA3o th\u1EE9 t\u1EF1 ho\u1EB7c th\xEAm b\u01B0\u1EDBc ch\u01B0a c\xF3 trong l\u1EDDi.",
      suThat: ["muc"]
    },
    moTa: "C\xE1c b\u1EADc thang kh\u1ED1i s\xE1ng m\u1ECDc l\xEAn l\u1EA7n l\u01B0\u1EE3t, m\u1ED7i b\u1EADc m\u1ED9t s\u1ED1 th\u1EE9 t\u1EF1 v\xE0 nh\xE3n; qu\u1EA3 c\u1EA7u s\xE1ng nh\u1EA3y l\xEAn t\u1EEBng b\u1EADc.",
    dungKhi: "c\xE1c b\u01B0\u1EDBc, danh s\xE1ch vi\u1EC7c c\u1EA7n l\xE0m, ti\u1EBFn b\u1ED9 t\u1EEBng n\u1EA5c.",
    thamSo: '{"muc":[2\u20135 nh\xE3n, m\u1ED7i nh\xE3n \u226416 k\xFD t\u1EF1]}',
    viDu: {
      muc: ["VI\u1EBET RA", "CHIA NH\u1ECE", "L\xC0M M\u1ED6I NG\xC0Y"]
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      let muc = mang(o.muc).map((b?: any) => chuoi(b, 16, "")).filter(Boolean).slice(0, 5);
      if (muc.length < 2) muc = [...muc, "\u2026", "\u2026"].slice(0, 2);
      return {
        muc
      };
    }
  },
  "chu-lon": {
    ten: "chu-lon",
    tuKho: 1,
    nguNghia: {
      nhom: "chu",
      quanHe: ["khai-niem"],
      khongDungKhi: "Kh\xF4ng d\xF9ng ch\u1EEF kh\u1EB3ng \u0111\u1ECBnh \u0111i\u1EC1u l\u1EDDi kh\xF4ng n\xF3i. Tr\xEDch l\u1EDDi khi kho thi\u1EBFu h\xECnh ph\xF9 h\u1EE3p.",
      suThat: ["chu"]
    },
    moTa: 'M\u1ED9t c\u1EE5m ch\u1EEF R\u1EA4T l\u1EDBn \u0111\u1EADp v\xE0o gi\u1EEFa s\xE2n kh\u1EA5u, s\xF3ng s\xE1ng loang tr\xEAn s\xE0n v\xE0 b\u1EE5i b\u1EAFn ra, k\xE8m ti\u1EBFng "boom".',
    dungKhi: "g\u1ECDi t\xEAn kh\xE1i ni\u1EC7m ch\xEDnh, c\xE2u ch\u1ED1t, c\xFA l\u1EADt \u2014 d\xF9ng \xEDt (1\u20132 l\u1EA7n m\u1ED7i video).",
    thamSo: '{"chu":"\u226424 k\xFD t\u1EF1, d\xF9ng \\n \u0111\u1EC3 xu\u1ED1ng d\xF2ng (t\u1ED1i \u0111a 3 d\xF2ng)","mau":"trang"|"nhan"|"canh-bao"}',
    viDu: {
      chu: "L\xC3I\nK\xC9P",
      mau: "trang"
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      const chu = (typeof o.chu === "string" ? o.chu : "").replace(/\\n/g, "\n").split("\n").map((d?: any) => d.trim()).filter(Boolean).slice(0, 3).join("\n");
      return {
        chu: chuoi(chu.replace(/\n/g, "\xB6"), 24, "\u2026").replace(/¶/g, "\n"),
        mau: chon(o.mau, ["trang", "nhan", "canh-bao"], "trang")
      };
    }
  },
  "bieu-tuong": {
    ten: "bieu-tuong",
    tuKho: 1,
    nguNghia: {
      nhom: "vat-don",
      quanHe: ["bieu-tuong", "khai-niem"],
      khongDungKhi: "Kh\xF4ng \u0111\u1ED5i m\u1ED9t v\u1EADt c\u1EE5 th\u1EC3 ngo\xE0i danh s\xE1ch th\xE0nh v\u1EADt kh\xE1c r\u1ED3i coi l\xE0 minh ho\u1EA1 tr\u1EF1c ti\u1EBFp.",
      suThat: ["hinh", "nhan"]
    },
    moTa: "M\u1ED9t v\u1EADt 3D l\u1EDBn xoay ch\u1EADm tr\xEAn b\u1EC7 d\u01B0\u1EDBi \u0111\xE8n r\u1ECDi, k\xE8m nh\xE3n l\u1EDBn ph\xEDa tr\xEAn. V\u1EADt ch\u1ECDn trong danh s\xE1ch \u0111\xF3ng.",
    dungKhi: "c\xE2u n\xF3i v\u1EC1 m\u1ED9t kh\xE1i ni\u1EC7m c\xF3 h\xECnh t\u01B0\u1EE3ng: th\u1EDDi gian (dong-ho), \xFD t\u01B0\u1EDFng (bong-den), an to\xE0n/b\u1ECB kho\xE1 (o-khoa), m\u1EE5c ti\xEAu (muc-tieu), gi\xE1 tr\u1ECB (kim-cuong), c\u1EA3m x\xFAc/s\u1EE9c kho\u1EBB (trai-tim), th\u1EBF gi\u1EDBi (dia-cau), ti\u1EC1n (dong-xu), m\u1EA1ng x\xE3 h\u1ED9i/\u0111i\u1EC7n tho\u1EA1i (dien-thoai), n\xE3o/suy ngh\u0129 (nao).",
    thamSo: `{"hinh":${HINH.map((h?: any) => `"${h}"`).join("|")},"nhan":"\u226418 k\xFD t\u1EF1, c\xF3 th\u1EC3 r\u1ED7ng"}`,
    viDu: {
      hinh: "dong-ho",
      nhan: "TH\u1EDCI GIAN"
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      return {
        hinh: chon(o.hinh, HINH, "bong-den"),
        nhan: chuoi(o.nhan, 18, "")
      };
    }
  },
  "dam-dong": {
    ten: "dam-dong",
    tuKho: 1,
    nguNghia: {
      nhom: "nhom-nguoi",
      quanHe: ["ty-le", "so-sanh"],
      khongDungKhi: "Kh\xF4ng t\u1EA1o ph\u1EA7n tr\u0103m/t\u1EC9 l\u1EC7 ng\u01B0\u1EDDi khi k\u1ECBch b\u1EA3n kh\xF4ng c\xF3 ho\u1EB7c d\u1EEF li\u1EC7u kh\xF4ng bi\u1EC3u di\u1EC5n \u0111\u01B0\u1EE3c.",
      suThat: ["tong", "noiBat", "nhan"]
    },
    moTa: 'L\u01B0\u1EDBi nhi\u1EC1u h\xECnh ng\u01B0\u1EDDi 3D nh\u1ECF (10\u2013100), v\xE0i ng\u01B0\u1EDDi "noiBat" s\xE1ng m\xE0u nh\u1EA5n v\xE0 nh\xF4 l\xEAn, s\u1ED1 c\xF2n l\u1EA1i t\u1ED1i \u0111i. Nh\xE3n l\u1EDBn ph\xEDa tr\xEAn.',
    dungKhi: "t\u1EC9 l\u1EC7 ng\u01B0\u1EDDi: \xABch\u1EC9 1 tr\xEAn 10 ng\u01B0\u1EDDi\xBB, \xAB90% ng\u01B0\u1EDDi\u2026\xBB, s\u1ED1 \u0111\xF4ng vs s\u1ED1 \xEDt.",
    thamSo: '{"tong":10\u2013100,"noiBat":s\u1ED1 ng\u01B0\u1EDDi s\xE1ng (\u22651, < tong),"nhan":"\u226420 k\xFD t\u1EF1"}',
    viDu: {
      tong: 50,
      noiBat: 5,
      nhan: "CH\u1EC8 10% L\xC0M \u0110\u01AF\u1EE2C"
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      const tong = Math.round(so(o.tong, 10, 100, 50));
      return {
        tong,
        noiBat: Math.round(so(o.noiBat, 1, tong - 1, Math.max(1, Math.round(tong / 10)))),
        nhan: chuoi(o.nhan, 20, "")
      };
    }
  },
  "khinh-khi-cau": {
    ten: "khinh-khi-cau",
    tuKho: 2,
    nguNghia: {
      nhom: "khi-cau",
      quanHe: ["buong-bo", "danh-doi"],
      khongDungKhi: "Kh\xF4ng d\xF9ng nh\u01B0 m\xF4 ph\u1ECFng h\xE0ng kh\xF4ng hay s\u1ED1 li\u1EC7u s\u1EE9c n\xE2ng; t\u1EA3i l\xE0 h\xECnh t\u01B0\u1EE3ng.",
      suThat: ["nhan", "buong"]
    },
    moTa: "Khinh kh\xED c\u1EA7u c\xF3 gi\u1ECF v\xE0 t\xFAi t\u1EA3i; bu\xF4ng t\u1EA3i th\xEC bay l\xEAn, gi\u1EEF t\u1EA3i th\xEC l\u01A1 l\u1EEDng. Nh\xE3n ng\u1EAFn c\u1EA1nh gi\u1ECF.",
    dungKhi: "bu\xF4ng b\u1ECF g\xE1nh n\u1EB7ng, r\xE0ng bu\u1ED9c, ch\u1ECDn gi\u1EEF hay th\u1EA3; \u0111\xE2y l\xE0 \u1EA9n d\u1EE5.",
    thamSo: '{"nhan":"\u226418 k\xFD t\u1EF1","tai":1\u20134 t\xFAi trang tr\xED,"buong":true|false}',
    viDu: {
      nhan: "BU\xD4NG G\xC1NH N\u1EB6NG",
      tai: 3,
      buong: true
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      return {
        nhan: chuoi(o.nhan, 18, ""),
        tai: Math.round(so(o.tai, 1, 4, 3)),
        buong: o.buong === true
      };
    }
  },
  "thap-rui-ro": {
    ten: "thap-rui-ro",
    tuKho: 2,
    nguNghia: {
      nhom: "thap-khoi",
      quanHe: ["rui-ro", "hao-hut"],
      khongDungKhi: "Kh\xF4ng bi\u1EC3u di\u1EC5n x\xE1c su\u1EA5t/t\u1EC9 l\u1EC7 r\u1EE7i ro b\u1EB1ng s\u1ED1 t\u1EA7ng; ch\u1EC9 \u1EA9n d\u1EE5 n\u1EC1n t\u1EA3ng y\u1EBFu.",
      suThat: ["nhan"]
    },
    moTa: "Th\xE1p kh\u1ED1i x\u1EBFp ch\xE9o; m\u1ED9t t\u1EA7ng thi\u1EBFu kh\u1ED1i \u0111\u01B0\u1EE3c t\xF4 c\u1EA3nh b\xE1o, th\xE1p nghi\xEAng nh\u1EB9 v\u1EC1 cu\u1ED1i c\u1EA3nh. Kh\xF4ng d\xF9ng v\u1EADt l\xFD ng\u1EABu nhi\xEAn.",
    dungKhi: "n\u1EC1n t\u1EA3ng mong manh, m\u1EAFt x\xEDch y\u1EBFu, qu\u1EA3n tr\u1ECB r\u1EE7i ro.",
    thamSo: '{"tang":3\u20138 t\u1EA7ng trang tr\xED,"yeu":0\u20137 t\u1EA7ng y\u1EBFu (k\u1EB9p theo s\u1ED1 t\u1EA7ng),"nhan":"\u226418 k\xFD t\u1EF1"}',
    viDu: {
      tang: 6,
      yeu: 1,
      nhan: "N\u1EC0N T\u1EA2NG Y\u1EBEU"
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw),
        tang = Math.round(so(o.tang, 3, 8, 6));
      return {
        tang,
        yeu: Math.round(so(o.yeu, 0, tang - 1, 1)),
        nhan: chuoi(o.nhan, 18, "")
      };
    }
  },
  domino: {
    ten: "domino",
    tuKho: 2,
    nguNghia: {
      nhom: "domino",
      quanHe: ["day-chuyen", "tien-trinh"],
      khongDungKhi: "Kh\xF4ng bi\u1EBFn t\u01B0\u01A1ng quan th\xE0nh quan h\u1EC7 nh\xE2n qu\u1EA3; s\u1ED1 qu\xE2n l\xE0 trang tr\xED, kh\xF4ng ph\u1EA3i s\u1ED1 b\u01B0\u1EDBc th\u1EADt.",
      suThat: ["nhanDau", "nhanCuoi"]
    },
    moTa: "H\xE0ng qu\xE2n domino l\u1EA7n l\u01B0\u1EE3t nghi\xEAng \u0111\u1ED5, qu\xE2n cu\u1ED1i s\xE1ng l\xEAn; nh\xE3n \u0111i\u1EC3m \u0111\u1EA7u/\u0111\xEDch. Chuy\u1EC3n \u0111\u1ED9ng x\xE1c \u0111\u1ECBnh theo khung.",
    dungKhi: "h\u1EC7 qu\u1EA3 d\xE2y chuy\u1EC1n, kh\u1EDFi \u0111\u1ED9ng m\u1ED9t h\xE0nh \u0111\u1ED9ng k\xE9o theo h\xE0nh \u0111\u1ED9ng sau.",
    thamSo: '{"so":4\u201310 qu\xE2n trang tr\xED,"nhanDau":"\u226414 k\xFD t\u1EF1","nhanCuoi":"\u226414 k\xFD t\u1EF1"}',
    viDu: {
      so: 7,
      nhanDau: "KH\u1EDEI \u0110\u1EA6U",
      nhanCuoi: "LAN TO\u1EA2"
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      return {
        so: Math.round(so(o.so, 4, 10, 7)),
        nhanDau: chuoi(o.nhanDau, 14, ""),
        nhanCuoi: chuoi(o.nhanCuoi, 14, "")
      };
    }
  },
  "binh-tich-luy": {
    ten: "binh-tich-luy",
    tuKho: 2,
    nguNghia: {
      nhom: "binh-chua",
      quanHe: ["tich-luy", "nguong"],
      khongDungKhi: "M\u1EF1c n\u01B0\u1EDBc l\xE0 h\xECnh t\u01B0\u1EE3ng; kh\xF4ng hi\u1EC7n \u0111\u01A1n v\u1ECB/ph\u1EA7n tr\u0103m nh\u01B0 d\u1EEF ki\u1EC7n th\u1EADt.",
      suThat: ["nhan"]
    },
    moTa: "B\xECnh ch\u1EE9a v\xE0 d\xF2ng gi\u1ECDt s\xE1ng; m\u1EF1c n\u01B0\u1EDBc d\xE2ng \u0111\u1EBFn m\u1EE9c cho ph\xE9p, v\xF2ng ng\u01B0\u1EE1ng s\xE1ng khi v\u01B0\u1EE3t. Kh\xF4ng in s\u1ED1 \u0111o gi\u1EA3.",
    dungKhi: "t\xEDch lu\u1EF9 \u0111\u1EC1u \u0111\u1EB7n, \u0111\u1EA1t ng\u01B0\u1EE1ng, k\u1EBFt qu\u1EA3 c\u1EE7a nhi\u1EC1u \u0111\xF3ng g\xF3p nh\u1ECF.",
    thamSo: '{"muc":0.1\u20130.95 m\u1EF1c minh ho\u1EA1,"nguong":0.2\u20130.9 ng\u01B0\u1EE1ng minh ho\u1EA1,"nhan":"\u226418 k\xFD t\u1EF1"}',
    viDu: {
      muc: 0.85,
      nguong: 0.65,
      nhan: "T\xCDCH LU\u1EF8 M\u1ED6I NG\xC0Y"
    },
    kep: (raw?: any) => {
      const o = doiTuong(raw);
      return {
        muc: so(o.muc, 0.1, 0.95, 0.85),
        nguong: so(o.nguong, 0.2, 0.9, 0.65),
        nhan: chuoi(o.nhan, 18, "")
      };
    }
  }
};
export const DS_MAU = Object.keys(DANH_MUC);
function danhMucChoAI(coNguNghia: any = false, phienBanKho: any = 2) {
  return DS_MAU.filter((t?: any) => DANH_MUC[t].tuKho <= phienBanKho).map((t?: any) => {
    const m = DANH_MUC[t];
    return `- "${m.ten}": ${m.moTa}
  D\xF9ng khi: ${m.dungKhi}
  thamSo: ${m.thamSo}
  V\xED d\u1EE5: ${JSON.stringify(m.viDu)}` + (coNguNghia ? `
  Nh\xF3m \u1EA9n d\u1EE5: ${m.nguNghia.nhom}; quanHe: ${m.nguNghia.quanHe.join("|")}. Tr\xE1nh: ${m.nguNghia.khongDungKhi} Gi\u1EEF \u0111\xFAng: ${m.nguNghia.suThat.join(", ")}.` : "");
  }).join("\n");
}
