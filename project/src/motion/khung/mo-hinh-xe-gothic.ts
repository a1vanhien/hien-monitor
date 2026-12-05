import { BoxGeometry, CatmullRomCurve3, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, Shape, SphereGeometry, TorusGeometry, TubeGeometry, Vector3 } from "three";
export function taoXeGothic(mauSon: any = "#541a2c") {
  const goc = new Group(),
    than = new Group(),
    mai = new Group(),
    gam = new Group(),
    dsBanh: any[] = [],
    dsCua: any[] = [],
    dsSo: any[] = [],
    dsDen: any[] = [];
  goc.add(gam, than, mai);
  const son = new MeshStandardMaterial({
      color: mauSon,
      roughness: 0.34,
      metalness: 0.24
    }),
    sat = new MeshStandardMaterial({
      color: "#282b2b",
      roughness: 0.38,
      metalness: 0.83
    }),
    bac = new MeshStandardMaterial({
      color: "#bec2ba",
      roughness: 0.27,
      metalness: 0.87
    }),
    vang = new MeshStandardMaterial({
      color: "#aa8038",
      roughness: 0.24,
      metalness: 0.84
    }),
    go = new MeshStandardMaterial({
      color: "#241c1a",
      roughness: 0.62
    }),
    da = new MeshStandardMaterial({
      color: "#21141b",
      roughness: 0.87
    }),
    kinh = new MeshStandardMaterial({
      color: "#243636",
      roughness: 0.18,
      metalness: 0.55
    }),
    nga = new MeshStandardMaterial({
      color: "#d6c6a4",
      roughness: 0.5,
      metalness: 0.13
    });
  const luoi = (bo?: any, hinh?: any, vl?: any, p: any = [0, 0, 0]) => {
    const m = new Mesh(hinh, vl);
    (m.position.set as any)(...p);
    m.castShadow = true;
    m.receiveShadow = true;
    bo.add(m);
    return m;
  };
  const hop = (bo?: any, p?: any, s?: any, vl?: any) => luoi(bo, new BoxGeometry(...s), vl, p);
  const cau = (bo?: any, p?: any, s?: any, vl?: any) => {
    const m: any = luoi(bo, new SphereGeometry(1, 20, 12), vl, p);
    m.scale.set(...s);
    return m;
  };
  const noi = (bo?: any, a?: any, b?: any, r?: any, vl?: any) => {
    const v = new Vector3(...a),
      w = new Vector3(...b),
      d = w.clone().sub(v);
    const m: any = luoi(bo, new CylinderGeometry(r, r, d.length(), 8), vl);
    m.position.copy(v.add(w).multiplyScalar(0.5));
    m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), d.normalize());
    return m;
  };
  const net = (bo?: any, diem?: any, r?: any, vl?: any, khep: any = false) => luoi(bo, new TubeGeometry(new CatmullRomCurve3(diem.map((p?: any) => new Vector3(...p)), khep, "centripetal"), Math.max(16, diem.length * 6), r, 8, khep), vl);
  const vong = (bo?: any, p?: any, r?: any, day?: any, vl?: any) => luoi(bo, new TorusGeometry(r, day, 10, 64), vl, p);
  const nhon = (bo?: any, p?: any, r?: any, cao?: any, vl?: any) => luoi(bo, new ConeGeometry(r, cao, 8), vl, p);
  const trangTri = (bo?: any, x?: any, y?: any, z?: any, dau: any = 1) => {
    const g = new Group();
    g.position.set(x, y, z);
    g.scale.z = dau;
    bo.add(g);
    for (const [r, vl] of [[1, bac], [0.78, vang]]) {
      const p = Array.from({
        length: 65
      }, (_?: any, i?: any) => {
        const a = i * Math.PI * 2 / 64,
          b = (0.36 as any) * (r as any) * (1 + 0.22 * Math.cos(a * 4));
        return [Math.sin(a) * b, Math.cos(a) * b * 1.25, 0.03];
      });
      net(g, p, 0.035, vl, true);
    }
    cau(g, [0, 0.035, 0.1], [0.115, 0.14, 0.085], nga);
    hop(g, [0, -0.09, 0.1], [0.13, 0.1, 0.1], nga);
    for (const d of [-1, 1]) {
      cau(g, [d * 0.044, 0.055, 0.173], [0.032, 0.039, 0.012], sat);
      net(g, [[d * 0.1, 0, 0.12], [d * 0.2, 0.06, 0.1], [d * 0.27, 0.01, 0.05]], 0.016, nga);
    }
    nhon(g, [0, -5e-3, 0.18], 0.022, 0.05, sat).rotation.z = Math.PI;
    for (let j = -2; j <= 2; j++) hop(g, [j * 0.022, -0.105, 0.158], [6e-3, 0.055, 0.012], sat);
  };
  const cuaVom = (bo?: any, x?: any, y?: any, z?: any, dau?: any, rong: any = 0.72, cao: any = 1.55) => {
    const g = new Group();
    g.position.set(x, y, z);
    g.scale.z = dau;
    bo.add(g);
    const sh = new Shape();
    sh.moveTo(-rong / 2, 0);
    sh.lineTo(-rong / 2, cao * 0.65);
    sh.quadraticCurveTo(-rong / 2, cao * 0.84, 0, cao);
    sh.quadraticCurveTo(rong / 2, cao * 0.84, rong / 2, cao * 0.65);
    sh.lineTo(rong / 2, 0);
    sh.closePath();
    luoi(g, new ExtrudeGeometry(sh, {
      depth: 0.045,
      bevelEnabled: true,
      bevelSize: 0.012,
      bevelThickness: 0.012,
      bevelSegments: 2,
      steps: 1
    }), kinh);
    const vien = [[-rong / 2, 0, 0.065], [-rong / 2, cao * 0.62, 0.065], [-rong * 0.35, cao * 0.82, 0.065], [0, cao, 0.065], [rong * 0.35, cao * 0.82, 0.065], [rong / 2, cao * 0.62, 0.065], [rong / 2, 0, 0.065], [-rong / 2, 0, 0.065]];
    net(g, vien, 0.038, bac);
    noi(g, [0, 0, 0.09], [0, cao * 0.94, 0.09], 0.016, vang);
    for (const d of [-1, 1]) for (const k of [0.45, 0.68]) net(g, [[d * rong * 0.37, 0.05, 0.08], [0, cao * k, 0.08], [d * rong * 0.37, cao * 0.65, 0.08]], 0.014, bac);
    return g;
  };
  hop(gam, [0, 1.38, 0], [5.9, 0.22, 2.45], go);
  hop(gam, [0, 1.23, 0], [5.5, 0.12, 1.72], sat);
  for (const z of [-1, 1]) {
    hop(gam, [0, 1.55, z * 1.18], [5.95, 0.1, 0.1], bac);
    for (const x of [-2, 2]) for (let k = 0; k < 4; k++) net(gam, [[x - 0.72, 1.2 - k * 0.045, z], [x, 0.97 - k * 0.025, z], [x + 0.72, 1.2 - k * 0.045, z]], 0.025, sat);
  }
  for (const x of [-2.16, 2.14]) {
    const r = x < 0 ? 1.02 : 0.86,
      y = r + 0.03;
    noi(gam, [x, y, -1.65], [x, y, 1.65], 0.075, sat);
    for (const dau of [-1, 1]) {
      const banh = new Group();
      banh.name = "banh-" + dsBanh.length;
      banh.position.set(x, y, dau * 1.43);
      gam.add(banh);
      dsBanh.push(banh);
      for (const dz of [-0.075, 0.075]) {
        vong(banh, [0, 0, dz], r, 0.057, sat);
        vong(banh, [0, 0, dz + dau * 0.015], r - 0.09, 0.026, bac);
        vong(banh, [0, 0, dz], r - 0.14, 0.04, go);
      }
      const truc = luoi(banh, new CylinderGeometry(0.15, 0.15, 0.34, 32), bac);
      truc.rotation.x = Math.PI / 2;
      for (let i = 0; i < 24; i++) {
        const a = i * Math.PI / 12,
          dx = Math.cos(a),
          dy = Math.sin(a);
        noi(banh, [dx * 0.14, dy * 0.14, 0], [dx * (r - 0.1), dy * (r - 0.1), dau * 0.035], 0.025, i % 2 ? sat : go);
        cau(banh, [dx * 0.105, dy * 0.105, dau * 0.19], [0.015, 0.015, 0.018], vang);
      }
      vong(banh, [0, 0, dau * 0.18], 0.15, 0.022, vang);
      cau(banh, [0, 0, dau * 0.205], [0.1, 0.1, 0.055], sat);
    }
  }
  hop(than, [-0.35, 1.66, 0], [4.68, 0.18, 2.14], go);
  for (const x of [-2.66, 1.99]) hop(than, [x, 2.6, 0], [0.12, 2.06, 2.14], son);
  for (const z of [-1.06, 1.06]) for (const [x, rong] of [[-1.83, 1.54], [1.18, 1.56]]) hop(than, [x, 2.6, z], [rong, 2.06, 0.1], son);
  for (const x of [-1.6, 1.1]) {
    hop(than, [x, 1.99, 0], [0.6, 0.24, 1.88], da);
    hop(than, [x + (x < 0 ? -0.32 : 0.32), 2.25, 0], [0.12, 0.7, 1.9], da);
  }
  for (const z of [-1.09, 1.09]) {
    for (let i = 0; i < 47; i++) {
      const x = -2.65 + i * 0.1;
      if (x < -0.94 || x > 0.34) hop(than, [x, 2.6, z], [0.024, 1.96, 0.016], go);
    }
    for (const y of [1.65, 1.81, 3.48, 3.63]) hop(than, [-0.35, y, z], [4.84, 0.055, 0.07], bac);
    for (const x of [-2.7, -1.02, 0.32, 2.03]) {
      hop(than, [x, 2.65, z], [0.055, 2.11, 0.09], bac);
      for (let j = 0; j < 13; j++) cau(than, [x, 1.75 + j * 0.145, z * 1.055], [0.025, 0.025, 0.018], vang);
    }
    for (const x of [-1.84, 1.14]) trangTri(than, x, 2.67, z * 1.045, Math.sign(z));
    const dau = Math.sign(z),
      cua = new Group();
    cua.position.set(-0.91, 1.76, z * 1.06);
    than.add(cua);
    dsCua.push({
      g: cua,
      dau
    });
    hop(cua, [0.6, 0.84, 0], [1.19, 1.72, 0.1], son);
    for (const x of [0.04, 1.15]) hop(cua, [x, 0.86, dau * 0.075], [0.04, 1.68, 0.045], bac);
    for (const y of [0.04, 1.67]) hop(cua, [0.6, y, dau * 0.075], [1.14, 0.04, 0.045], bac);
    const so = cuaVom(cua, 0.6, 0.5, dau * 0.07, dau, 0.87, 1.18);
    dsSo.push({
      g: so,
      dau
    });
    hop(cua, [0.6, 0.27, dau * 0.08], [0.93, 0.31, 0.06], go);
    trangTri(cua, 0.6, 0.27, dau * 0.13, dau);
    cau(cua, [1.02, 0.68, dau * 0.19], [0.035, 0.035, 0.025], vang);
    noi(cua, [0.96, 0.68, dau * 0.19], [1.07, 0.68, dau * 0.19], 0.018, vang);
    hop(gam, [-0.3, 1.05, z * 1.33], [1.6, 0.1, 0.48], go);
    hop(gam, [-0.3, 0.72, z * 1.57], [1.35, 0.1, 0.4], sat);
    for (const x of [-1.04, 0.39]) net(than, [[x, 1.65, z * 1.2], [x, 2.05, z * 1.38], [x, 2.25, z * 1.32]], 0.034, bac);
  }
  const shMai = new Shape();
  shMai.moveTo(-1.35, 0);
  shMai.bezierCurveTo(-1.28, 0.5, -0.8, 0.72, 0, 0.74);
  shMai.bezierCurveTo(0.8, 0.72, 1.28, 0.5, 1.35, 0);
  shMai.lineTo(1.35, -0.1);
  shMai.bezierCurveTo(0.65, 0.56, -0.65, 0.56, -1.35, -0.1);
  shMai.closePath();
  const vom = luoi(mai, new ExtrudeGeometry(shMai, {
    depth: 5.4,
    steps: 1,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.028,
    bevelThickness: 0.028,
    curveSegments: 32
  }), sat, [-3.02, 3.65, 0]);
  vom.rotation.y = Math.PI / 2;
  for (let i = 0; i < 12; i++) {
    const x = -2.95 + i * 0.48;
    const p = Array.from({
      length: 33
    }, (_?: any, j?: any) => {
      const a = j * Math.PI / 32;
      return [x, 3.65 + Math.sin(a) * 0.75, Math.cos(a) * 1.37];
    });
    net(mai, p, 0.032, bac);
  }
  for (const z of [-1.34, 1.34]) {
    net(mai, [[-3, 3.65, z], [-1.5, 3.7, z], [-0.3, 3.77, z], [1.5, 3.7, z], [2.43, 3.65, z]], 0.067, bac);
    for (let i = 0; i < 34; i++) cau(mai, [-2.96 + i * 0.16, 3.6, z], [0.025, 0.04, 0.025], vang);
  }
  for (const x of [-2.85, -1.6, -0.35, 0.9, 2.25]) for (const z of [-1.2, 1.2]) {
    cau(mai, [x, 3.83, z], [0.1, 0.1, 0.1], bac);
    nhon(mai, [x, 4.12, z], 0.1, 0.44, bac);
    nhon(mai, [x, 4.36, z], 0.042, 0.16, vang);
  }
  for (const z of [-1.38, 1.38]) net(mai, [[-1, 3.7, z], [-0.76, 3.9, z], [-0.35, 4.1, z], [0.1, 3.9, z], [0.35, 3.7, z]], 0.045, bac);
  hop(than, [2.5, 1.83, 0], [1.03, 0.23, 1.94], go);
  hop(than, [2.53, 2, 0], [0.86, 0.15, 1.7], da);
  hop(than, [2.9, 2.29, 0], [0.13, 0.6, 1.79], da);
  for (const z of [-0.92, 0.92]) {
    net(than, [[2.12, 2.02, z], [2.12, 2.37, z], [2.8, 2.5, z], [2.9, 2.35, z]], 0.04, bac);
    for (let i = 0; i < 5; i++) noi(than, [2.15 + i * 0.16, 1.85, z], [2.15 + i * 0.16, 2.3, z], 0.022, vang);
  }
  hop(gam, [3.16, 1.44, 0], [0.6, 0.11, 2.1], go);
  for (const z of [-0.65, 0.65]) noi(gam, [2.2, 1.1, z], [4.5, 0.6, z * 0.7], 0.055, go);
  hop(than, [-2.95, 1.9, 0], [0.48, 0.55, 1.64], go);
  for (const z of [-0.62, 0.62]) hop(than, [-2.95, 1.9, z], [0.5, 0.57, 0.05], bac);
  for (const x of [-2.72, 2]) for (const z of [-1.24, 1.24]) {
    const g = new Group();
    g.position.set(x, 3.05, z);
    than.add(g);
    const vl = new MeshStandardMaterial({
      color: "#ffcc76",
      emissive: "#ff9a32",
      emissiveIntensity: 1.8,
      roughness: 0.2
    });
    dsDen.push(vl);
    luoi(g, new CylinderGeometry(0.12, 0.1, 0.35, 8), vl);
    nhon(g, [0, 0.27, 0], 0.19, 0.2, vang);
    nhon(g, [0, -0.24, 0], 0.14, 0.14, vang).rotation.z = Math.PI;
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + Math.PI / 4;
      noi(g, [Math.cos(a) * 0.12, -0.19, Math.sin(a) * 0.12], [Math.cos(a) * 0.12, 0.19, Math.sin(a) * 0.12], 0.014, sat);
    }
    net(than, [[x, 3.4, z], [x + 0.16, 3.6, z], [x + 0.24, 3.55, z * 0.86]], 0.028, bac);
  }
  const capNhat = (t?: any, cua?: any, cuaSo?: any, banh?: any, tach?: any, den?: any) => {
    const nhun = banh ? Math.sin(t * 9) * 0.024 : 0;
    than.position.y = nhun + tach * 0.25;
    mai.position.y = nhun + tach * 1.35;
    gam.position.y = -tach * 0.15;
    dsBanh.forEach((g?: any, i?: any) => {
      g.rotation.z = -banh * t * 1.8 / (i < 2 ? 1.02 : 0.86);
      g.position.z = (i % 2 ? 1 : -1) * (1.43 + tach * 0.65);
    });
    dsCua.forEach(({
      g,
      dau
    }: any) => g.rotation.y = -dau * cua * Math.PI * 0.61);
    dsSo.forEach(({
      g,
      dau
    }: any) => g.rotation.x = -dau * cuaSo * 0.45);
    dsDen.forEach((m?: any, i?: any) => {
      m.emissiveIntensity = den ? 2 + Math.sin(t * 13 + i) * 0.2 : 0;
      m.color.set(den ? "#ffca73" : "#564d39");
    });
  };
  const thongKe = () => {
    let luoi2 = 0,
      tamGiac = 0;
    goc.traverse((o?: any) => {
      var _a;
      if (o instanceof Mesh) {
        luoi2++;
        tamGiac += (((_a = o.geometry.index) == null ? void 0 : _a.count) ?? o.geometry.attributes.position.count) / 3;
      }
    });
    return {
      luoi: luoi2,
      tamGiac
    };
  };
  const huy = () => {
    const ds: Set<any> = /* @__PURE__ */new Set();
    goc.traverse((o?: any) => {
      if (o instanceof Mesh) {
        o.geometry.dispose();
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) ds.add(m);
      }
    });
    ds.forEach((m?: any) => m.dispose());
  };
  return {
    goc,
    capNhat,
    thongKe,
    huy
  };
}
