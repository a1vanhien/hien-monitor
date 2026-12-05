function Khoi({
  p,
  kt,
  mau,
  quay = 0,
  sang = false
}: any) {
  return /* @__PURE__ */react.createElement("mesh", {
    position: p,
    rotation: [0, quay, 0],
    castShadow: !sang,
    receiveShadow: true
  }, /* @__PURE__ */react.createElement("boxGeometry", {
    args: kt
  }), /* @__PURE__ */react.createElement("meshStandardMaterial", {
    color: mau,
    roughness: 0.85,
    emissive: sang ? mau : "#000000",
    emissiveIntensity: sang ? 0.7 : 0
  }));
}
function DenBoiCanh({
  c
}: any) {
  const a = ANH_SANG[c.anhSang ?? "ban-ngay"];
  const scene = useThree((s?: any) => s.scene),
    dem = c.anhSang === "ban-dem";
  scene.environmentIntensity = dem ? 0.12 : 0.32;
  return /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("hemisphereLight", {
    args: [a.chanTroi, a.dat, a.bu * (dem ? 0.25 : 0.45)]
  }), /* @__PURE__ */react.createElement("directionalLight", {
    position: [...a.huong],
    color: a.nang,
    intensity: a.cuongDo * (dem ? 0.4 : 0.55),
    castShadow: true,
    "shadow-mapSize-width": 1024,
    "shadow-mapSize-height": 1024,
    "shadow-camera-left": -12,
    "shadow-camera-right": 12,
    "shadow-camera-top": 12,
    "shadow-camera-bottom": -12,
    "shadow-camera-far": 50,
    "shadow-bias": -1e-3,
    "shadow-normalBias": 0.035
  }), /* @__PURE__ */react.createElement("directionalLight", {
    position: [0, 4, 8],
    color: c.bangMauNen === "lanh" ? "#d3e6ff" : "#fff5e8",
    intensity: dem ? 0.12 : 0.28
  }), laTrongPhong(c.khongGian) && /* @__PURE__ */react.createElement("pointLight", {
    position: [3.4, 3.8, -2],
    color: "#ffdb9a",
    intensity: c.anhSang === "ban-dem" || c.anhSang === "trong-nha" ? 35 : 8,
    distance: 18
  }));
}
function Troi({
  c,
  f,
  fps
}: any) {
  const a = ANH_SANG[c.anhSang ?? "ban-ngay"],
    dem = c.anhSang === "ban-dem",
    vuTru = c.khongGian === "vu-tru";
  const troi = (0, react.useMemo)(() => {
    const tren = new Color(vuTru ? "#070d26" : a.troi),
      duoi = new Color(vuTru ? "#19224b" : a.chanTroi);
    const sac = c.bangMauNen === "am" ? "#eab9a0" : c.bangMauNen === "lanh" ? "#a2c8e8" : c.bangMauNen === "pastel" ? "#dccde4" : c.bangMauNen === "tram" ? "#6e8192" : null;
    if (sac) {
      tren.lerp(new Color(sac), 0.28);
      duoi.lerp(new Color(sac), 0.2);
    }
    return {
      tren: {
        value: tren
      },
      duoi: {
        value: duoi
      }
    };
  }, [a, c.bangMauNen, vuTru]);
  const seed = c.bienTheNen ?? 0,
    t = f / fps;
  return /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("mesh", null, /* @__PURE__ */react.createElement("sphereGeometry", {
    args: [65, 24, 16]
  }), /* @__PURE__ */react.createElement("shaderMaterial", {
    side: BackSide,
    depthWrite: false,
    uniforms: troi,
    vertexShader: "varying float cao; void main(){cao=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader: "uniform vec3 tren;uniform vec3 duoi;varying float cao;void main(){gl_FragColor=vec4(mix(duoi,tren,smoothstep(-2.0,28.0,cao)),1.0);}"
  })), !vuTru && /* @__PURE__ */react.createElement("mesh", {
    position: [...a.matTroi]
  }, /* @__PURE__ */react.createElement("sphereGeometry", {
    args: [dem ? 0.75 : 1.05, 24, 16]
  }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: dem ? "#e1e8f5" : "#fff2ba",
    fog: false
  })), !vuTru && Array.from({
    length: c.thoiTiet === "may-nhieu" ? 14 : 7
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement("group", {
    key: i,
    position: [-16 + (i * 6.7 + seed % 9 + t * 0.13) % 34, 5 + i % 3 * 1.5, -15 - i % 4 * 3],
    scale: [1.6 + i % 3 * 0.4, 0.55, 1]
  }, [0, 1, 2].map((j?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: j,
    position: [j * 0.7, Math.sin(j * 2) * 0.35, 0]
  }, /* @__PURE__ */react.createElement("sphereGeometry", {
    args: [1, 10, 8]
  }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: dem ? "#425577" : c.thoiTiet === "may-nhieu" ? "#b9c6ce" : "#f1f3ed",
    fog: false
  }))))), (dem || vuTru) && Array.from({
    length: 72
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: i,
    position: [Math.sin(i * 13.7 + seed) * 28, 3 + i * 1.73 % 23, -23 - i % 7]
  }, /* @__PURE__ */react.createElement("sphereGeometry", {
    args: [0.035 + i % 3 * 0.012, 5, 4]
  }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: "#e4efff",
    fog: false
  }))));
}
function DatVaKienTruc({
  c,
  f,
  fps
}: any) {
  const ma = c.khongGian,
    bang = MAU_BOI_CANH[ma],
    v = (c.bienTheNen ?? 0) % 4,
    t = f / fps;
  const mauDat = {
    co: "#7da46a",
    cat: "#e2c58d",
    da: "#8c999c",
    gach: "#b99783",
    go: "#ad8a64"
  }[c.matDat ?? ""] ?? bang.san;
  const duong = ma === "thanh-pho" || ma === "khu-dan-cu",
    nuoc = ma === "bai-bien" || ma === "ben-cang",
    phong = laTrongPhong(ma);
  const coDat = ma !== "bau-troi" && ma !== "vu-tru";
  return /* @__PURE__ */react.createElement(react.Fragment, null, coDat && /* @__PURE__ */react.createElement("mesh", {
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.06, 0],
    receiveShadow: true
  }, /* @__PURE__ */react.createElement("planeGeometry", {
    args: [120, 120]
  }), /* @__PURE__ */react.createElement("meshStandardMaterial", {
    color: mauDat,
    roughness: 0.95
  })), duong && /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement(Khoi, {
    p: [DUONG_PHO.tamX, -0.025, DUONG_PHO.tamZ],
    kt: [DUONG_PHO.rong, 0.04, DUONG_PHO.dai],
    mau: "#56616c"
  }), Array.from({
    length: 13
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement(Khoi, {
    key: i,
    p: [0, 4e-3, 8 - i * 3],
    kt: [0.1, 0.012, 1.25],
    mau: "#dedac3"
  })), [-1, 1].map((ben?: any) => /* @__PURE__ */react.createElement("group", {
    key: ben
  }, /* @__PURE__ */react.createElement(Khoi, {
    p: [ben * 3.1, 0.03, -10],
    kt: [0.5, 0.16, 60],
    mau: "#c5c5bc"
  }), Array.from({
    length: 4
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement("group", {
    key: i,
    position: [ben * 3.2, 0, -3 - i * 4]
  }, /* @__PURE__ */react.createElement(Khoi, {
    p: [0, 1.5, 0],
    kt: [0.07, 3, 0.07],
    mau: "#52616b"
  }), /* @__PURE__ */react.createElement(Khoi, {
    p: [-ben * 0.25, 3, 0],
    kt: [0.6, 0.09, 0.14],
    mau: "#fff1bc",
    sang: true
  }), c.anhSang === "ban-dem" && /* @__PURE__ */react.createElement("pointLight", {
    position: [-ben * 0.25, 2.9, 0],
    color: "#ffcf89",
    intensity: 10,
    distance: 5
  })))))), (ma === "cong-vien" || ma === "rung-cay" || ma === "dong-que") && /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement(Khoi, {
    p: [0, -0.025, -8],
    kt: [ma === "cong-vien" ? 3.4 : 2.2, 0.04, 36],
    mau: ma === "dong-que" ? "#bca16d" : "#bdad89",
    quay: (v - 1.5) * 0.06
  }), ma === "dong-que" && Array.from({
    length: 10
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement(Khoi, {
    key: i,
    p: [(i % 2 ? -1 : 1) * (3 + Math.floor(i / 2) * 0.7), -0.015, -9],
    kt: [0.3, 0.05, 18],
    mau: i % 2 ? "#927648" : "#b5b76a"
  }))), (ma === "doi-nui" || ma === "sa-mac" || ma === "dong-tuyet") && Array.from({
    length: 7
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement("group", {
    key: i,
    position: [(i - 3) * 5.5 + v, -0.4, -19 - i % 2 * 7]
  }, /* @__PURE__ */react.createElement("mesh", {
    rotation: [0, i * 0.7, 0],
    scale: [1.4, 1, 1]
  }, /* @__PURE__ */react.createElement("coneGeometry", {
    args: [5.5, ma === "sa-mac" ? 2.5 + i % 3 : 7 + i % 3 * 2, ma === "sa-mac" ? 14 : 5]
  }), /* @__PURE__ */react.createElement("meshStandardMaterial", {
    color: ma === "sa-mac" ? "#d1a56a" : ma === "dong-tuyet" ? "#cbdde5" : i % 2 ? "#879ca6" : "#9cadb3",
    roughness: 1
  })))), nuoc && /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("mesh", {
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.015, -30]
  }, /* @__PURE__ */react.createElement("planeGeometry", {
    args: [120, 43]
  }), /* @__PURE__ */react.createElement("meshStandardMaterial", {
    color: c.anhSang === "ban-dem" ? "#284e6a" : "#48abb8",
    metalness: 0.3,
    roughness: 0.3
  })), Array.from({
    length: 12
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: i,
    rotation: [-Math.PI / 2, 0, 0],
    position: [Math.sin(i) * 2, 6e-3, -9.5 - (i * 1.6 - t * 0.35 + 30) % 20]
  }, /* @__PURE__ */react.createElement("planeGeometry", {
    args: [28, 0.06 + i % 3 * 0.04]
  }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: "#a4dbdf",
    transparent: true,
    opacity: 0.18 + Math.sin(t + i) ** 2 * 0.25,
    depthWrite: false
  }))), ma === "ben-cang" && /* @__PURE__ */react.createElement(Khoi, {
    p: [0, -0.01, -8],
    kt: [6.4, 0.12, 12],
    mau: "#a89071"
  })), phong && /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement(Khoi, {
    p: [0, 3, -9],
    kt: [18, 6, 0.2],
    mau: c.bangMauNen === "am" ? "#d9bfa7" : c.bangMauNen === "lanh" ? "#b2c9d2" : "#d7d8ce"
  }), /* @__PURE__ */react.createElement(Khoi, {
    p: [-8, 3, -3],
    kt: [0.2, 6, 12],
    mau: "#c8c7bd"
  }), /* @__PURE__ */react.createElement(Khoi, {
    p: [8, 3, -3],
    kt: [0.2, 6, 12],
    mau: "#c8c7bd"
  }), [-4.5, 4.5].map((x?: any) => /* @__PURE__ */react.createElement("group", {
    key: x
  }, /* @__PURE__ */react.createElement(Khoi, {
    p: [x, 3.5, -8.86],
    kt: [3.4, 2.6, 0.05],
    mau: ANH_SANG[c.anhSang ?? "trong-nha"].troi,
    sang: true
  }), /* @__PURE__ */react.createElement(Khoi, {
    p: [x, 3.5, -8.8],
    kt: [0.08, 2.6, 0.07],
    mau: "#f3ede0"
  }), /* @__PURE__ */react.createElement(Khoi, {
    p: [x, 3.5, -8.8],
    kt: [3.4, 0.08, 0.07],
    mau: "#f3ede0"
  }))), ma === "lop-hoc" && /* @__PURE__ */react.createElement(Khoi, {
    p: [0, 2.7, -8.7],
    kt: [4.5, 2.1, 0.12],
    mau: "#37685d"
  }), Array.from({
    length: 10
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement(Khoi, {
    key: i,
    p: [0, -0.02, i * 1.6 - 12],
    kt: [16, 0.02, 0.018],
    mau: "#9c856d"
  }))), ma === "vu-tru" && /* @__PURE__ */react.createElement("group", {
    position: [(v % 2 ? -1 : 1) * 4.5, 3.8, -12],
    rotation: [0.5, 0.2, 0.35]
  }, /* @__PURE__ */react.createElement("mesh", null, /* @__PURE__ */react.createElement("sphereGeometry", {
    args: [2.8, 28, 20]
  }), /* @__PURE__ */react.createElement("meshStandardMaterial", {
    color: v % 2 ? "#ba8a63" : "#6384b5",
    roughness: 0.8
  })), /* @__PURE__ */react.createElement("mesh", {
    rotation: [Math.PI / 2, 0, 0]
  }, /* @__PURE__ */react.createElement("ringGeometry", {
    args: [3.2, 4.4, 64]
  }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: "#b7adc7",
    side: 2,
    transparent: true,
    opacity: 0.65
  }))));
}
function ThoiTiet({
  c,
  f,
  fps
}: any) {
  if (laTrongPhong(c.khongGian) || c.khongGian === "vu-tru" || !["mua-nhe", "tuyet-roi", "suong-nhe"].includes(c.thoiTiet ?? "")) return null;
  const mua = c.thoiTiet === "mua-nhe",
    suong = c.thoiTiet === "suong-nhe",
    t = f / fps,
    seed = (c.bienTheNen ?? 0) % 97;
  if (suong) return null;
  return /* @__PURE__ */react.createElement(react.Fragment, null, Array.from({
    length: mua ? 96 : 70
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: i,
    position: [Math.sin(i * 13.37 + seed) * 8 + (mua ? 0 : Math.sin(t * 0.5 + i) * 0.4), 10 - (i * 0.71 + t * (mua ? 7 : 0.7 + i % 3 * 0.12)) % 11, -2 - i * 1.7 % 16],
    rotation: [0, 0, mua ? -0.12 : 0]
  }, mua ? /* @__PURE__ */react.createElement("boxGeometry", {
    args: [0.012, 0.24, 0.012]
  }) : /* @__PURE__ */react.createElement("sphereGeometry", {
    args: [0.035, 5, 4]
  }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: mua ? "#b8d7ed" : "#f5f8ff",
    transparent: true,
    opacity: mua ? 0.5 : 0.8,
    depthWrite: false
  }))));
}
function BoiCanhNen({
  c,
  url,
  f,
  fps
}: any) {
  const [handle]: any = (0, react.useState)(() => (0, esm.delayRender)("\u0110ang gh\xE9p b\u1ED1i c\u1EA3nh t\u1EEB kho")),
    daNha = (0, react.useRef)(false);
  const [nhom, setNhom]: any = (0, react.useState)(/* @__PURE__ */new Map());
  const advance = useThree((s?: any) => s.advance);
  const boTri = (0, react.useMemo)(() => c.nenTrong ? [] : danVatNen(c.khongGian, c.bienTheNen, c.matDoNen), [c.khongGian, c.bienTheNen, c.matDoNen, c.nenTrong]);
  (0, react.useEffect)(() => {
    let song = true;
    const vat = vatNenCanDung([c]);
    if (vat.length && !url.startsWith("http://127.0.0.1:")) {
      (0, esm.cancelRender)(new Error("Thi\u1EBFu ngu\u1ED3n n\u1EC1n n\u1ED9i b\u1ED9."));
      return;
    }
    void Promise.all(vat.map(async (v?: any) => [v.id, (await napVatThe3D(url + v.tep.split("/").map(encodeURIComponent).join("/"))).nhom])).then((ds?: any) => {
      if (song) setNhom(new Map(ds));
    }).catch((e?: any) => {
      if (song) (0, esm.cancelRender)(e);
    });
    return () => {
      song = false;
      if (!daNha.current) {
        daNha.current = true;
        (0, esm.continueRender)(handle);
      }
    };
  }, [url, c.khongGian, c.bienTheNen, c.matDoNen, c.nenTrong, handle]);
  const vatDaGhep = (0, react.useMemo)(() => boTri.map((v?: any) => ({
    ...v,
    nhom: nhom.has(v.id) ? clone(nhom.get(v.id)) : null
  })), [boTri, nhom]);
  (0, react.useEffect)(() => {
    if (vatDaGhep.every((v?: any) => v.nhom) && !daNha.current) {
      advance(0);
      daNha.current = true;
      (0, esm.continueRender)(handle);
    }
  }, [vatDaGhep, handle, advance]);
  return /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement(Troi, {
    c,
    f,
    fps
  }), /* @__PURE__ */react.createElement(DatVaKienTruc, {
    c,
    f,
    fps
  }), vatDaGhep.map((v?: any, i?: any) => v.nhom && /* @__PURE__ */react.createElement("group", {
    key: i,
    position: v.viTri,
    scale: v.tyLe,
    rotation: [0, v.quay, 0],
    dispose: null
  }, /* @__PURE__ */react.createElement("primitive", {
    object: v.nhom
  }))), /* @__PURE__ */react.createElement(ThoiTiet, {
    c,
    f,
    fps
  }));
}
