import { docMauChu } from "./chu";
import { MAU_CHU_AUTOEDIT } from "./mau-chu-autoedit";
const mau_chu_moc = [{
  t: 0,
  x: 0,
  y: 0.55,
  sx: 1,
  sy: 1,
  quay: 0,
  mo: 0
}, {
  t: 1,
  x: 0,
  y: 0,
  sx: 1,
  sy: 1,
  quay: 0,
  mo: 1
}];
const mau_chu_goc = {
  phong: "dam",
  co: 0.055,
  mau: "#172c35",
  mauNhan: "#b74c25",
  chuHoa: false,
  gianChu: 0,
  nghieng: 0,
  vien: 0,
  mauVien: "#ffffff",
  nen: "#fff7e9",
  moNen: 0.96,
  boGoc: 0.2,
  bong: false,
  tach: "tu",
  tre: 0.04,
  vaoGiay: 0.4,
  raGiay: 0.12,
  nhan: "cuoi",
  moc: mau_chu_moc
};
const tao = (id?: any, ten?: any, moTa?: any, k?: any, p?: any) => ({
  id,
  coSan: true,
  mau: docMauChu({
    phienBan: 1,
    ten,
    moTa,
    tieuDe: {
      ...mau_chu_goc,
      ...k,
      co: 0.064
    },
    nhan: {
      ...mau_chu_goc,
      ...k,
      co: 0.022,
      tach: "cum",
      chuHoa: true,
      gianChu: 0.1
    },
    dongPhu: {
      ...mau_chu_goc,
      ...k,
      co: 0.028,
      tach: "cum"
    },
    phuDe: {
      ...mau_chu_goc,
      ...p,
      co: 0.043
    }
  })
});
export const MAU_CHU_CO_SAN = [tao("co-san-bien-tap", "Bi\xEAn t\u1EADp thanh l\u1ECBch", "Ch\u1EEF \u0111\u1EADm tho\xE1ng, hi\u1EC7n l\u1EA7n l\u01B0\u1EE3t theo t\u1EEB tr\xEAn n\u1EC1n gi\u1EA5y s\xE1ng.", {}, {}), tao("co-san-tieu-diem", "Ti\xEAu \u0111i\u1EC3m t\u01B0\u01A1ng ph\u1EA3n", "Ch\u1EEF h\u1EB9p in hoa, n\xE9t vi\u1EC1n s\xE1ng tr\xEAn kh\u1ED1i \u0111\u1EADm; nh\u1EA5n t\u1EEB cu\u1ED1i.", {
  phong: "hep",
  chuHoa: true,
  gianChu: 0.04,
  mau: "#ffffff",
  mauNhan: "#ffd15e",
  nen: "#172633",
  moNen: 0.96,
  tach: "cum",
  moc: [{
    t: 0,
    x: -0.65,
    y: 0,
    sx: 1,
    sy: 1,
    quay: 0,
    mo: 0
  }, {
    t: 1,
    x: 0,
    y: 0,
    sx: 1,
    sy: 1,
    quay: 0,
    mo: 1
  }]
}, {
  phong: "hep",
  chuHoa: true,
  mau: "#ffffff",
  mauNhan: "#ffd15e",
  nen: "#172633",
  moNen: 0.96,
  tach: "tu",
  vien: 0.012,
  mauVien: "#172633"
}), tao("co-san-nhip-mau", "Nh\u1ECBp m\xE0u", "M\u1EA3ng t\xEDm d\u1ECBu, ch\u1EEF nh\u1EA5n lu\xE2n phi\xEAn v\xE0 chuy\u1EC3n \u0111\u1ED9ng co gi\xE3n nh\u1EB9.", {
  mau: "#412451",
  mauNhan: "#ac3c5e",
  nen: "#faf0ff",
  moNen: 0.97,
  tach: "ky-tu",
  tre: 0.025,
  moc: [{
    t: 0,
    x: 0,
    y: 0,
    sx: 0.8,
    sy: 1.2,
    quay: -4,
    mo: 0
  }, {
    t: 0.65,
    x: 0,
    y: 0,
    sx: 1.04,
    sy: 0.96,
    quay: 1,
    mo: 1
  }, {
    t: 1,
    x: 0,
    y: 0,
    sx: 1,
    sy: 1,
    quay: 0,
    mo: 1
  }]
}, {
  mau: "#412451",
  mauNhan: "#ac3c5e",
  nen: "#faf0ff",
  moNen: 0.97,
  nhan: "luan-phien",
  tach: "tu"
}), ...MAU_CHU_AUTOEDIT];
