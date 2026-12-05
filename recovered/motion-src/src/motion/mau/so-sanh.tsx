const so_sanh_X = 1.55;
const CAO_MAX = 2.5;
const soSanh = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    chieu
  }: any) => {
    const lon = Math.max(p.trai.giaTri, p.phai.giaTri, 1e-9);
    const thang = p.phai.giaTri >= p.trai.giaTri ? 1 : 0;
    const bang2 = p.trai.giaTri === p.phai.giaTri;
    const lo = (0, esm.spring)({
      frame: f - 6,
      fps,
      config: {
        damping: 20,
        stiffness: 50
      },
      durationInFrames: Math.round(d * 0.45)
    });
    const phan = (0, esm.interpolate)(f, [d * 0.5, d * 0.7], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    });
    const ben = [p.trai, p.phai].map((b?: any, i?: any) => {
      const cao = Math.max(0.15, b.giaTri / lon * CAO_MAX) * lo;
      const laThang = bang2 || i === thang;
      const mau = new Color().lerpColors(new Color(bang.nhan), laThang ? new Color(bang.nhan) : new Color("#3a3a40"), phan);
      return {
        b,
        x: i === 0 ? -so_sanh_X : so_sanh_X,
        cao,
        laThang,
        mau
      };
    });
    return /* @__PURE__ */React.createElement("group", null, /* @__PURE__ */React.createElement(MayQuay, {
      pos: quayQuanh(f / d, {
        r: 10.2,
        cao: [3, 2.6],
        goc: [-0.14, 0.14],
        chieu
      }),
      nhin: [0, 1.55, 0]
    }), /* @__PURE__ */React.createElement(San, null), ben.map(({
      b,
      x,
      cao,
      laThang,
      mau
    }: any, i?: any) => /* @__PURE__ */React.createElement("group", {
      key: i,
      position: [x, 0, 0]
    }, /* @__PURE__ */React.createElement("mesh", {
      position: [0, 0.15, 0],
      castShadow: true,
      receiveShadow: true
    }, /* @__PURE__ */React.createElement("cylinderGeometry", {
      args: [0.95, 1.05, 0.3, 64]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: "#17171b",
      metalness: 0.8,
      roughness: 0.25
    })), /* @__PURE__ */React.createElement("mesh", {
      position: [0, 0.3, 0],
      rotation: [-Math.PI / 2, 0, 0]
    }, /* @__PURE__ */React.createElement("torusGeometry", {
      args: [0.95, 0.018, 8, 96]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: mau,
      toneMapped: false
    })), /* @__PURE__ */React.createElement("mesh", {
      position: [0, 0.3 + cao / 2, 0],
      castShadow: true
    }, /* @__PURE__ */React.createElement("boxGeometry", {
      args: [0.95, cao, 0.95]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: "#121216",
      metalness: 0.5,
      roughness: 0.2,
      emissive: mau,
      emissiveIntensity: laThang ? 0.55 + 0.5 * phan : 0.55 * (1 - phan) + 0.08
    })), /* @__PURE__ */React.createElement(NhanChu3D, {
      chu: b.chu,
      vt: [0, 0.3 + cao + 0.42, 0],
      cao: 0.36,
      mau: laThang ? "#ffffff" : "#9a9a9a",
      quang: laThang ? bang.quang : null,
      mo: (0, esm.interpolate)(lo, [0.85, 1], [0, 1], {
        extrapolateLeft: "clamp"
      })
    }), /* @__PURE__ */React.createElement(NhanChu3D, {
      chu: b.nhan,
      vt: [0, 0.2, 1.45],
      cao: 0.25,
      mau: laThang ? "#ffffff" : "#8a8a8a",
      mo: (0, esm.interpolate)(f, [6 + i * 6, 20 + i * 6], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      })
    }))), /* @__PURE__ */React.createElement(NhanChu3D, {
      chu: "VS",
      vt: [0, 1.3, 0.4],
      cao: 0.5,
      mau: "#d0d0d0",
      mo: (0, esm.interpolate)(f, [12, 26], [0, 0.85], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      }) * (1 - phan * 0.6)
    }), /* @__PURE__ */React.createElement(GianDen, {
      bang,
      nhan: 0.4 + 0.4 * phan,
      tam: [0, 1.2, 0]
    }));
  }
};
