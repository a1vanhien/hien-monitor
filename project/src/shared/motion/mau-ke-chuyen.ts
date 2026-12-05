import { laKieuBienTap } from "./mau-bien-tap";
import { laKieuHoatHinh } from "./hoat-hinh";
export const laMauKeChuyen = (k?: any) => laKieuBienTap(k) || laKieuHoatHinh(k) || ["ho-so", "ban-ve", "giao-dien", "giay-cat", "phac-thao", "cuon-tranh", "chieu-bong", "cat-dan", "net-sang", "kinh-lup", "truyen-tranh", "mua-roi", "bang-chuyen", "vong-xoay", "sach-lat"].includes(k);
export function vungHinhMau(k?: any, rong?: any, cao?: any) {
  const ngang = rong > cao;
  if (laKieuBienTap(k)) return {
    trai: 0.06,
    phai: 0.94,
    tren: 0.27,
    duoi: 0.77
  };
  if (laKieuHoatHinh(k)) return {
    trai: 0.055,
    phai: 0.945,
    tren: 0.25,
    duoi: 0.8
  };
  if (k === "chieu-bong") return {
    trai: 0.07,
    phai: 0.93,
    tren: 0.27,
    duoi: 0.79
  };
  if (k === "cat-dan") return {
    trai: 0.08,
    phai: 0.92,
    tren: 0.28,
    duoi: 0.78
  };
  if (k === "net-sang") return {
    trai: 0.07,
    phai: 0.93,
    tren: 0.28,
    duoi: 0.77
  };
  if (k === "kinh-lup") return {
    trai: 0.07,
    phai: 0.93,
    tren: 0.27,
    duoi: 0.79
  };
  if (k === "truyen-tranh") return {
    trai: 0.06,
    phai: 0.94,
    tren: 0.27,
    duoi: 0.79
  };
  if (k === "bang-chuyen") return {
    trai: 0.08,
    phai: 0.92,
    tren: 0.29,
    duoi: 0.76
  };
  if (k === "vong-xoay") return {
    trai: 0.07,
    phai: 0.93,
    tren: 0.28,
    duoi: 0.78
  };
  if (k === "sach-lat") return {
    trai: 0.09,
    phai: 0.91,
    tren: 0.29,
    duoi: 0.77
  };
  if (k === "mua-roi") return {
    trai: 0.06,
    phai: 0.94,
    tren: 0.265,
    duoi: 0.8
  };
  if (k === "giay-cat") return {
    trai: 0.075,
    phai: 0.925,
    tren: 0.26,
    duoi: 0.79
  };
  if (k === "phac-thao") return {
    trai: 0.085,
    phai: 0.915,
    tren: 0.27,
    duoi: 0.77
  };
  if (k === "cuon-tranh") return {
    trai: 0.06,
    phai: 0.94,
    tren: 0.27,
    duoi: 0.755
  };
  if (k === "ho-so") return ngang ? {
    trai: 0.35,
    phai: 0.93,
    tren: 0.285,
    duoi: 0.735
  } : {
    trai: 0.09,
    phai: 0.91,
    tren: 0.355,
    duoi: 0.7
  };
  if (k === "giao-dien") return ngang ? {
    trai: 0.455,
    phai: 0.925,
    tren: 0.32,
    duoi: 0.76
  } : {
    trai: 0.09,
    phai: 0.91,
    tren: 0.32,
    duoi: 0.605
  };
  return {
    trai: 0.09,
    phai: 0.91,
    tren: 0.27,
    duoi: 0.77
  };
}
