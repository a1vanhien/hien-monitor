import { laBoiCanh } from "./boi-canh";
export const memHoaTienDo = (v?: any) => {
  const t = Math.max(0, Math.min(1, v));
  return t * t * (3 - 2 * t);
};
export function viTriMayQuay(c?: any, f?: any, d?: any, chieu?: any) {
  const tien = memHoaTienDo(f / Math.max(1, d - 1)),
    goc = (-0.25 + tien * 0.5) * chieu;
  const pos = c.mayQuay === "co-dinh" ? [0, 4.5, 10] : c.mayQuay === "vong-cung" ? [Math.sin(goc) * 10, 4.7 - tien * 0.7, Math.cos(goc) * 10] : c.mayQuay === "tien-gan" ? [chieu * 0.8, 4.8 - tien * 0.6, 11 - tien * 2] : c.mayQuay === "lui-xa" ? [0, 4.1 + tien * 0.5, 9 + tien * 3] : c.mayQuay === "nang-len" ? [0, 3.1 + tien * 2.4, 10] : c.mayQuay === "ha-thap" ? [0, 5.5 - tien * 2.4, 10] : c.mayQuay === "cheo-tien" ? [(-1.5 + tien * 2) * chieu, 4.8 - tien, 11 - tien * 1.5] : [(-1.6 + tien * 3.2) * chieu, 4.5, 10];
  if (laBoiCanh(c.khongGian)) pos[1] -= 1.15;
  const so = c.soLuong ?? (c.boCuc === "trung-tam" ? 1 : 5);
  if (c.coCanh) {
    const heSo = c.coCanh === "toan" ? 1.22 : c.coCanh === "can" && so === 1 ? 0.88 : 1;
    pos[0] *= heSo;
    pos[2] *= heSo;
  }
  if (c.gocMay === "thap") pos[1] = 2.4;
  if (c.gocMay === "cao") pos[1] = 6.5;
  if (c.gocMay === "cheo-trai") pos[0] -= 2;
  if (c.gocMay === "cheo-phai") pos[0] += 2;
  return pos;
}
