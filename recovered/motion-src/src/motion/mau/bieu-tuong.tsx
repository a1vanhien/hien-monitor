const KimLoai = ({
  bang,
  tho = 0.22
}: any) => /* @__PURE__ */React.createElement("meshStandardMaterial", {
  color: bang.kimLoai,
  metalness: 1,
  roughness: tho,
  emissive: bang.toi,
  emissiveIntensity: 0.3
});
const Toi = () => /* @__PURE__ */React.createElement("meshStandardMaterial", {
  color: "#121215",
  metalness: 0.6,
  roughness: 0.3
});
const Quang = ({
  r,
  mau,
  mo
}: any) => /* @__PURE__ */React.createElement("mesh", null, /* @__PURE__ */React.createElement("sphereGeometry", {
  args: [r, 24, 24]
}), /* @__PURE__ */React.createElement("meshBasicMaterial", {
  color: mau,
  transparent: true,
  opacity: mo,
  blending: AdditiveBlending,
  depthWrite: false
}));
function DongHo({
  f,
  bang
}: any) {
  return /* @__PURE__ */React.createElement("group", {
    rotation: [Math.PI / 2, 0, 0]
  }, /* @__PURE__ */React.createElement("mesh", null, /* @__PURE__ */React.createElement("cylinderGeometry", {
    args: [1.05, 1.05, 0.22, 96]
  }), /* @__PURE__ */React.createElement(KimLoai, {
    bang
  })), /* @__PURE__ */React.createElement("mesh", {
    position: [0, 0.115, 0]
  }, /* @__PURE__ */React.createElement("cylinderGeometry", {
    args: [0.93, 0.93, 0.02, 96]
  }), /* @__PURE__ */React.createElement(Toi, null)), Array.from({
    length: 12
  }, (_?: any, i?: any) => {
    const a = i / 12 * Math.PI * 2;
    return /* @__PURE__ */React.createElement("mesh", {
      key: i,
      position: [Math.sin(a) * 0.8, 0.13, Math.cos(a) * 0.8],
      rotation: [0, a, 0]
    }, /* @__PURE__ */React.createElement("boxGeometry", {
      args: [0.04, 0.02, i % 3 ? 0.08 : 0.16]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: bang.nhan,
      toneMapped: false
    }));
  }), [{
    dai: 0.7,
    day: 0.035,
    toc: 0.16
  }, {
    dai: 0.45,
    day: 0.06,
    toc: 0.012
  }].map((k?: any, i?: any) => /* @__PURE__ */React.createElement("group", {
    key: i,
    position: [0, 0.15 + i * 0.02, 0],
    rotation: [0, -f * k.toc, 0]
  }, /* @__PURE__ */React.createElement("mesh", {
    position: [0, 0, k.dai / 2]
  }, /* @__PURE__ */React.createElement("boxGeometry", {
    args: [k.day, 0.02, k.dai]
  }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
    color: i ? "#ffffff" : bang.nhan,
    toneMapped: false
  })))), /* @__PURE__ */React.createElement("mesh", {
    position: [0, 0.17, 0]
  }, /* @__PURE__ */React.createElement("cylinderGeometry", {
    args: [0.06, 0.06, 0.04, 24]
  }), /* @__PURE__ */React.createElement(KimLoai, {
    bang
  })));
}
function BongDen({
  f,
  bang,
  d
}: any) {
  const bat = (0, esm.interpolate)(f, [d * 0.15, d * 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const nhap = bat * (0.9 + 0.1 * Math.sin(f * 0.6));
  return /* @__PURE__ */React.createElement("group", {
    position: [0, 0.2, 0]
  }, /* @__PURE__ */React.createElement("mesh", {
    position: [0, 0.45, 0]
  }, /* @__PURE__ */React.createElement("sphereGeometry", {
    args: [0.85, 48, 48]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: "#ffffff",
    metalness: 0,
    roughness: 0.05,
    transparent: true,
    opacity: 0.18 + 0.12 * nhap,
    emissive: bang.nhan,
    emissiveIntensity: 0.35 * nhap
  })), /* @__PURE__ */React.createElement("mesh", {
    position: [0, 0.4, 0]
  }, /* @__PURE__ */React.createElement("torusKnotGeometry", {
    args: [0.16, 0.025, 96, 8, 2, 5]
  }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
    color: new Color("#3a2a10").lerp(new Color("#ffffff"), nhap),
    toneMapped: false
  })), /* @__PURE__ */React.createElement("group", {
    position: [0, 0.45, 0]
  }, /* @__PURE__ */React.createElement(Quang, {
    r: 1.3,
    mau: bang.nhan,
    mo: 0.18 * nhap
  }), /* @__PURE__ */React.createElement(Quang, {
    r: 2,
    mau: bang.nhan,
    mo: 0.08 * nhap
  })), Array.from({
    length: 4
  }, (_?: any, i?: any) => /* @__PURE__ */React.createElement("mesh", {
    key: i,
    position: [0, -0.45 - i * 0.11, 0]
  }, /* @__PURE__ */React.createElement("torusGeometry", {
    args: [0.32 - i * 0.02, 0.04, 12, 48]
  }), /* @__PURE__ */React.createElement(KimLoai, {
    bang,
    tho: 0.35
  }))), /* @__PURE__ */React.createElement("pointLight", {
    position: [0, 0.45, 0],
    intensity: 40 * nhap,
    distance: 6,
    color: bang.den
  }));
}
function OKhoa({
  f,
  d,
  fps,
  bang
}: any) {
  const mo = (0, esm.spring)({
    frame: f - Math.round(d * 0.55),
    fps,
    config: {
      damping: 10,
      stiffness: 120
    }
  });
  return /* @__PURE__ */React.createElement("group", {
    position: [0, -0.2, 0]
  }, /* @__PURE__ */React.createElement("mesh", null, /* @__PURE__ */React.createElement("boxGeometry", {
    args: [1.5, 1.15, 0.55]
  }), /* @__PURE__ */React.createElement(KimLoai, {
    bang
  })), /* @__PURE__ */React.createElement("mesh", {
    position: [0, 0.575 + 0.32 + mo * 0.35, 0]
  }, /* @__PURE__ */React.createElement("torusGeometry", {
    args: [0.47, 0.11, 24, 64, Math.PI]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: "#cfcfd6",
    metalness: 1,
    roughness: 0.15
  })), [-0.47, 0.47].map((x?: any) => /* @__PURE__ */React.createElement("mesh", {
    key: x,
    position: [x, 0.575 + 0.16 + mo * (x < 0 ? 0.35 : 0.175), 0]
  }, /* @__PURE__ */React.createElement("cylinderGeometry", {
    args: [0.11, 0.11, x < 0 ? 0.32 : 0.32 + mo * 0.35, 24]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: "#cfcfd6",
    metalness: 1,
    roughness: 0.15
  }))), /* @__PURE__ */React.createElement("mesh", {
    position: [0, 0.05, 0.28],
    rotation: [Math.PI / 2, 0, 0]
  }, /* @__PURE__ */React.createElement("cylinderGeometry", {
    args: [0.12, 0.12, 0.02, 32]
  }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
    color: "#000"
  })), /* @__PURE__ */React.createElement("mesh", {
    position: [0, -0.13, 0.28]
  }, /* @__PURE__ */React.createElement("boxGeometry", {
    args: [0.08, 0.28, 0.02]
  }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
    color: "#000"
  })));
}
function MucTieu({
  f,
  d,
  bang
}: any) {
  const ban = (0, esm.interpolate)(f, [d * 0.2, d * 0.32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const trung = f >= d * 0.32;
  const rung = trung ? Math.sin((f - d * 0.32) * 1.2) * Math.max(0, 1 - (f - d * 0.32) / 20) * 0.08 : 0;
  return /* @__PURE__ */React.createElement("group", {
    rotation: [rung, 0, 0]
  }, [1.1, 0.85, 0.6, 0.35, 0.12].map((r?: any, i?: any) => /* @__PURE__ */React.createElement("mesh", {
    key: i,
    position: [0, 0, i * 0.012],
    rotation: [Math.PI / 2, 0, 0]
  }, /* @__PURE__ */React.createElement("cylinderGeometry", {
    args: [r, r, 0.08, 64]
  }), i % 2 ? /* @__PURE__ */React.createElement(Toi, null) : /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: "#1a1a1e",
    metalness: 0.5,
    roughness: 0.3,
    emissive: bang.nhan,
    emissiveIntensity: 0.6 + (trung && i === 4 ? 1.2 : 0)
  }))), /* @__PURE__ */React.createElement("group", {
    position: [0, 0, (0, esm.interpolate)(ban, [0, 1], [7, 0.6])]
  }, /* @__PURE__ */React.createElement("mesh", {
    rotation: [Math.PI / 2, 0, 0]
  }, /* @__PURE__ */React.createElement("cylinderGeometry", {
    args: [0.025, 0.025, 1.4, 12]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: "#d8d8de",
    metalness: 1,
    roughness: 0.2
  })), /* @__PURE__ */React.createElement("mesh", {
    position: [0, 0, -0.75],
    rotation: [-Math.PI / 2, 0, 0]
  }, /* @__PURE__ */React.createElement("coneGeometry", {
    args: [0.07, 0.2, 16]
  }), /* @__PURE__ */React.createElement(KimLoai, {
    bang
  }))));
}
function KimCuong({
  bang
}: any) {
  return /* @__PURE__ */React.createElement("group", {
    position: [0, 0.1, 0]
  }, /* @__PURE__ */React.createElement("mesh", {
    position: [0, 0.18, 0]
  }, /* @__PURE__ */React.createElement("cylinderGeometry", {
    args: [0.62, 1, 0.36, 10]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: new Color("#ffffff").lerp(new Color(bang.nhan), 0.25),
    metalness: 1,
    roughness: 0.04,
    flatShading: true
  })), /* @__PURE__ */React.createElement("mesh", {
    position: [0, -0.6, 0],
    rotation: [Math.PI, 0, 0]
  }, /* @__PURE__ */React.createElement("coneGeometry", {
    args: [1, 1.2, 10]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: new Color("#ffffff").lerp(new Color(bang.nhan), 0.25),
    metalness: 1,
    roughness: 0.04,
    flatShading: true
  })), /* @__PURE__ */React.createElement(Quang, {
    r: 1.5,
    mau: bang.nhan,
    mo: 0.1
  }));
}
function TraiTim({
  f,
  bang
}: any) {
  const geo = (0, react.useMemo)(() => {
    const s = new Shape();
    s.moveTo(0, -0.5);
    s.bezierCurveTo(0.1, -0.35, 0.9, 0.05, 0.62, 0.48);
    s.bezierCurveTo(0.42, 0.78, 0.08, 0.7, 0, 0.42);
    s.bezierCurveTo(-0.08, 0.7, -0.42, 0.78, -0.62, 0.48);
    s.bezierCurveTo(-0.9, 0.05, -0.1, -0.35, 0, -0.5);
    const g = new ExtrudeGeometry(s, {
      depth: 0.35,
      bevelEnabled: true,
      bevelThickness: 0.15,
      bevelSize: 0.12,
      bevelSegments: 8,
      curveSegments: 32
    });
    g.center();
    return g;
  }, []);
  const dap = 1 + 0.07 * Math.max(0, Math.sin(f * 0.25)) ** 8;
  return /* @__PURE__ */React.createElement("group", {
    scale: 1.35 * dap
  }, /* @__PURE__ */React.createElement("mesh", {
    geometry: geo
  }, /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: bang.canhBao,
    metalness: 0.7,
    roughness: 0.2,
    emissive: bang.canhBao,
    emissiveIntensity: 0.25
  })));
}
function DiaCau({
  f,
  bang
}: any) {
  return /* @__PURE__ */React.createElement("group", null, /* @__PURE__ */React.createElement("mesh", null, /* @__PURE__ */React.createElement("sphereGeometry", {
    args: [0.95, 48, 48]
  }), /* @__PURE__ */React.createElement(Toi, null)), /* @__PURE__ */React.createElement("mesh", {
    rotation: [0, f * 0.01, 0]
  }, /* @__PURE__ */React.createElement("icosahedronGeometry", {
    args: [1, 3]
  }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
    color: bang.nhan,
    wireframe: true,
    transparent: true,
    opacity: 0.55,
    toneMapped: false
  })), /* @__PURE__ */React.createElement("group", {
    rotation: [0.45, 0, 0.25]
  }, /* @__PURE__ */React.createElement("mesh", {
    rotation: [Math.PI / 2, 0, 0]
  }, /* @__PURE__ */React.createElement("torusGeometry", {
    args: [1.45, 0.012, 8, 160]
  }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
    color: "#ffffff",
    transparent: true,
    opacity: 0.6
  })), /* @__PURE__ */React.createElement("mesh", {
    position: [Math.cos(f * 0.05) * 1.45, 0, Math.sin(f * 0.05) * 1.45]
  }, /* @__PURE__ */React.createElement("sphereGeometry", {
    args: [0.07, 16, 16]
  }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
    color: "#ffffff",
    toneMapped: false
  }))), /* @__PURE__ */React.createElement(Quang, {
    r: 1.35,
    mau: bang.nhan,
    mo: 0.08
  }));
}
function DongXu({
  f,
  bang
}: any) {
  return /* @__PURE__ */React.createElement("group", {
    rotation: [Math.PI / 2, 0, f * 0.03]
  }, /* @__PURE__ */React.createElement("mesh", null, /* @__PURE__ */React.createElement("cylinderGeometry", {
    args: [1.05, 1.05, 0.17, 96]
  }), /* @__PURE__ */React.createElement(KimLoai, {
    bang
  })), [0.09, -0.09].map((y?: any) => /* @__PURE__ */React.createElement("group", {
    key: y
  }, /* @__PURE__ */React.createElement("mesh", {
    position: [0, y, 0],
    rotation: [Math.PI / 2, 0, 0]
  }, /* @__PURE__ */React.createElement("torusGeometry", {
    args: [0.9, 0.03, 12, 96]
  }), /* @__PURE__ */React.createElement(KimLoai, {
    bang,
    tho: 0.12
  })), /* @__PURE__ */React.createElement("mesh", {
    position: [0, y, 0]
  }, /* @__PURE__ */React.createElement("cylinderGeometry", {
    args: [0.35, 0.35, 0.03, 6]
  }), /* @__PURE__ */React.createElement(KimLoai, {
    bang,
    tho: 0.12
  })))));
}
function DienThoai({
  f,
  d,
  fps,
  bang
}: any) {
  const the = [0, 1, 2, 3].map((i?: any) => (0, esm.spring)({
    frame: f - d * 0.15 - i * 10,
    fps,
    config: {
      damping: 13,
      stiffness: 170
    }
  }));
  return /* @__PURE__ */React.createElement("group", {
    rotation: [0, 0, 0]
  }, /* @__PURE__ */React.createElement("mesh", null, /* @__PURE__ */React.createElement("boxGeometry", {
    args: [1.15, 2.25, 0.1]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: "#0e0e11",
    metalness: 0.9,
    roughness: 0.2
  })), /* @__PURE__ */React.createElement("mesh", {
    position: [0, 0, 0.052]
  }, /* @__PURE__ */React.createElement("planeGeometry", {
    args: [1.03, 2.1]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: "#08080a",
    emissive: bang.nhan,
    emissiveIntensity: 0.08
  })), the.map((s?: any, i?: any) => /* @__PURE__ */React.createElement("mesh", {
    key: i,
    position: [0, 0.72 - i * 0.42, 0.06 + s * 0.04],
    scale: [s, s, 1]
  }, /* @__PURE__ */React.createElement("boxGeometry", {
    args: [0.88, 0.32, 0.02]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: "#1c1c22",
    emissive: bang.nhan,
    emissiveIntensity: 0.25 + 0.5 * s * (i === 0 ? 1 : 0.6)
  }))), Array.from({
    length: 10
  }, (_?: any, i?: any) => {
    const t = (f + i * 9) % 70 / 70;
    if (f < d * 0.2) return null;
    return /* @__PURE__ */React.createElement("mesh", {
      key: i,
      position: [((0, esm.random)(`dt${i}`) - 0.5) * 1.6 + ((0, esm.random)(`dv${i}`) > 0.5 ? 0.9 : -0.9), -0.6 + t * 2.6, 0.3]
    }, /* @__PURE__ */React.createElement("sphereGeometry", {
      args: [0.06 + (0, esm.random)(`dr${i}`) * 0.05, 12, 12]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: i % 3 ? bang.nhan : "#ff4d6d",
      transparent: true,
      opacity: Math.sin(t * Math.PI),
      toneMapped: false
    }));
  }));
}
function Nao({
  f,
  bang
}: any) {
  const geo = (0, react.useMemo)(() => {
    const g = new IcosahedronGeometry(1, 5);
    const p = g.attributes.position;
    const v = new Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const nep = 0.07 * Math.sin(v.x * 9 + Math.sin(v.y * 7)) * Math.sin(v.y * 8 + v.z * 6) + 0.04 * Math.sin(v.z * 15 + v.x * 4);
      const ranh = 1 - 0.12 * Math.exp(-((v.x * 9) ** 2));
      v.multiplyScalar((1 + nep) * ranh);
      p.setXYZ(i, v.x * 1.18, v.y * 0.9, v.z * 1);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return /* @__PURE__ */React.createElement("group", {
    position: [0, 0.1, 0]
  }, /* @__PURE__ */React.createElement("mesh", {
    geometry: geo
  }, /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: "#2a2030",
    metalness: 0.4,
    roughness: 0.35,
    emissive: bang.nhan,
    emissiveIntensity: 0.18 + 0.12 * Math.sin(f * 0.2)
  })), /* @__PURE__ */React.createElement("mesh", {
    geometry: geo,
    scale: 1.01
  }, /* @__PURE__ */React.createElement("meshBasicMaterial", {
    color: bang.nhan,
    wireframe: true,
    transparent: true,
    opacity: 0.12,
    toneMapped: false
  })), Array.from({
    length: 6
  }, (_?: any, i?: any) => {
    const a = f * 0.06 + i;
    return /* @__PURE__ */React.createElement("mesh", {
      key: i,
      position: [Math.cos(a * (1 + i * 0.1)) * 1.05, Math.sin(a * 1.3 + i) * 0.7, Math.sin(a) * 0.95]
    }, /* @__PURE__ */React.createElement("sphereGeometry", {
      args: [0.04, 10, 10]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: "#ffffff",
      toneMapped: false
    }));
  }), /* @__PURE__ */React.createElement(Quang, {
    r: 1.6,
    mau: bang.nhan,
    mo: 0.07
  }));
}
const bieu_tuong_VAT = {
  "dong-ho": DongHo,
  "bong-den": BongDen,
  "o-khoa": OKhoa,
  "muc-tieu": MucTieu,
  "kim-cuong": KimCuong,
  "trai-tim": TraiTim,
  "dia-cau": DiaCau,
  "dong-xu": DongXu,
  "dien-thoai": DienThoai,
  nao: Nao
};
const PHANG = ["dong-ho", "muc-tieu", "dien-thoai", "o-khoa"];
const bieuTuong = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    chieu
  }: any) => {
    const Vat = bieu_tuong_VAT[p.hinh];
    const len = (0, esm.spring)({
      frame: f,
      fps,
      config: {
        damping: 14,
        stiffness: 90
      }
    });
    const xoay = PHANG.includes(p.hinh) ? Math.sin(f * 0.03) * 0.35 : f * 0.015;
    return /* @__PURE__ */React.createElement("group", null, /* @__PURE__ */React.createElement(MayQuay, {
      pos: quayQuanh(f / d, {
        r: 5.6,
        cao: [2.3, 2],
        goc: [-0.2, 0.15],
        chieu
      }),
      nhin: [0, 1.55, 0]
    }), /* @__PURE__ */React.createElement(San, null), /* @__PURE__ */React.createElement("mesh", {
      position: [0, 0.17, 0],
      castShadow: true,
      receiveShadow: true
    }, /* @__PURE__ */React.createElement("cylinderGeometry", {
      args: [1.25, 1.4, 0.34, 96]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: "#141417",
      metalness: 0.85,
      roughness: 0.22
    })), /* @__PURE__ */React.createElement("mesh", {
      position: [0, 0.345, 0],
      rotation: [-Math.PI / 2, 0, 0]
    }, /* @__PURE__ */React.createElement("torusGeometry", {
      args: [1.25, 0.02, 8, 128]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: bang.nhan,
      toneMapped: false
    })), /* @__PURE__ */React.createElement("group", {
      position: [0, 1.65 + Math.sin(f * 0.05) * 0.06 - (1 - len) * 0.6, 0],
      rotation: [0, xoay, 0],
      scale: 0.6 + 0.4 * len
    }, /* @__PURE__ */React.createElement(Vat, {
      f,
      d,
      fps,
      bang
    })), /* @__PURE__ */React.createElement(GianDen, {
      bang,
      nhan: 0.6,
      tam: [0, 1.6, 0]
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
        damping: 14,
        stiffness: 110
      }
    });
    return /* @__PURE__ */React.createElement("div", {
      style: {
        position: "absolute",
        top: BO_CUC.chuSanKhauTop + 10,
        width: W,
        textAlign: "center",
        opacity: s,
        transform: `translateY(${(1 - s) * -24}px)`
      }
    }, /* @__PURE__ */React.createElement("div", {
      style: {
        fontFamily: PHONG.dam,
        fontSize: 70,
        color: "white",
        letterSpacing: 2,
        textShadow: `0 0 36px rgba(${bang.quang},0.6), 0 4px 0 #000`
      }
    }, p.nhan.toUpperCase()));
  }
};
