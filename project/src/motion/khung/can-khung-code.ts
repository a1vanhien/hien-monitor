import { taoHinh } from "./hinh-hoc-code";
import { vungChuTheCode } from "../../shared/motion/bo-cuc-code";
import { Box3, Euler, Matrix4, Quaternion, Vector3 } from "three";
export function mayTrenMatBeCode(may?: any) {
  const dai = Math.hypot(may.viTri[0] - may.nhin[0], may.viTri[2] - may.nhin[2]);
  const y = Math.max(may.viTri[1], may.nhin[1] + Math.max(0.5, dai * 0.45));
  return {
    ...may,
    viTri: [may.viTri[0], y, may.viTri[2]]
  };
}
export function baoCanhCode(data?: any, chiSo?: any, chiChuThe: any = false, uuTienTieuDiem: any = false) {
  const coTieuDiem = uuTienTieuDiem && data.canh[chiSo].khung.some((k?: any) => k.vat.some((v?: any) => v.tieuDiem && v.o > 0.08 && v.s.every((n?: any) => n > 0)));
  const hop = new Box3(),
    mau = /* @__PURE__ */new Map(),
    matrix = new Matrix4();
  for (const k of data.canh[chiSo].khung) for (const v of k.vat) {
    if (v.o <= 0.08 || v.s.some((n?: any) => n <= 0)) continue;
    if (chiChuThe && v.trangTri) continue;
    if (coTieuDiem && !v.tieuDiem) continue;
    let box = mau.get(v.m);
    if (!box) {
      const geo = taoHinh(data.mauVat[v.m]);
      geo.computeBoundingBox();
      box = geo.boundingBox.clone();
      geo.dispose();
      mau.set(v.m, box);
    }
    matrix.compose(new Vector3(...v.p), new Quaternion().setFromEuler(new Euler(...v.r)), new Vector3(...v.s));
    hop.union(box.clone().applyMatrix4(matrix));
  }
  if (hop.isEmpty()) {
    if (chiChuThe) return baoCanhCode(data, chiSo);
    throw new Error("Kh\xF4ng c\xF3 v\xF9ng h\xECnh C \u0111\u1EC3 c\u0103n khung.");
  }
  return hop;
}
export function baoDienBienCode(data?: any, chiSo?: any, frame?: any, uuTienTieuDiem: any = true) {
  const c = data.canh[chiSo],
    f = Math.max(0, Math.min(c.khung.length - 1, Math.round(frame)));
  const gan = {
    ...data,
    canh: [{
      ...c,
      khung: c.khung.slice(Math.max(0, f - 12), Math.min(c.khung.length, f + 13))
    }]
  };
  try {
    return baoCanhCode(gan, 0, true, uuTienTieuDiem);
  } catch (e) {
    if (e instanceof Error && e.message === "Kh\xF4ng c\xF3 v\xF9ng h\xECnh C \u0111\u1EC3 c\u0103n khung.") return baoCanhCode(data, chiSo, true, uuTienTieuDiem);
    throw e;
  }
}
export function canMayChuTheCode(hop?: any, may?: any, rong?: any, cao?: any, boCuc?: any, vungMau?: any) {
  const vung = vungMau ?? vungChuTheCode(rong, cao, boCuc);
  const x0 = vung.trai * 2 - 1,
    x1 = vung.phai * 2 - 1;
  const y0 = 1 - vung.duoi * 2,
    y1 = 1 - vung.tren * 2;
  const cx = (x0 + x1) / 2,
    cy = (y0 + y1) / 2;
  const tam = hop.getCenter(new Vector3()),
    sau = new Vector3(...may.viTri).sub(new Vector3(...may.nhin)).normalize();
  const ngang = new Vector3(0, 1, 0).cross(sau).normalize();
  if (ngang.lengthSq() < 1e-3) ngang.set(1, 0, 0);
  const len = sau.clone().cross(ngang).normalize();
  const tanV = Math.tan(54 * Math.PI / 360),
    tanH = tanV * rong / cao;
  let dai = 0.5;
  for (const x of [hop.min.x, hop.max.x]) for (const y of [hop.min.y, hop.max.y]) for (const z of [hop.min.z, hop.max.z]) {
    const q = new Vector3(x, y, z).sub(tam),
      gan = q.dot(sau),
      a = q.dot(ngang),
      b = q.dot(len);
    dai = Math.max(dai, gan + 0.2, (a + x1 * tanH * gan) / ((x1 - cx) * tanH), (-a - x0 * tanH * gan) / ((cx - x0) * tanH), (b + y1 * tanV * gan) / ((y1 - cy) * tanV), (-b - y0 * tanV * gan) / ((cy - y0) * tanV));
  }
  dai *= 1.025;
  const nhin = tam.clone().addScaledVector(ngang, -cx * dai * tanH).addScaledVector(len, -cy * dai * tanV);
  return {
    viTri: nhin.clone().addScaledVector(sau, dai).toArray(),
    nhin: nhin.toArray(),
    fov: 54
  };
}
export function canMayCode(hop?: any, may?: any, rong?: any, cao?: any) {
  const tam = hop.getCenter(new Vector3()),
    sau = new Vector3(...may.viTri).sub(new Vector3(...may.nhin)).normalize();
  const ngang = new Vector3(0, 1, 0).cross(sau).normalize();
  if (ngang.lengthSq() < 1e-3) ngang.set(1, 0, 0);
  const len = sau.clone().cross(ngang).normalize();
  const tanV = Math.tan(54 * Math.PI / 360),
    tanH = tanV * rong / cao;
  const anToanX = 0.84,
    anToanY = rong > cao ? 0.53 : 0.48;
  let dai = 4;
  for (const x of [hop.min.x, hop.max.x]) for (const y of [hop.min.y, hop.max.y]) for (const z of [hop.min.z, hop.max.z]) {
    const p = new Vector3(x, y, z).sub(tam),
      gan = p.dot(sau);
    dai = Math.max(dai, gan + Math.abs(p.dot(ngang)) / (tanH * anToanX), gan + Math.abs(p.dot(len)) / (tanV * anToanY));
  }
  const viTri = tam.clone().addScaledVector(sau, dai * 1.025);
  return {
    viTri: viTri.toArray(),
    nhin: tam.toArray(),
    fov: 54
  };
}
