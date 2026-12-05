import { Euler, Matrix4, Vector3 } from "three";
export function vongGiay(rx?: any, ry?: any, n: any = 48) {
  return Array.from({
    length: n
  }, (_?: any, i?: any) => [rx * Math.cos(i * Math.PI * 2 / n), ry * Math.sin(i * Math.PI * 2 / n), 0]);
}
export function bienGiay(m?: any) {
  const p = m.thamSo;
  if (m.hinh === "extrude") return m.diem.map((q?: any) => [q[0], q[1], 0]);
  if (m.hinh === "sphere") return vongGiay(p[0], p[0]);
  if (m.hinh === "torus") return vongGiay(p[0] + p[1], p[0] + p[1]);
  if (m.hinh === "tube") return m.diem.map((q?: any) => [q[0], q[1], q[2]]);
  if (m.hinh === "cylinder" || m.hinh === "cone") {
    const tren = m.hinh === "cone" ? 0 : p[0],
      duoi = m.hinh === "cone" ? p[0] : p[1],
      cao = m.hinh === "cone" ? p[1] : p[2];
    return [vongGiay(tren, tren).map(([x, z]: any) => [x, cao / 2, z]), vongGiay(duoi, duoi).map(([x, z]: any) => [x, -cao / 2, z])].flat();
  }
  return [-1, 1].flatMap((x?: any) => [-1, 1].flatMap((y?: any) => [-1, 1].map((z?: any) => [x * p[0] / 2, y * p[1] / 2, z * p[2] / 2])));
}
function baoLoi(ds?: any) {
  const diem = [...ds].sort((a?: any, b?: any) => a[0] - b[0] || a[1] - b[1]).filter((p?: any, i?: any, a?: any) => !i || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1]);
  const tich = (a?: any, b?: any, c?: any) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const nua = (a?: any) => {
    const h: any[] = [];
    for (const p of a) {
      while (h.length > 1 && tich(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop();
      h.push(p);
    }
    return h.slice(0, -1);
  };
  return diem.length < 3 ? diem : [...nua(diem), ...nua([...diem].reverse())];
}
export function chieuGiay(d?: any, v?: any, m?: any, layBao: any = true) {
  const mat = new Matrix4().makeRotationFromEuler(new Euler(...v.r));
  mat.scale(new Vector3(...v.s));
  (mat.setPosition as any)(...v.p);
  if (m.hinh === "sphere") {
    const e = mat.elements,
      a = e[0] ** 2 + e[4] ** 2 + e[8] ** 2,
      b = e[0] * e[1] + e[4] * e[5] + e[8] * e[9],
      c = e[1] ** 2 + e[5] ** 2 + e[9] ** 2;
    const delta = Math.hypot(a - c, 2 * b),
      goc = Math.atan2(2 * b, a - c) / 2;
    const rx = m.thamSo[0] * Math.sqrt(Math.max(0, (a + c + delta) / 2)),
      ry = m.thamSo[0] * Math.sqrt(Math.max(0, (a + c - delta) / 2));
    return vongGiay(rx, ry).map(([x, y]: any) => [v.p[0] + x * Math.cos(goc) - y * Math.sin(goc), v.p[1] + x * Math.sin(goc) + y * Math.cos(goc), v.p[2]]);
  }
  const p = d.map((p2?: any) => new Vector3(...p2).applyMatrix4(mat).toArray());
  return layBao && ["cylinder", "cone", "box", "roundedBox"].includes(m.hinh) ? baoLoi(p) : p;
}
export function doSauGiay(diem?: any) {
  return diem.reduce((tong?: any, p?: any) => tong + p[2], 0) / diem.length;
}
export function hopCacCanhGiay(data?: any, cacBien?: any) {
  return data.canh.map((c?: any) => {
    const h: any = {
      x0: Infinity,
      x1: -Infinity,
      y0: Infinity,
      y1: -Infinity
    };
    for (const k of c.khung) for (const v of k.vat) {
      if (v.trangTri || v.o <= 0.05 || v.s.some((s?: any) => s <= 1e-3)) continue;
      for (const p of chieuGiay(cacBien[v.m], v, data.mauVat[v.m], false)) {
        h.x0 = Math.min(h.x0, p[0]);
        h.x1 = Math.max(h.x1, p[0]);
        h.y0 = Math.min(h.y0, p[1]);
        h.y1 = Math.max(h.y1, p[1]);
      }
    }
    if (!Number.isFinite(h.x0)) throw new Error("Ch\u01B0a c\xF3 h\xECnh minh h\u1ECDa nh\xECn th\u1EA5y \u0111\u01B0\u1EE3c.");
    return h;
  });
}
export function khungCanhGiay(hop?: any, rong?: any, cao?: any) {
  return {
    tiLe: Math.min(rong * 0.9 / Math.max(0.01, hop.x1 - hop.x0), cao * 0.76 / Math.max(0.01, hop.y1 - hop.y0)),
    tamX: (hop.x0 + hop.x1) / 2,
    tamY: (hop.y0 + hop.y1) / 2
  };
}
