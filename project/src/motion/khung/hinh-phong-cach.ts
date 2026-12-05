import { timMauThuCong } from "../../shared/motion/mau-thu-cong";
import { taoHinh } from "./hinh-hoc-code";
import { BoxGeometry, BufferGeometry, CatmullRomCurve3, ConeGeometry, CylinderGeometry, Float32BufferAttribute, IcosahedronGeometry, LatheGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3 } from "three";
export function hinhTheoPhongCach(m?: any, kieu?: any) {
  var _a;
  const a = m.thamSo;
  if (kieu === "da-giac" || ((_a = timMauThuCong(kieu)) == null ? void 0 : _a.hieuUng) === "kinh-ghep") {
    switch (m.hinh) {
      case "sphere":
        return new IcosahedronGeometry(a[0], 1);
      case "roundedBox":
        return new BoxGeometry(a[0], a[1], a[2]);
      case "cone":
        return new ConeGeometry(a[0], a[1], 6);
      case "cylinder":
        return new CylinderGeometry(a[0], a[1], a[2], 8);
      case "torus":
        return new TorusGeometry(a[0], a[1], 5, 12);
      case "tube":
        return new TubeGeometry(new CatmullRomCurve3(m.diem.map((p?: any) => new Vector3(...p))), 12, a[0], 5, false);
      case "lathe":
        return new LatheGeometry(m.diem.map((p?: any) => new Vector2(p[0], p[1])), Math.max(3, Math.ceil(8 * a[1] / (Math.PI * 2))), a[0], a[1]);
    }
  }
  const g = taoHinh(m);
  return kieu === "khoi-vuong" && m.hinh !== "box" ? xepKhoi(g) : g;
}
function xepKhoi(g?: any) {
  g.computeBoundingBox();
  const hop = g.boundingBox,
    rong = hop.getSize(new Vector3()),
    buoc = Math.max(rong.x, rong.y, rong.z) / 6;
  const p = g.getAttribute("position"),
    ix = g.index,
    o: Set<any> = /* @__PURE__ */new Set();
  const so = [rong.x, rong.y, rong.z].map((n?: any) => Math.max(1, Math.ceil(n / buoc)));
  const them = (v?: any) => {
    const n = v.clone().sub(hop.min).toArray().map((a?: any, i?: any) => Math.max(0, Math.min(so[i] - 1, Math.floor(a / buoc))));
    o.add(n.join(","));
  };
  const lay = (i?: any) => new Vector3().fromBufferAttribute(p, ix ? ix.getX(i) : i);
  for (let i = 0; i < ((ix == null ? void 0 : ix.count) ?? p.count); i += 3) {
    const a = lay(i),
      b = lay(i + 1),
      c = lay(i + 2);
    const n = Math.max(1, Math.ceil(Math.max(a.distanceTo(b), a.distanceTo(c), b.distanceTo(c)) / buoc * 2));
    for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) them(a.clone().multiplyScalar(1 - (u + v) / n).addScaledVector(b, u / n).addScaledVector(c, v / n));
  }
  const don = new BoxGeometry(1, 1, 1),
    dp = don.getAttribute("position"),
    dn = don.getAttribute("normal"),
    du = don.getAttribute("uv"),
    di = don.index;
  const viTri: any[] = [],
    phapTuyen: any[] = [],
    uv: any[] = [];
  const huong = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  for (const khoa of o) {
    const n = khoa.split(",").map(Number),
      d = n.map((v?: any, i?: any) => Math.min(buoc, [rong.x, rong.y, rong.z][i] - v * buoc)),
      tam = n.map((v?: any, i?: any) => hop.min.getComponent(i) + v * buoc + d[i] / 2);
    for (let mat = 0; mat < 6; mat++) {
      if (o.has(n.map((v?: any, i?: any) => v + huong[mat][i]).join(","))) continue;
      for (let j = 0; j < 6; j++) {
        const k = di.getX(mat * 6 + j);
        viTri.push(dp.getX(k) * d[0] + tam[0], dp.getY(k) * d[1] + tam[1], dp.getZ(k) * d[2] + tam[2]);
        phapTuyen.push(dn.getX(k), dn.getY(k), dn.getZ(k));
        uv.push(du.getX(k), du.getY(k));
      }
    }
  }
  const ra = new BufferGeometry();
  ra.setAttribute("position", new Float32BufferAttribute(viTri, 3));
  ra.setAttribute("normal", new Float32BufferAttribute(phapTuyen, 3));
  ra.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  ra.userData.soKhoi = o.size;
  don.dispose();
  g.dispose();
  return ra;
}
