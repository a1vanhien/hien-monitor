export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const BO_CUC = {
  tieuDeTop: 170,
  sanKhauTop: 470,
  sanKhauCao: 1e3,
  chuSanKhauTop: 530,
  // chữ 2D của mẫu (số nhảy, nhãn lớn) nằm ở phần trên sân khấu
  phuDeTop: 1500,
  creTop: 1790
};
export const PHONG = {
  dam: "BVP",
  so: "AntonVN"
};
export const NEN = "#050506";
const BANG_NHAN = {
  vang: {
    nhan: "#FFD21F",
    kimLoai: "#e0a91c",
    toi: "#3a2400",
    quang: "255,210,31",
    den: "#fff1d6"
  },
  do: {
    nhan: "#ff4d2e",
    kimLoai: "#d8452b",
    toi: "#3a0a00",
    quang: "255,77,46",
    den: "#ffe4dc"
  },
  xanh: {
    nhan: "#38c8ff",
    kimLoai: "#6fb7d8",
    toi: "#00243a",
    quang: "56,200,255",
    den: "#e2f4ff"
  },
  luc: {
    nhan: "#3cf59a",
    kimLoai: "#58c98f",
    toi: "#003a1e",
    quang: "60,245,154",
    den: "#e0ffef"
  },
  tim: {
    nhan: "#b78cff",
    kimLoai: "#9d7ad8",
    toi: "#1e0a3a",
    quang: "183,140,255",
    den: "#f0e6ff"
  }
};
export const DS_MAU_NHAN = Object.keys(BANG_NHAN);
const CANH_BAO = (m?: any) => m === "do" ? "#ffab2e" : "#ff3b1f";
export const LANH = "#6fa8ff";
export const bangCho = (m?: any) => ({
  ten: m,
  ...BANG_NHAN[m],
  canhBao: CANH_BAO(m)
});
export const MAY_QUAY = {
  fov: 38,
  near: 0.1,
  far: 90
};
export const SUONG = [9, 32];
export const VAT_LIEU_TU_DUNG = {
  go: "#765038",
  goSang: "#b48b58",
  dan: "#ab895e",
  soi: "#d3bb96",
  vai: "#b7a383",
  nep: "#786346",
  trangVai: "#eee8da",
  xanhVai: "#24547a",
  dong: "#a68a52",
  thep: "#252e35",
  san: "#121b22",
  nen: "#0a121a"
};
