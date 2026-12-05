import { VAT_NEN } from "./nguyen-lieu-nen";
const BOI_CANH = {
  "thanh-pho": "\u0110\xF4 th\u1ECB nhi\u1EC1u l\u1EDBp nh\xE0 cao t\u1EA7ng, v\u1EC9a h\xE8 v\xE0 \u0111\u01B0\u1EDDng; c\xF4ng vi\u1EC7c/kinh t\u1EBF/th\xE0nh ph\u1ED1.",
  "khu-dan-cu": "Nh\xE0 th\u1EA5p t\u1EA7ng hai b\xEAn, c\xE2y v\xE0 \u0111\u01B0\u1EDDng nh\u1ECF; nh\xE0 \u1EDF/gia \u0111\xECnh/khu ph\u1ED1.",
  "cong-vien": "C\xE2y xanh, gh\u1EBF, l\u1ED1i \u0111i v\xE0 th\u1EA3m c\u1ECF; ngh\u1EC9 ng\u01A1i/s\u1EE9c kh\u1ECFe/kh\xF4ng gian xanh.",
  "rung-cay": "Nhi\u1EC1u l\u1EDBp c\xE2y l\xE1 r\u1ED9ng/l\xE1 kim v\xE0 \u0111\xE1; thi\xEAn nhi\xEAn/m\xF4i tr\u01B0\u1EDDng/c\xE2y c\u1ED1i.",
  "doi-nui": "D\xE3y n\xFAi xa, s\u01B0\u1EDDn \u0111\u1ED3i, \u0111\xE1 v\xE0 c\xE2y; h\xE0nh tr\xECnh/kh\xE1m ph\xE1/v\u01B0\u1EE3t kh\xF3.",
  "bai-bien": "C\xE1t, bi\u1EC3n chuy\u1EC3n s\xF3ng, c\xE2y c\u1ECD v\xE0 \u0111\xE1; du l\u1ECBch/ngh\u1EC9 d\u01B0\u1EE1ng/\u0111\u1EA1i d\u01B0\u01A1ng.",
  "bau-troi": "B\u1EA7u tr\u1EDDi r\u1ED9ng, m\xE2y tr\xF4i, m\u1EB7t tr\u1EDDi ho\u1EB7c m\u1EB7t tr\u0103ng; bay/\xFD t\u01B0\u1EDFng/\u01B0\u1EDBc m\u01A1.",
  "van-phong": "Ph\xF2ng l\xE0m vi\u1EC7c c\xF3 c\u1EEDa s\u1ED5, b\xE0n, gh\u1EBF v\xE0 k\u1EC7 s\xE1ch; c\xF4ng vi\u1EC7c/h\u1ECDc t\u1EADp/m\xE1y t\xEDnh.",
  "phong-khach": "Ph\xF2ng c\xF3 c\u1EEDa s\u1ED5, sofa, b\xE0n tr\xE0 v\xE0 \u0111\xE8n; gia \u0111\xECnh/sinh ho\u1EA1t/n\u1ED9i th\u1EA5t.",
  "vu-tru": "Kh\xF4ng gian sao, qu\u1EF9 \u0111\u1EA1o v\xE0 h\xE0nh tinh; v\u0169 tr\u1EE5/c\xF4ng ngh\u1EC7/kh\xE1m ph\xE1 kh\xF4ng gian.",
  "sa-mac": "C\u1ED3n c\xE1t, \u0111\xE1, n\u1EAFng v\xE0 ch\xE2n tr\u1EDDi xa; sa m\u1EA1c/kh\xF4 h\u1EA1n/h\xE0nh tr\xECnh.",
  "dong-tuyet": "\u0110\u1ED3i tuy\u1EBFt, c\xE2y l\xE1 kim v\xE0 \u0111\xE1; m\xF9a \u0111\xF4ng/l\u1EA1nh/kh\xED h\u1EADu.",
  "dong-que": "\u0110\u1ED3ng c\u1ECF, h\xE0ng c\xE2y, nh\xE0 th\u1EA5p xa v\xE0 lu\u1ED1ng \u0111\u1EA5t; n\xF4ng th\xF4n/n\xF4ng nghi\u1EC7p.",
  "ben-cang": "M\u1EB7t n\u01B0\u1EDBc, c\u1EA7u c\u1EA3ng, kho v\xE0 nh\xE0 xa; v\u1EADn t\u1EA3i/bi\u1EC3n/th\u01B0\u01A1ng m\u1EA1i.",
  "thu-vien": "Nhi\u1EC1u k\u1EC7 s\xE1ch, b\xE0n \u0111\u1ECDc v\xE0 c\u1EEDa s\u1ED5; tri th\u1EE9c/\u0111\u1ECDc s\xE1ch/nghi\xEAn c\u1EE9u.",
  "lop-hoc": "B\xE0n gh\u1EBF x\u1EBFp h\xE0ng, b\u1EA3ng v\xE0 c\u1EEDa s\u1ED5; tr\u01B0\u1EDDng h\u1ECDc/gi\xE1o d\u1EE5c."
};
export const MA_BOI_CANH = Object.keys(BOI_CANH);
export const laBoiCanh = (ma?: any) => Object.prototype.hasOwnProperty.call(BOI_CANH, ma);
export const laTrongPhong = (ma?: any) => ["van-phong", "phong-khach", "thu-vien", "lop-hoc"].includes(ma);
export const DUONG_PHO = {
  rong: 5.5,
  tamX: 0,
  tamZ: -10,
  dai: 60,
  gioiHanTamXe: 1.75
};
const CAC_ANH_SANG = ["binh-minh", "ban-ngay", "hoang-hon", "ban-dem", "trong-nha"];
export const LUA_CHON_HINH_THUC = {
  anhSang: CAC_ANH_SANG,
  thoiTiet: ["quang", "may-nhieu", "suong-nhe", "mua-nhe", "tuyet-roi"],
  matDoNen: ["thua", "vua", "day"],
  gocMay: ["ngang", "thap", "cao", "cheo-trai", "cheo-phai"],
  coCanh: ["toan", "trung", "can"],
  bangMauNen: ["tu-nhien", "am", "lanh", "pastel", "tram"],
  matDat: ["theo-canh", "co", "cat", "da", "gach", "go"],
  kieuPhuDe: ["cum-nhan", "trang-ro", "hop-mau", "gach-chan", "vien-chu"],
  kieuTieuDe: ["gach-sang", "nhan-khoi", "can-trai", "toi-gian"],
  nhanCanh: ["an", "hien"],
  nhacNen: ["mac-dinh", "em-diu", "truyen-cam-hung", "cong-nghe", "soi-dong", "tram-lang", "tat"]
};
export const ANH_SANG = {
  "binh-minh": {
    troi: "#afcbd5",
    chanTroi: "#ffcf9e",
    nang: "#ffe0b0",
    dat: "#647973",
    cuongDo: 2.3,
    bu: 0.8,
    huong: [-8, 5, -5],
    matTroi: [-7, 5, -16]
  },
  "ban-ngay": {
    troi: "#83c9ed",
    chanTroi: "#d7eff5",
    nang: "#fff8e8",
    dat: "#62736b",
    cuongDo: 2.8,
    bu: 1.1,
    huong: [-5, 11, 6],
    matTroi: [-8, 10, -18]
  },
  "hoang-hon": {
    troi: "#967fa5",
    chanTroi: "#f6b075",
    nang: "#ffae72",
    dat: "#555064",
    cuongDo: 1.8,
    bu: 0.6,
    huong: [9, 3, -4],
    matTroi: [7, 3.8, -16]
  },
  "ban-dem": {
    troi: "#0d1837",
    chanTroi: "#263d62",
    nang: "#b8d4ff",
    dat: "#242d4a",
    cuongDo: 0.9,
    bu: 0.65,
    huong: [5, 9, -3],
    matTroi: [7, 8, -18]
  },
  "trong-nha": {
    troi: "#a1bfcb",
    chanTroi: "#d9e6e8",
    nang: "#fff1dc",
    dat: "#786957",
    cuongDo: 1.7,
    bu: 0.85,
    huong: [-6, 8, 4],
    matTroi: [-8, 10, -18]
  }
};
export const MAU_BOI_CANH = {
  "thanh-pho": {
    nen: "#83c9ed",
    san: "#858c92",
    vien: "#ced7df"
  },
  "khu-dan-cu": {
    nen: "#83c9ed",
    san: "#89a87a",
    vien: "#d9c5a1"
  },
  "cong-vien": {
    nen: "#83c9ed",
    san: "#7ca46c",
    vien: "#b9cc8b"
  },
  "rung-cay": {
    nen: "#9ac9c3",
    san: "#557c53",
    vien: "#b4c58b"
  },
  "doi-nui": {
    nen: "#a6cce1",
    san: "#819979",
    vien: "#b0bbc2"
  },
  "bai-bien": {
    nen: "#83c9ed",
    san: "#e5cc95",
    vien: "#4fbec6"
  },
  "bau-troi": {
    nen: "#83c9ed",
    san: "#c7e8f0",
    vien: "#f7f4e5"
  },
  "van-phong": {
    nen: "#b1c5d0",
    san: "#b9a58b",
    vien: "#e0e2de"
  },
  "phong-khach": {
    nen: "#c1c9c6",
    san: "#bda385",
    vien: "#e6d9c8"
  },
  "vu-tru": {
    nen: "#070d26",
    san: "#151d3b",
    vien: "#7e8fb8"
  },
  "sa-mac": {
    nen: "#d8b99a",
    san: "#d9b173",
    vien: "#ab8257"
  },
  "dong-tuyet": {
    nen: "#a5c8d9",
    san: "#dae8ed",
    vien: "#93b1bd"
  },
  "dong-que": {
    nen: "#a3d2db",
    san: "#91ab65",
    vien: "#c1b16e"
  },
  "ben-cang": {
    nen: "#9dc8de",
    san: "#b3a18a",
    vien: "#559ca9"
  },
  "thu-vien": {
    nen: "#c4c2b0",
    san: "#ae9273",
    vien: "#e3d4b8"
  },
  "lop-hoc": {
    nen: "#bad2cd",
    san: "#b4aa8c",
    vien: "#dce5db"
  }
};
const id = (goi?: any, ten?: any) => `kenney/${goi}/${ten}`;
export function danVatNen(ma?: any, bienThe: any = 0, matDo: any = "vua") {
  const ds: any[] = [],
    v = bienThe,
    ben = v % 2 ? -1 : 1;
  const them = (goi?: any, ten?: any, x?: any, z?: any, tyLe?: any, quay: any = 0) => {
    ds.push({
      id: id(goi, ten),
      viTri: [x * ben, 0, z],
      tyLe,
      quay: quay * ben
    });
  };
  if (ma === "thanh-pho") {
    for (let i = 0; i < 10; i++) {
      const benNha = i % 2 ? -1 : 1,
        lop = Math.floor(i / 2);
      them("city-kit-commercial", i < 4 ? `building-${"abcdef"[(i + v) % 6]}` : `building-skyscraper-${"abcd"[(i + v) % 4]}`, benNha * (3.7 + lop % 2 * 1.6), -3.5 - lop * 2.8, 3.3 + lop * 0.6 + (i + v) % 3 * 0.5, 0.1 * benNha);
    }
  }
  if (ma === "khu-dan-cu") for (let i = 0; i < 6; i++) {
    them("city-kit-suburban", `building-type-${"abcdgk"[(i + v) % 6]}`, (i % 2 ? -1 : 1) * (4 + Math.floor(i / 2) * 0.7), -3.8 - Math.floor(i / 2) * 3.3, 3.1 + i % 2 * 0.5, i % 2 ? 0.25 : -0.25);
    them("nature-kit", "tree_default", (i % 2 ? -1 : 1) * 2.9, -5 - Math.floor(i / 2) * 3.5, 2.3);
  }
  if (ma === "cong-vien" || ma === "rung-cay") for (let i = 0; i < (ma === "rung-cay" ? 12 : 6); i++) {
    them("nature-kit", ["tree_default", "tree_detailed", "tree_cone", "tree_pineDefaultA"][(i + v) % 4], (i % 2 ? -1 : 1) * (3.2 + (i + v) % 3 * 1.4), -3.5 - Math.floor(i / 2) * 2.8, 3.3 + (i + v) % 3 * 0.7, i * 0.7);
  }
  if (ma === "cong-vien") {
    them("furniture-kit", "bench", -3.3, -2.8, 2.1, 0.35);
    them("furniture-kit", "bench", 3.9, -6, 2.2, -0.35);
  }
  if (ma === "doi-nui" || ma === "rung-cay") for (let i = 0; i < 4; i++) them("nature-kit", ["rock_largeA", "rock_largeC", "rock_tallA"][(i + v) % 3], (i % 2 ? -1 : 1) * (3.8 + i * 0.6), -3 - i * 2, 1.3 + i % 2 * 0.8, i);
  if (ma === "doi-nui") for (let i = 0; i < 4; i++) them("nature-kit", "tree_pineDefaultA", (i % 2 ? -1 : 1) * (4 + i), -6 - i, 2.5 + i * 0.3);
  if (ma === "dong-tuyet") for (let i = 0; i < 8; i++) them("nature-kit", "tree_pineDefaultA", (i % 2 ? -1 : 1) * (3.7 + i % 3), -4 - Math.floor(i / 2) * 3, 3.4 + i % 3 * 0.4);
  if (ma === "dong-que") for (let i = 0; i < 8; i++) {
    them("nature-kit", "tree_default", (i % 2 ? -1 : 1) * (4 + i % 3), -4 - Math.floor(i / 2) * 3, 2.8);
    if (i < 2) them("city-kit-suburban", `building-type-${"abcdgk"[(i + v) % 6]}`, (i % 2 ? -1 : 1) * 6, -11, 3);
  }
  if (ma === "bai-bien") {
    for (let i = 0; i < 4; i++) them("nature-kit", i % 2 ? "tree_palmTall" : "tree_palm", (i % 2 ? -1 : 1) * (4 + Math.floor(i / 2) * 2), -3.7 - Math.floor(i / 2) * 4, 3.8 + i % 2 * 0.8, i * 0.4 + v * 0.3);
    them("nature-kit", "rock_largeA", -3.5, -4.2, 1.3);
  }
  if (ma === "van-phong") {
    them("furniture-kit", "desk", -3.5, -3.2, 2.8, 0.3);
    them("furniture-kit", "chairDesk", -3.4, -1.8, 1.7, 2.9);
    them("furniture-kit", "bookcaseOpen", 3.5, -5.2, 3.2, -0.2);
    them("furniture-kit", "lampRoundFloor", 4.2, -2.6, 2.6);
  }
  if (ma === "phong-khach") {
    them("furniture-kit", v > 1 ? "loungeDesignSofa" : "loungeSofa", -2.9, -4.6, 3.7, 0.3);
    them("furniture-kit", "tableCoffee", -2.6, -2.7, 1.8, 0.3);
    them("furniture-kit", "lampRoundFloor", 3.6, -3.3, 3.1);
    them("furniture-kit", "bookcaseOpen", 4, -6.2, 2.8);
  }
  if (ma === "thu-vien") for (let i = 0; i < 8; i++) them("furniture-kit", "bookcaseOpen", (i % 2 ? -1 : 1) * 4.2, -3 - Math.floor(i / 2) * 2.2, 3, i % 2 ? -0.4 : 0.4);
  if (ma === "lop-hoc") for (let i = 0; i < 8; i++) {
    them("furniture-kit", "desk", (i % 2 ? -1 : 1) * 3.5, -3.7 - Math.floor(i / 2) * 2.7, 2.1);
    them("furniture-kit", "chairDesk", (i % 2 ? -1 : 1) * 3.5, -2.7 - Math.floor(i / 2) * 2.7, 1.4, Math.PI);
  }
  if (ma === "ben-cang") for (let i = 0; i < 4; i++) them("city-kit-commercial", `building-${"abcdef"[(i + v) % 6]}`, (i % 2 ? -1 : 1) * (4.5 + i), -7 - i * 2, 3 + i * 0.4);
  const ngauNhien = (i?: any) => {
    let n = (bienThe ^ Math.imul(i + 17, 73244475)) >>> 0;
    n = Math.imul(n ^ n >>> 16, 73244475);
    return ((n ^ n >>> 16) >>> 0) / 4294967296;
  };
  const doi = ds.map((x?: any, i?: any) => {
    const nhom = x.id.replace(/building-skyscraper-[a-e]$/, "building-skyscraper-").replace(/building-[a-n]$/, "building-").replace(/building-type-[a-u]$/, "building-type-").replace(/tree_(default|detailed|cone|pine|palm).*/, "tree_$1").replace(/lounge(?:Design)?Sofa.*/, "lounge");
    const ungVien = nhom === x.id ? [] : VAT_NEN.filter((y?: any) => y.id.startsWith(nhom));
    return {
      ...x,
      id: ungVien.length ? ungVien[Math.floor(ngauNhien(i + 120) * ungVien.length)].id : x.id,
      viTri: [x.viTri[0] + (ngauNhien(i) - 0.5) * 0.7, 0, x.viTri[2] - ngauNhien(i + 30) * 1.5],
      tyLe: x.tyLe * (0.9 + ngauNhien(i + 60) * 0.2),
      quay: x.quay + (ngauNhien(i + 90) - 0.5) * 0.2
    };
  });
  if (matDo === "thua") return doi.filter((_?: any, i?: any) => i % 2 === 0);
  if (matDo === "day") return [...doi, ...doi.filter((_?: any, i?: any) => i % 2 === 0).map((x?: any) => ({
    ...x,
    viTri: [x.viTri[0] * 1.35, x.viTri[1], x.viTri[2] - 4],
    tyLe: x.tyLe * 0.85
  }))];
  return doi;
}
export function vatNenCanDung(canh?: any) {
  const ids: Set<any> = new Set(canh.flatMap((c?: any) => c.nenTrong ? [] : danVatNen(c.khongGian, c.bienTheNen, c.matDoNen).map((x?: any) => x.id)));
  return [...ids].map((id2?: any) => {
    const vat = VAT_NEN.find((v?: any) => v.id === id2);
    if (!vat) throw new Error(`Thi\u1EBFu nguy\xEAn li\u1EC7u b\u1ED1i c\u1EA3nh \u0111\xE3 ch\u1ED1t: ${id2}`);
    return vat;
  });
}
function goiYBoiCanh(loi?: any, vat: any = "") {
  const s = (loi + " " + vat).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase();
  if (/sa mac|kho han|desert/.test(s)) return ["sa-mac", "doi-nui"];
  if (/mua dong|tuyet|snow|winter/.test(s)) return ["dong-tuyet", "doi-nui"];
  if (/nong nghiep|nong thon|dong que|nong trai|farm/.test(s)) return ["dong-que", "khu-dan-cu"];
  if (/ben cang|van tai bien|cang bien|harbor/.test(s)) return ["ben-cang", "bai-bien"];
  if (/truong hoc|lop hoc|giao duc|school/.test(s)) return ["lop-hoc", "thu-vien"];
  if (/thu vien|doc sach|trithuc|nghien cuu/.test(s)) return ["thu-vien", "van-phong"];
  if (/vu tru|hanh tinh|thien ha|phi hanh|space|rocket/.test(s)) return ["vu-tru", "bau-troi"];
  if (/bai bien|dai duong|du lich bien|beach|ocean|boat|ship/.test(s)) return ["bai-bien", "bau-troi"];
  if (/may bay|bau troi|dam may|uoc mo|aircraft|airplane/.test(s)) return ["bau-troi", "doi-nui"];
  if (/nui|leo nui|mountain/.test(s)) return ["doi-nui", "rung-cay"];
  if (/rung|forest/.test(s)) return ["rung-cay", "doi-nui", "cong-vien"];
  if (/cay|thien nhien|moi truong|tree|plant/.test(s)) return ["cong-vien", "rung-cay", "doi-nui"];
  if (/phong khach|sofa|sinh hoat|gia dinh|couch|lounge/.test(s)) return ["phong-khach", "khu-dan-cu"];
  if (/van phong|lam viec|may tinh|hoc|sach|ban ghe|computer|desk|book/.test(s)) return ["van-phong", "phong-khach"];
  if (/ngoi nha|can nha|nha o|khu pho|house|suburban/.test(s)) return ["khu-dan-cu", "thanh-pho"];
  if (/thanh pho|do thi|toa nha|building|xe|car|truck|duong pho|kinh te|cong viec/.test(s)) return ["thanh-pho", "khu-dan-cu"];
  return ["phong-vom", "bac-thang", "dao-noi", "bau-troi"];
}
