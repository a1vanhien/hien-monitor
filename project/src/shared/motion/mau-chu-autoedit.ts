import chu_autoedit from "./chu-autoedit.json";
import { docMauChu, tuongPhanChu } from "./chu";
function nen(s?: any) {
  if (s.startsWith("#")) return {
    nen: s.toLowerCase(),
    moNen: 1
  };
  const m = /^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/.exec(s);
  if (!m) throw Error("M\xE0u n\u1EC1n ngu\u1ED3n AutoEdit kh\xF4ng \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3: " + s);
  return {
    nen: "#" + m.slice(1, 4).map((n?: any) => Number(n).toString(16).padStart(2, "0")).join(""),
    moNen: Number(m[4])
  };
}
const phong = (s?: any) => s.includes("Bangers") ? "vui" : s.includes("Anton") ? "hep" : s.includes("Be Vietnam") ? "dam" : "thuong";
const moc = [{
  t: 0,
  x: 0,
  y: 0.35,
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
const goc = {
  phong: "dam",
  co: 0.06,
  mau: "#ffffff",
  mauNhan: "#ffffff",
  chuHoa: false,
  gianChu: 0,
  nghieng: 0,
  vien: 0,
  mauVien: "#000000",
  nen: "#000000",
  moNen: 0,
  boGoc: 0.25,
  bong: true,
  tach: "cum",
  tre: 0,
  vaoGiay: 0.35,
  raGiay: 0.12,
  nhan: "khong",
  moc
};
export const MAU_CHU_AUTOEDIT = chu_autoedit.map((n?: any) => {
  const td = n.tieuDe,
    pd = n.phuDe;
  const tieuDe: any = {
    ...goc,
    phong: phong(n.phong),
    co: 0.074,
    mau: td.chu.toLowerCase(),
    mauNhan: td.chu.toLowerCase(),
    ...nen(td.nen),
    boGoc: n.boGoc / 80,
    trinhBay: {
      kieu: td.kieu,
      mau: (td.kieu === "banner" ? n.vienThe : td.nhan).toLowerCase(),
      soTu: 4
    }
  };
  if (tieuDe.moNen >= 0.85 && tuongPhanChu(tieuDe.mau, tieuDe.nen) < 4.5) tieuDe.mau = tieuDe.mauNhan = tuongPhanChu("#111827", tieuDe.nen) > tuongPhanChu("#ffffff", tieuDe.nen) ? "#111827" : "#ffffff";
  const phuDe: any = {
    ...goc,
    phong: phong(pd.phong),
    co: pd.co / 1080,
    mau: pd.mau.toLowerCase(),
    mauNhan: pd.mauNhan.toLowerCase(),
    chuHoa: pd.hoa,
    vien: pd.vien / pd.co,
    mauVien: (("mauVien" in pd ? pd.mauVien : void 0) ?? "#000000").toLowerCase(),
    ...("nen" in pd && pd.nen ? nen(pd.nen) : {
      nen: "#000000",
      moNen: 0
    }),
    boGoc: Math.max(12, n.boGoc) / pd.co,
    trinhBay: {
      kieu: pd.kieu,
      mau: pd.mauNhan.toLowerCase(),
      soTu: pd.soTu
    }
  };
  if (phuDe.moNen > 0) phuDe.moNen = Math.max(0.96, phuDe.moNen);
  if (phuDe.moNen === 0 && Math.min(tuongPhanChu(phuDe.mau, phuDe.mauVien), tuongPhanChu(phuDe.mauNhan, phuDe.mauVien)) < 4.5) {
    phuDe.nen = "#09090b";
    phuDe.moNen = 0.96;
  }
  if (phuDe.moNen >= 0.85 && tuongPhanChu(phuDe.mauNhan, phuDe.nen) < 4.5) phuDe.mauNhan = phuDe.mau;
  return {
    id: "co-san-" + n.id,
    coSan: true,
    mau: docMauChu({
      phienBan: 1,
      ten: n.ten,
      moTa: `B\u1ED9 ch\u1EEF ${n.ten} t\u1EEB AutoEdit: ti\xEAu \u0111\u1EC1 ${{
        "banner": "banner",
        "trich-dan": "tr\xEDch d\u1EABn",
        "nhan": "nh\xE3n d\xE1n",
        "neon": "neon",
        "toi-gian": "t\u1ED1i gi\u1EA3n"
      }[td.kieu]}, ph\u1EE5 \u0111\u1EC1 ${pd.kieu === "karaoke" ? "n\u1EA3y t\u1EEBng t\u1EEB" : pd.kieu === "dong" ? "qu\xE9t m\xE0u" : "nh\u1EA5n t\u1EEBng c\u1EE5m"}.`,
      tieuDe,
      nhan: {
        ...goc,
        phong: tieuDe.phong,
        co: 0.022,
        mau: tieuDe.mau,
        mauNhan: tieuDe.mau,
        ...nen(td.nen),
        chuHoa: true
      },
      dongPhu: {
        ...goc,
        phong: tieuDe.phong,
        co: 0.028,
        mau: tieuDe.mau,
        mauNhan: tieuDe.mau,
        ...nen(td.nen)
      },
      phuDe
    })
  };
});
