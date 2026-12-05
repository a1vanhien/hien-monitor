const HO_R = 1.55;
const hoSau = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    hatGiong
  }: any) => {
    const ngauNhien = (khoa?: any) => (0, esm.random)(khoaNgauNhienA(hatGiong, khoa));
    const {
      geo,
      mat
    }: any = useVat(p.vat, bang);
    const nhip = p.nhanh ? 2 : 6;
    const g = f + 90;
    const soVat = Math.floor(g / nhip);
    const roi: any[] = [];
    for (let i = Math.max(0, soVat - 40); i <= soVat; i++) {
      const t = (g - i * nhip) / fps;
      if (t < 0) continue;
      const y = 7 - 4.9 * t * t;
      if (y < -9) continue;
      const x0 = (ngauNhien(`hx${i}`) - 0.5) * 2.2;
      const z0 = (ngauNhien(`hz${i}`) - 0.5) * 2.2;
      const vao = Math.min(1, t / 1.2);
      roi.push(/* @__PURE__ */React.createElement("mesh", {
        key: i,
        geometry: geo,
        material: mat,
        castShadow: true,
        position: [x0 * (1 - vao * 0.8), y, z0 * (1 - vao * 0.8)],
        rotation: [t * (2 + ngauNhien(`a${i}`) * 4), t * 3, t * (1 + ngauNhien(`b${i}`) * 3)]
      }));
    }
    const maDo = p.nhanh ? (0, esm.interpolate)(f, [0, 30], [0, 1], {
      extrapolateRight: "clamp"
    }) : 0;
    const tho = maDo * (0.5 + 0.5 * Math.sin(f * 0.35));
    const k = f / d;
    return /* @__PURE__ */React.createElement("group", null, /* @__PURE__ */React.createElement(MayQuay, {
      pos: [0, (0, esm.interpolate)(k, [0, 1], [7.5, 5.4]), (0, esm.interpolate)(k, [0, 1], [6.5, 3.8])],
      nhin: [0, -1.2, 0]
    }), /* @__PURE__ */React.createElement("mesh", {
      rotation: [-Math.PI / 2, 0, 0],
      receiveShadow: true
    }, /* @__PURE__ */React.createElement("ringGeometry", {
      args: [HO_R, 30, 96]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: "#0d0d0f",
      metalness: 0.55,
      roughness: 0.32,
      side: DoubleSide
    })), /* @__PURE__ */React.createElement("mesh", {
      position: [0, -2.5, 0]
    }, /* @__PURE__ */React.createElement("cylinderGeometry", {
      args: [HO_R, HO_R * 0.6, 5, 64, 1, true]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: "#050505",
      metalness: 0.2,
      roughness: 0.9,
      side: DoubleSide
    })), /* @__PURE__ */React.createElement("mesh", {
      rotation: [-Math.PI / 2, 0, 0],
      position: [0, 0.01, 0]
    }, /* @__PURE__ */React.createElement("torusGeometry", {
      args: [HO_R, 0.025, 12, 128]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: new Color().lerpColors(new Color(bang.nhan), new Color(bang.canhBao), tho)
    })), roi, /* @__PURE__ */React.createElement("ambientLight", {
      intensity: 0.12
    }), /* @__PURE__ */React.createElement("spotLight", {
      position: [0, 10, 2],
      angle: 0.4,
      penumbra: 0.8,
      intensity: 240,
      color: bang.den,
      castShadow: true
    }), /* @__PURE__ */React.createElement("pointLight", {
      position: [0, -3, 0],
      intensity: 25 + 120 * tho,
      color: bang.canhBao,
      distance: 10
    }));
  },
  Chu2D: ({
    p,
    f,
    fps,
    bang
  }: any) => {
    if (!p.nhan) return null;
    const s = (0, esm.spring)({
      frame: f - 8,
      fps,
      config: {
        damping: 12,
        stiffness: 140
      }
    });
    const mau = p.nhanh ? bang.canhBao : "#ffffff";
    const quang = p.nhanh ? "255,59,31" : bang.quang;
    return /* @__PURE__ */React.createElement("div", {
      style: {
        position: "absolute",
        top: BO_CUC.chuSanKhauTop + 10,
        width: W,
        textAlign: "center",
        opacity: s,
        transform: `scale(${0.8 + 0.2 * s})`
      }
    }, /* @__PURE__ */React.createElement("div", {
      style: {
        fontFamily: PHONG.dam,
        fontSize: 64,
        color: mau,
        padding: "0 80px",
        textWrap: "balance",
        textShadow: `0 0 36px rgba(${quang},0.6), 0 4px 0 #000`
      }
    }, p.nhan.toUpperCase()));
  }
};
