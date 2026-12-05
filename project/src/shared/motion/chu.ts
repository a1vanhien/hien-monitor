const CHU_MOTION_API = 1;
const CHU_THU_VIEN_API = 1;
const CAC_CACH_TAO_CHU = [{
  ma: "ai-sang-tao",
  ten: "AI s\xE1ng t\u1EA1o m\u1EABu m\u1EDBi"
}, {
  ma: "ai-phoi-mau",
  ten: "AI ch\u1ECDn ho\u1EB7c ph\u1ED1i m\u1EABu"
}, {
  ma: "mau-co-san",
  ten: "D\xF9ng m\u1EABu \u0111\xE3 l\u01B0u"
}];
function cachTaoChuChoHinh(cachHinh?: any, daChon?: any) {
  return daChon ?? (cachHinh === "ai-code" || cachHinh === "ai-ket-hop" ? "ai-sang-tao" : void 0);
}
const chu_doiTuong = (v?: any, khoa?: any) => {
  if (!v || typeof v !== "object" || Array.isArray(v) || Object.keys(v).some((k?: any) => !khoa.includes(k))) throw new Error("M\u1EABu ch\u1EEF c\xF3 tr\u01B0\u1EDDng thi\u1EBFu ho\u1EB7c ch\u01B0a h\u1ED7 tr\u1EE3; kh\xF4ng nh\u1EADn CSS/code/URL.");
  return v;
};
const chu_so = (v?: any, min?: any, max?: any) => {
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max) throw new Error(`Tham s\u1ED1 ch\u1EEF c\u1EA7n s\u1ED1 h\u1EEFu h\u1EA1n ${min}..${max}.`);
  return v;
};
const mau = (v?: any) => {
  if (typeof v !== "string" || !/^#[a-f\d]{6}$/i.test(v)) throw new Error("M\xE0u ch\u1EEF c\u1EA7n #RRGGBB.");
  return v.toLowerCase();
};
function chu_chon(v?: any, ds?: any) {
  if (!ds.includes(v)) throw new Error(`Ch\u1EEF ch\u1EC9 nh\u1EADn ${ds.join("/")}.`);
  return v;
}
function docKieu(v?: any) {
  const o = chu_doiTuong(v, ["phong", "co", "mau", "mauNhan", "chuHoa", "gianChu", "nghieng", "vien", "mauVien", "nen", "moNen", "boGoc", "bong", "tach", "tre", "vaoGiay", "raGiay", "nhan", "moc", "trinhBay"]);
  const tb = o.trinhBay === void 0 ? void 0 : chu_doiTuong(o.trinhBay, ["kieu", "mau", "soTu"]);
  const trinhBay = tb ? {
    kieu: chu_chon(tb.kieu, ["banner", "trich-dan", "nhan", "neon", "toi-gian", "cum", "dong", "karaoke"]),
    mau: mau(tb.mau),
    soTu: chu_so(tb.soTu, 1, 12)
  } : void 0;
  if (trinhBay && !Number.isInteger(trinhBay.soTu)) throw new Error("S\u1ED1 t\u1EEB trong m\u1ED9t c\u1EE5m ph\u1EA3i l\xE0 s\u1ED1 nguy\xEAn.");
  if (typeof o.chuHoa !== "boolean" || typeof o.bong !== "boolean" || !Array.isArray(o.moc) || o.moc.length < 2 || o.moc.length > 8) throw new Error("M\u1EABu ch\u1EEF c\u1EA7n tr\u1EA1ng th\xE1i v\xE0 2..8 m\u1ED1c chuy\u1EC3n \u0111\u1ED9ng.");
  const moc = o.moc.map((v2?: any) => {
    const k = chu_doiTuong(v2, ["t", "x", "y", "sx", "sy", "quay", "mo"]);
    return {
      t: chu_so(k.t, 0, 1),
      x: chu_so(k.x, -0.8, 0.8),
      y: chu_so(k.y, -0.8, 0.8),
      sx: chu_so(k.sx, 0.65, 1.35),
      sy: chu_so(k.sy, 0.65, 1.35),
      quay: chu_so(k.quay, -15, 15),
      mo: chu_so(k.mo, 0, 1)
    };
  });
  const cuoi = moc[moc.length - 1];
  if (moc[0].t !== 0 || cuoi.t !== 1 || moc.some((k?: any, i?: any) => i > 0 && k.t <= moc[i - 1].t) || cuoi.x !== 0 || cuoi.y !== 0 || cuoi.sx !== 1 || cuoi.sy !== 1 || cuoi.quay !== 0 || cuoi.mo !== 1) throw new Error("M\u1ED1c ch\u1EEF t\u0103ng t\u1EEB0 \u0111\u1EBFn1; m\u1ED1c cu\u1ED1i \u0111\u1EE9ng y\xEAn, sx/sy=1, mo=1 \u0111\u1EC3 \u0111\u1ECDc r\xF5.");
  return {
    phong: chu_chon(o.phong, ["dam", "hep", "vui", "thuong"]),
    co: chu_so(o.co, 0.02, 0.1),
    mau: mau(o.mau),
    mauNhan: mau(o.mauNhan),
    chuHoa: o.chuHoa,
    gianChu: chu_so(o.gianChu, -0.03, 0.15),
    nghieng: chu_so(o.nghieng, -12, 12),
    vien: chu_so(o.vien, 0, (trinhBay == null ? void 0 : trinhBay.kieu) ? 0.18 : 0.035),
    mauVien: mau(o.mauVien),
    nen: mau(o.nen),
    moNen: chu_so(o.moNen, 0, 1),
    boGoc: chu_so(o.boGoc, 0, 1),
    bong: o.bong,
    tach: chu_chon(o.tach, ["cum", "tu", "ky-tu"]),
    tre: chu_so(o.tre, 0, 0.065),
    vaoGiay: chu_so(o.vaoGiay, 0.12, 0.65),
    raGiay: chu_so(o.raGiay, 0, 0.2),
    nhan: chu_chon(o.nhan, ["khong", "cuoi", "dai", "luan-phien"]),
    moc,
    ...(trinhBay ? {
      trinhBay
    } : {})
  };
}
export function docMauChu(v?: any) {
  const o = chu_doiTuong(v, ["phienBan", "ten", "moTa", "tieuDe", "nhan", "dongPhu", "phuDe"]);
  if (o.phienBan !== CHU_MOTION_API || typeof o.ten !== "string" || !o.ten.trim() || o.ten.length > 80 || typeof o.moTa !== "string" || o.moTa.length > 500) throw new Error("M\u1EABu ch\u1EEF c\u1EA7n phi\xEAn b\u1EA3n1, t\xEAn v\xE0 m\xF4 t\u1EA3 ng\u1EAFn.");
  const r = {
    phienBan: 1,
    ten: o.ten.trim(),
    moTa: o.moTa,
    tieuDe: docKieu(o.tieuDe),
    nhan: docKieu(o.nhan),
    dongPhu: docKieu(o.dongPhu),
    phuDe: docKieu(o.phuDe)
  };
  if (r.nhan.co > r.tieuDe.co || r.dongPhu.co > r.tieuDe.co) throw new Error("Nh\xE3n v\xE0 d\xF2ng ph\u1EE5 kh\xF4ng l\u1EDBn h\u01A1n ti\xEAu \u0111\u1EC1.");
  for (const ten of ["tieuDe", "nhan", "dongPhu", "phuDe"]) {
    const k = r[ten];
    if (k.moNen < 0.85) continue;
    for (const truong of ["mau", "mauNhan"]) {
      const tiLe = tuongPhanChu(k[truong], k.nen);
      if (tiLe < 4.5) throw new Error(`${ten}.${truong}=${k[truong]} so v\u1EDBi ${ten}.nen=${k.nen}: t\u01B0\u01A1ng ph\u1EA3n ${tiLe.toFixed(2)}, c\u1EA7n \xEDt nh\u1EA5t4.5. \u0110\u1ED5i m\xE0u ch\u1EEF ho\u1EB7c n\u1EC1n c\u1EE7a \u0111\xFAng ph\u1EA7n n\xE0y \u0111\u1EC3 \u0111\u1ECDc r\xF5.`);
    }
  }
  const pd = r.phuDe;
  if (pd.moNen < 0.9 && !(pd.trinhBay && ["cum", "dong", "karaoke"].includes(pd.trinhBay.kieu) && pd.vien >= 0.045 && Math.min(tuongPhanChu(pd.mau, pd.mauVien), tuongPhanChu(pd.mauNhan, pd.mauVien)) >= 4.5)) throw new Error("Ph\u1EE5 \u0111\u1EC1 c\u1EA7n n\u1EC1n l\xF3t>=.9 ho\u1EB7c m\u1EABu th\u01B0 vi\u1EC7n c\xF3 vi\u1EC1n t\u01B0\u01A1ng ph\u1EA3n \u0111\u1EE7 d\xE0y \u0111\u1EC3 \u0111\u1ECDc tr\xEAn c\u1EA3nh chuy\u1EC3n \u0111\u1ED9ng.");
  return r;
}
export function tuongPhanChu(a?: any, b?: any) {
  const sang = (s?: any) => [1, 3, 5].map((i?: any) => parseInt(s.slice(i, i + 2), 16) / 255).reduce((n?: any, c?: any, i?: any) => n + [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), 0);
  const x = sang(a),
    y = sang(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
function kiemCachTaoChu(v?: any) {
  return chu_chon(v, CAC_CACH_TAO_CHU.map((c?: any) => c.ma));
}
function kiemMaMauChu(v?: any) {
  if (typeof v !== "string" || !/^(co-san-[a-z-]+|[a-f\d]{64})$/.test(v)) throw new Error("Ch\u1ECDn l\u1EA1i m\u1EABu ch\u1EEF trong kho.");
  return v;
}
export function chuyenDongChu(k?: any, giay?: any, doDai?: any, i?: any, tong?: any) {
  const vao = Math.min(k.vaoGiay, doDai * 0.28),
    ra = Math.min(k.raGiay, doDai * 0.12);
  const tre = Math.min(k.tre, vao * 0.45 / Math.max(1, tong - 1)) * i;
  const tienDo = Math.max(0, Math.min(1, (giay - tre) / Math.max(1e-3, vao - tre), ra > 0 ? (doDai - giay) / ra : 1));
  const b = k.moc.findIndex((m?: any) => m.t >= tienDo),
    j = Math.max(1, b < 0 ? k.moc.length - 1 : b),
    a = k.moc[j - 1],
    c = k.moc[j];
  const q = (tienDo - a.t) / (c.t - a.t),
    p = q * q * (3 - 2 * q);
  const noi = (ten?: any) => a[ten] + (c[ten] - a[ten]) * p;
  return {
    t: tienDo,
    x: noi("x"),
    y: noi("y"),
    sx: noi("sx"),
    sy: noi("sy"),
    quay: noi("quay"),
    mo: noi("mo")
  };
}
export const PHONG_CHU_MOTION = {
  dam: "BVP",
  hep: "AntonVN",
  vui: "BangersVN",
  thuong: "Segoe UI"
};
const HUONG_DAN_CHU = `Thi\u1EBFt k\u1EBF ch\u1EEF m\u1EDBi \u0111\u1ED3ng b\u1ED9 \xFD \u0111\u1ED3 h\xECnh/n\u1EC1n, kh\xF4ng ch\u1EC9 \u0111\u1ED5i t\xEAn/m\xE0u. Tr\u1EA3 M\u1ED8T JSON m\u1EABu t\xE1i d\xF9ng, kh\xF4ng ch\u1EE9a l\u1EDDi k\u1ECBch b\u1EA3n, CSS, URL ho\u1EB7c code:
{"phienBan":1,"ten":"T\xEAn m\u1EABu ri\xEAng","moTa":"\xDD \u0111\u1ED3 th\u1ECB gi\xE1c v\xE0 chuy\u1EC3n \u0111\u1ED9ng","tieuDe":KIEU,"nhan":KIEU,"dongPhu":KIEU,"phuDe":KIEU}.
M\u1ED7i KIEU c\u1EA7n \u0111\u1EE7: phong dam/hep (hai ph\xF4ng c\xF3 s\u1EB5n), co=.02.. .1 theo c\u1EA1nh ng\u1EAFn khung; mau,mauNhan,mauVien,nen=#RRGGBB; chuHoa/bong=boolean; gianChu=-.03.. .15em; nghieng=-12..12\u0111\u1ED9; vien=0.. .035em; moNen=0..1; boGoc=0..1; tach=cum/tu/ky-tu; tre=0.. .065gi\xE2y; vaoGiay=.12.. .65; raGiay=0.. .2; nhan=khong/cuoi/dai/luan-phien.
moc l\xE0 2..8 \u0111\u1ED1i t\u01B0\u1EE3ng {t,x,y,sx,sy,quay,mo}: t t\u0103ng nghi\xEAm ng\u1EB7t0..1; x/y=-.8.. .8em; sx/sy=.65..1.35; quay=-15..15\u0111\u1ED9; mo=0..1. M\u1ED1c cu\u1ED1i B\u1EAET BU\u1ED8C {t:1,x:0,y:0,sx:1,sy:1,quay:0,mo:1}. App n\u1ED9i suy, chia nh\u1ECBp theo m\u1ED1c gi\u1ECDng th\u1EADt, t\u1EF1 co chuy\u1EC3n \u0111\u1ED9ng \u0111\u1EC3 v\u1EABn \u0111\u1EE7 th\u1EDDi gian \u0111\u1ECDc. H\xE3y t\u1EF1 ngh\u0129 qu\u1EF9 \u0111\u1EA1o/m\u1ED1c, t\u01B0\u01A1ng ph\u1EA3n, n\xE9t/kh\u1ED1i/n\u1EC1n l\xF3t v\xE0 nh\u1ECBp ch\u1EEF; kh\xF4ng m\u1EB7c \u0111\u1ECBnh m\u1ECDi m\u1EABu \u0111\u1EC1u n\u1EA3y/ph\xF3ng to. Ch\u1EEF nhan/dongPhu nh\u1ECF h\u01A1n tieuDe. Ph\u1EE5 \u0111\u1EC1 c\u1EA7n moNen>=.9; ch\u1EEF/mauNhan so n\u1EC1n l\xF3t c\u1EA7n t\u01B0\u01A1ng ph\u1EA3n>=4.5. Kh\xF4ng t\u1EF1 th\xEAm/b\u1ECF l\u1EDDi. App gi\u1EEF v\xF9ng an to\xE0n, t\u1EF1 c\u0103n theo b\u1ED1 c\u1EE5c h\xECnh; m\u1EABu d\xF9ng \u0111\u01B0\u1EE3c cho ngang v\xE0 d\u1ECDc.`;
