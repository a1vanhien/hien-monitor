import { BoxGeometry, BufferGeometry, CatmullRomCurve3, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Float32BufferAttribute, LatheGeometry, Shape, SphereGeometry, SplineCurve, TorusGeometry, TubeGeometry, Vector2, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export function taoHinh(m?: any) {
  const a = m.thamSo;
  switch (m.hinh) {
    // Chỉ làm bao căn camera cho SVG đã kiểm; ba mẫu mới dùng CanhNguyenLieu để vẽ hình thật.
    case "nguyen-lieu":
      return new BoxGeometry(2 * a[0], 2 * a[0], 0.02);
    case "box":
      return new BoxGeometry(a[0], a[1], a[2]);
    case "roundedBox":
      return new RoundedBoxGeometry(a[0], a[1], a[2], 2, a[3]);
    case "lathe":
      {
        const diem = new SplineCurve(m.diem.map((p?: any) => new Vector2(p[0], p[1]))).getPoints(64).map((p?: any) => new Vector2(Math.max(1e-3, p.x), p.y));
        return new LatheGeometry(diem, Math.max(4, Math.ceil(48 * a[1] / (Math.PI * 2))), a[0], a[1]);
      }
    case "sphere":
      return new SphereGeometry(a[0], 24, 16);
    case "cylinder":
      return new CylinderGeometry(a[0], a[1], a[2], 32);
    case "cone":
      return new ConeGeometry(a[0], a[1], 32);
    case "torus":
      return new TorusGeometry(a[0], a[1], 10, 40);
    case "tube":
      return new TubeGeometry(new CatmullRomCurve3(m.diem.map((p?: any) => new Vector3(p[0], p[1], p[2]))), 32, a[0], 8, false);
    case "extrude":
      {
        const s = new Shape(),
          p = m.diem;
        s.moveTo(p[0][0], p[0][1]);
        p.slice(1).forEach((v?: any) => s.lineTo(v[0], v[1]));
        s.closePath();
        const g = new ExtrudeGeometry(s, {
          depth: a[0],
          bevelEnabled: false,
          steps: 1
        });
        g.translate(0, 0, -a[0] / 2);
        return g;
      }
    case "mesh":
      {
        const g = new BufferGeometry();
        g.setAttribute("position", new Float32BufferAttribute(m.diem.flat(), 3));
        g.computeVertexNormals();
        return g;
      }
  }
}
