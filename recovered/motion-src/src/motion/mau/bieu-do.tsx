const RONG = 8.4;
const CAO = 3.4;
const DOAN = 240;
const VONG = 12;
const bieuDo = {
  San3D: ({
    p,
    f,
    d,
    bang
  }: any) => {
    const {
      gl
    }: any = useThree();
    gl.localClippingEnabled = true;
    const lo = Math.min(...p.diem);
    const hi = Math.max(...p.diem);
    const tang = p.diem[p.diem.length - 1] >= p.diem[0];
    const mau = tang ? bang.nhan : bang.canhBao;
    const dinh = p.diem.indexOf(hi);
    const {
      duong,
      ong,
      vung,
      diem,
      luoi
    }: any = (0, react.useMemo)(() => {
      const diem2 = p.diem.map((v?: any, i?: any) => new Vector3(-RONG / 2 + RONG * i / (p.diem.length - 1), hi === lo ? CAO / 2 : 0.25 + (v - lo) / (hi - lo) * CAO, 0));
      const duong2 = new CatmullRomCurve3(diem2, false, "centripetal");
      const ong2 = new TubeGeometry(duong2, DOAN, 0.055, VONG, false);
      const s = new Shape();
      const mau2 = duong2.getSpacedPoints(DOAN);
      s.moveTo(mau2[0].x, 0);
      mau2.forEach((q?: any) => s.lineTo(q.x, q.y));
      s.lineTo(mau2[mau2.length - 1].x, 0);
      s.closePath();
      const vung2 = new ShapeGeometry(s);
      const luoi2 = new GridHelper(16, 32, "#3a3a40", "#1c1c20");
      luoi2.material.transparent = true;
      luoi2.material.opacity = 0.6;
      return {
        duong: duong2,
        ong: ong2,
        vung: vung2,
        diem: diem2,
        luoi: luoi2
      };
    }, [p.diem, hi, lo]);
    const k = (0, esm.interpolate)(f, [8, Math.max(20, d * 0.8)], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: esm.Easing.inOut(esm.Easing.quad)
    });
    const lui = (0, esm.interpolate)(f, [d * 0.78, d * 0.95], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: esm.Easing.inOut(esm.Easing.cubic)
    });
    ong.setDrawRange(0, Math.floor(k * DOAN) * VONG * 6);
    const dau = duong.getPointAt(Math.max(1e-4, k));
    const cat = (0, react.useMemo)(() => new Plane(new Vector3(-1, 0, 0), 0), []);
    cat.constant = dau.x;
    const qua = (i?: any) => p.diem.length === 1 ? 1 : i / (p.diem.length - 1);
    return /* @__PURE__ */React.createElement("group", null, /* @__PURE__ */React.createElement(MayQuay, {
      pos: [(0, esm.interpolate)(lui, [0, 1], [dau.x * 0.8 + 0.6, 0.3]), (0, esm.interpolate)(lui, [0, 1], [2.4 + dau.y * 0.25, 3.2]), (0, esm.interpolate)(lui, [0, 1], [7.6, 12.5])],
      nhin: [(0, esm.interpolate)(lui, [0, 1], [dau.x * 0.75, 0]), (0, esm.interpolate)(lui, [0, 1], [1.5 + dau.y * 0.15, 1.7]), 0]
    }), /* @__PURE__ */React.createElement("primitive", {
      object: luoi,
      position: [0, 0, 0]
    }), /* @__PURE__ */React.createElement("mesh", {
      rotation: [-Math.PI / 2, 0, 0],
      position: [0, -0.01, 0],
      receiveShadow: true
    }, /* @__PURE__ */React.createElement("planeGeometry", {
      args: [80, 80]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: "#0b0b0d",
      metalness: 0.5,
      roughness: 0.4
    })), /* @__PURE__ */React.createElement("mesh", {
      geometry: ong
    }, /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: mau,
      toneMapped: false
    })), /* @__PURE__ */React.createElement("mesh", {
      geometry: vung,
      position: [0, 0, -0.01]
    }, /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: mau,
      transparent: true,
      opacity: 0.13,
      blending: AdditiveBlending,
      depthWrite: false,
      side: DoubleSide,
      clippingPlanes: [cat]
    })), diem.map((q?: any, i?: any) => k >= qua(i) - 1e-3 ? /* @__PURE__ */React.createElement("group", {
      key: i
    }, /* @__PURE__ */React.createElement("mesh", {
      position: [q.x, q.y / 2, 0]
    }, /* @__PURE__ */React.createElement("boxGeometry", {
      args: [0.012, q.y, 0.012]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: mau,
      transparent: true,
      opacity: 0.35
    })), /* @__PURE__ */React.createElement("mesh", {
      position: q
    }, /* @__PURE__ */React.createElement("sphereGeometry", {
      args: [0.085, 16, 16]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: "#ffffff"
    }))) : null), /* @__PURE__ */React.createElement("group", {
      position: dau
    }, /* @__PURE__ */React.createElement("mesh", null, /* @__PURE__ */React.createElement("sphereGeometry", {
      args: [0.16, 24, 24]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: "#ffffff",
      toneMapped: false
    })), /* @__PURE__ */React.createElement("mesh", null, /* @__PURE__ */React.createElement("sphereGeometry", {
      args: [0.5, 24, 24]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: mau,
      transparent: true,
      opacity: 0.28,
      blending: AdditiveBlending,
      depthWrite: false
    })), /* @__PURE__ */React.createElement("pointLight", {
      intensity: 18,
      distance: 6,
      color: new Color(mau)
    })), /* @__PURE__ */React.createElement(NhanChu3D, {
      chu: p.nhanDau,
      vt: [diem[0].x, diem[0].y + 0.65, 0.2],
      cao: 0.3,
      mau: "#ffffff",
      mo: (0, esm.interpolate)(f, [6, 20], [0, 1], {
        extrapolateRight: "clamp",
        extrapolateLeft: "clamp"
      })
    }), p.nhanDinh && dinh > 0 && dinh < p.diem.length - 1 && /* @__PURE__ */React.createElement(NhanChu3D, {
      chu: p.nhanDinh,
      vt: [diem[dinh].x, diem[dinh].y + 0.7, 0.2],
      cao: 0.32,
      mau,
      quang: tang ? bang.quang : "255,59,31",
      mo: (0, esm.interpolate)(k, [qua(dinh), qua(dinh) + 0.08], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      })
    }), /* @__PURE__ */React.createElement(NhanChu3D, {
      chu: p.nhanCuoi,
      vt: [diem[diem.length - 1].x, diem[diem.length - 1].y + 0.65, 0.2],
      cao: 0.34,
      mau,
      quang: tang ? bang.quang : "255,59,31",
      mo: (0, esm.interpolate)(k, [0.94, 1], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      })
    }), /* @__PURE__ */React.createElement(GianDen, {
      bang,
      nhan: 0.3,
      tam: [0, 1, 0],
      canhBao: tang ? 0 : 1
    }));
  }
};
