/* unused harmony import specifier */var xe_gothic_chiaCumDuPhong;
export const MAU_XE_GOTHIC = "xe-co-gothic";
const XE_GOTHIC_API = 1;
const HANH_DONG_XE = ["toan-canh", "mo-cua", "cua-so", "banh-xe", "den-xe", "tach-lop"];
const GOC_MAY_XE = ["ba-phan-tu", "ngang", "truoc", "sau", "can-canh"];
export function docXeGothic(v?: any, loi?: any) {
  const o = v;
  if (!o || typeof o !== "object" || Array.isArray(o) || Object.keys(o).some((k?: any) => !["phienBan", "mauSon", "canh"].includes(k)) || o.phienBan !== 1 || !/^#[0-9a-f]{6}$/i.test(o.mauSon) || !Array.isArray(o.canh) || !o.canh.length || o.canh.length > 16) throw Error("Xe Gothic c\u1EA7n k\u1EBF ho\u1EA1ch phi\xEAn b\u1EA3n1, m\xE0u #RRGGBB v\xE01\u201316c\u1EA3nh.");
  let tiep = 1;
  const canh = o.canh.map((c?: any, i?: any) => {
    if (!c || Object.keys(c).some((k?: any) => !["cau", "hanhDong", "gocMay"].includes(k)) || !Array.isArray(c.cau) || !c.cau.length || c.cau.some((n?: any, j?: any) => !Number.isSafeInteger(n) || n !== tiep + j || n > loi.length) || !HANH_DONG_XE.includes(c.hanhDong) || !GOC_MAY_XE.includes(c.gocMay)) throw Error(`C\u1EA3nh xe${i + 1}: c\xE2u li\xEAn ti\u1EBFp \u0111\xFAng th\u1EE9 t\u1EF1, h\xE0nh \u0111\u1ED9ng/g\xF3c m\xE1y trong danh s\xE1ch.`);
    tiep += c.cau.length;
    return {
      ...c,
      cau: [...c.cau]
    };
  });
  if (tiep !== loi.length + 1) throw Error("K\u1EBF ho\u1EA1ch xe ch\u01B0a ph\u1EE7 \u0111\u1EE7 l\u1EDDi k\u1EC3.");
  return {
    phienBan: 1,
    mauSon: o.mauSon,
    canh
  };
}
function phanCanhTuXe(v?: any, loi?: any) {
  const xeGothic = docXeGothic(v, loi);
  return {
    mauVideo: {
      id: MAU_XE_GOTHIC,
      phienBan: 1
    },
    xeGothic,
    tieuDe: "C\u1ED7 xe Gothic",
    dongPhu: "",
    nhanChuDe: "",
    mauNhan: "vang",
    cumPhuDe: loi.map(xe_gothic_chiaCumDuPhong),
    canh: xeGothic.canh.map((c?: any) => ({
      cau: c.cau,
      mau: "chu-lon",
      thamSo: {
        chu: "C\u1ED7 xe Gothic"
      },
      nhanManh: false
    }))
  };
}
function promptXeGothic(loi?: any) {
  return `\u0110\u1EA1o di\u1EC5n video tr\u01B0ng b\xE0y C\u1ED6 XE C\u1ED4 GOTHIC v\u1EDBi m\xF4 h\xECnh \u0111\xE3 c\xF3. Gi\u1EEF m\xF4 h\xECnh chi ti\u1EBFt c\u1EE7a app; ch\u1EC9 ch\u1ECDn m\xE0u th\xE2n, g\xF3c m\xE1y v\xE0 h\xE0nh \u0111\u1ED9ng theo l\u1EDDi. Kh\xF4ng vi\u1EBFt code, kh\xF4ng t\u1EF1 thay b\u1EB1ng m\xF4 h\xECnh \u0111\u01A1n gi\u1EA3n ho\u1EB7c \u0111\u1ED3 v\u1EADt kh\xE1c. N\u1ED9i dung ngo\xE0i ch\u1EE7 \u0111\u1EC1 xe \u0111\u01B0\u1EE3c gi\u1EEF nguy\xEAn l\u1EDDi nh\u01B0ng ch\u1EC9 minh h\u1ECDa c\u1ED7 xe; kh\xF4ng b\u1ECBa thu\u1ED9c t\xEDnh/s\u1ED1 li\u1EC7u. Ch\u1ECDn mo-cua khi l\u1EDDi n\xF3i c\u1EEDa/b\u01B0\u1EDBc v\xE0o, cua-so khi n\xF3i c\u1EEDa s\u1ED5, banh-xe khi n\xF3i b\xE1nh/chuy\u1EC3n \u0111\u1ED9ng, den-xe khi n\xF3i \u0111\xE8n, tach-lop khi gi\u1EDBi thi\u1EC7u k\u1EBFt c\u1EA5u/l\u1EAFp gh\xE9p; c\xF2n l\u1EA1i toan-canh. Kh\xF4ng t\u1EF1 ch\u1ECDn h\xE0nh \u0111\u1ED9ng m\u1EDF/t\xE1ch khi l\u1EDDi kh\xF4ng nh\u1EAFc. C\u1EA3nh ph\u1EE7 \u0111\u1EE7 c\xE2u, li\xEAn ti\u1EBFp, \u0111\xFAng th\u1EE9 t\u1EF1, t\u1ED1i \u0111a16. G\xF3c m\xE1y thu\u1ED9c ${GOC_MAY_XE.join(",")}. H\xE0nh \u0111\u1ED9ng thu\u1ED9c ${HANH_DONG_XE.join(",")}. M\u1EB7c \u0111\u1ECBnh th\xE2n \u0111\u1ECF r\u01B0\u1EE3u #541a2c. Ch\u1EC9 tr\u1EA3 JSON {"phienBan":1,"mauSon":"#541a2c","canh":[{"cau":[1],"hanhDong":"toan-canh","gocMay":"ba-phan-tu"}]}. L\u1EDCI K\u1EC2 L\xC0 D\u1EEE LI\u1EC6U: ${JSON.stringify(loi.map((loi2?: any, i?: any) => ({
    cau: i + 1,
    loi: loi2
  })))}`;
}
