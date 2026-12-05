function CanhXe({
  keHoach,
  so,
  khung,
  doDai,
  t,
  ngang
}: any) {
  const xe = (0, react.useMemo)(() => taoXeGothic(keHoach.mauSon), [keHoach.mauSon]);
  (0, react.useEffect)(() => () => xe.huy(), [xe]);
  const c = keHoach.canh[so],
    u = Math.min(1, Math.max(0, khung / Math.max(1, doDai))),
    nhac = Math.sin(Math.min(1, u * 2) * Math.PI / 2) ** 2;
  xe.capNhat(t, c.hanhDong === "mo-cua" ? nhac : 0, c.hanhDong === "cua-so" ? nhac : 0, c.hanhDong === "banh-xe" ? 1 : 0, c.hanhDong === "tach-lop" ? nhac : 0, c.hanhDong === "den-xe" || c.hanhDong === "mo-cua");
  const a = 0.57 + (c.hanhDong === "toan-canh" ? u * 0.35 : 0),
    r = ngang ? 11.9 : 16.2;
  let pos = [Math.sin(a) * r, 5.6, Math.cos(a) * r],
    tam = [0.2, 2.1, 0];
  if (c.gocMay === "ngang") pos = [0.2, 3.8, r];
  if (c.gocMay === "truoc") pos = [r, 3.6, 3.5];
  if (c.gocMay === "sau") pos = [-r, 3.8, 3.8];
  if (c.gocMay === "can-canh" && ngang) {
    pos = [3.6, 3.6, 7.2];
    tam = [-0.25, 2.5, 0.6];
  }
  if (c.hanhDong === "tach-lop") pos = [6.5, 6.5, ngang ? 12 : 18];
  return /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(MayQuay, {
    pos,
    nhin: tam
  }), /* @__PURE__ */React.createElement(MoiTruong, null), /* @__PURE__ */React.createElement("ambientLight", {
    intensity: 0.5
  }), /* @__PURE__ */React.createElement("hemisphereLight", {
    args: ["#fff9e8", "#695f56", 1.1]
  }), /* @__PURE__ */React.createElement("directionalLight", {
    position: [1, 8, 7],
    intensity: 3.1,
    color: "#fff2d9",
    castShadow: true,
    "shadow-mapSize-width": 2048,
    "shadow-mapSize-height": 2048,
    "shadow-camera-left": -7,
    "shadow-camera-right": 7,
    "shadow-camera-top": 7,
    "shadow-camera-bottom": -7,
    "shadow-normalBias": 0.025
  }), /* @__PURE__ */React.createElement("directionalLight", {
    position: [-6, 5, -5],
    intensity: 2.2,
    color: "#dfedff"
  }), /* @__PURE__ */React.createElement("primitive", {
    object: xe.goc
  }), /* @__PURE__ */React.createElement("mesh", {
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.035, 0],
    receiveShadow: true
  }, /* @__PURE__ */React.createElement("planeGeometry", {
    args: [200, 200]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: "#ddd3bd",
    roughness: 0.85
  })), /* @__PURE__ */React.createElement("gridHelper", {
    args: [18, 36, "#b6ab97", "#ccc2ad"],
    position: [c.hanhDong === "banh-xe" ? -(t * 1.8) % 0.5 : 0, -0.025, 0]
  }));
}
function XeGothic({
  raw,
  moc
}: any) {
  const frame = (0, esm.useCurrentFrame)(),
    {
      rong: w,
      cao: h,
      ngang
    }: any = useKhungMotion();
  const loi = moc.cau.map((c2?: any) => c2.loi),
    keHoach = (0, react.useMemo)(() => docXeGothic(raw.xeGothic, loi), [raw, moc]);
  const pc = (0, react.useMemo)(() => docPhanCanh(raw, loi).pc, [raw, moc]),
    ds = (0, react.useMemo)(() => dongThoiGian(pc, moc), [pc, moc]);
  const so = Math.max(0, ds.findIndex((c2?: any) => frame >= c2.tu && frame < c2.den)),
    cur = frame >= ds[ds.length - 1].den ? ds.length - 1 : so,
    c = ds[cur];
  return /* @__PURE__ */React.createElement(esm.AbsoluteFill, {
    style: {
      background: "#e8dfcb"
    }
  }, /* @__PURE__ */React.createElement(ThreeCanvas, {
    width: w,
    height: h,
    shadows: true,
    camera: {
      fov: 40,
      near: 0.1,
      far: 200,
      position: [8, 6, 10]
    },
    style: {
      position: "absolute",
      inset: 0
    }
  }, /* @__PURE__ */React.createElement("color", {
    attach: "background",
    args: ["#e8dfcb"]
  }), /* @__PURE__ */React.createElement("fog", {
    attach: "fog",
    args: ["#e8dfcb", 18, 48]
  }), /* @__PURE__ */React.createElement(CanhXe, {
    keHoach,
    so: cur,
    khung: frame - c.tu,
    doDai: c.den - c.tu,
    t: frame / 30,
    ngang
  })), /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      left: w * 0.045,
      top: h * 0.045,
      color: "#342f2b",
      borderTop: "2px solid #746955",
      paddingTop: 12
    }
  }, /* @__PURE__ */React.createElement("div", {
    style: {
      fontFamily: "InterMotion",
      fontSize: ngang ? 16 : 20,
      letterSpacing: 4
    }
  }, "TUNGDV MOTION \xB7 B\u1ED8 S\u01AFU T\u1EACP"), /* @__PURE__ */React.createElement("div", {
    style: {
      fontFamily: "Georgia,serif",
      fontSize: ngang ? 45 : 52,
      marginTop: 8
    }
  }, "C\u1ED7 xe Gothic"), /* @__PURE__ */React.createElement("div", {
    style: {
      fontFamily: "InterMotion",
      fontSize: ngang ? 17 : 21,
      letterSpacing: 2,
      marginTop: 8
    }
  }, "G\u1ED6 \xB7 KIM LO\u1EA0I \xB7 TH\u1EE6 C\xD4NG")), /* @__PURE__ */React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: "3%",
      border: "1px solid #95877388",
      pointerEvents: "none"
    }
  }), /* @__PURE__ */React.createElement(PhuDe, {
    pc,
    moc,
    bang: bangCho("vang"),
    netTay: true
  }));
}
