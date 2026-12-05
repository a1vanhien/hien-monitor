import { chiaCumDuPhong } from "./phan-canh";
const nhip_bien_tap_kep = (v?: any) => Math.min(1, Math.max(0, v));
export function nhipBienTap(moc?: any, frame?: any, fps?: any) {
  const t = frame / fps;
  const i = Math.max(0, moc.cau.reduce((n?: any, c2?: any, j2?: any) => t >= c2.batDau ? j2 : n, 0)),
    c = moc.cau[i];
  const p = c ? nhip_bien_tap_kep((t - c.batDau) / Math.max(1e-3, c.ketThuc - c.batDau)) : 0;
  const cum = chiaCumDuPhong((c == null ? void 0 : c.loi) ?? ""),
    tong = cum.reduce((n?: any, s?: any) => n + s.length, 0);
  let den = 0,
    tu = 0,
    j = Math.max(0, cum.length - 1);
  for (let n = 0; n < cum.length; n++) {
    den += cum[n].length / Math.max(1, tong);
    if (p < den) {
      j = n;
      break;
    }
    tu = den;
  }
  return {
    i,
    c,
    p,
    cum,
    j,
    loi: cum[j] ?? "",
    vao: nhip_bien_tap_kep((p - tu) * Math.max(1, cum.length) * 5)
  };
}
