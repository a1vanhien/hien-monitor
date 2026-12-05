function CanhVatKho({
  vat,
  url,
  f,
  fps,
  bang,
  chieu,
  danCanh,
  d = 90,
  khungNen
}: any) {
  const [handle]: any = (0, react.useState)(() => (0, esm.delayRender)("\u0110ang n\u1EA1p v\u1EADt t\u1EEB kho"));
  const [daNap, setDaNap]: any = (0, react.useState)(null);
  const daNha = (0, react.useRef)(false);
  const advance = useThree((s?: any) => s.advance);
  (0, react.useEffect)(() => {
    let song = true;
    if (!url.startsWith("http://127.0.0.1:")) {
      (0, esm.cancelRender)(new Error("Thi\u1EBFu ngu\u1ED3n kho n\u1ED9i b\u1ED9."));
      return;
    }
    void napVatThe3D(url + vat.tep.split("/").map(encodeURIComponent).join("/")).then((v?: any) => {
      if (song) setDaNap(v);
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
  }, [vat.tep, url, handle]);
  (0, react.useEffect)(() => {
    if (daNap && !daNha.current) {
      advance(0);
      daNha.current = true;
      (0, esm.continueRender)(handle);
    }
  }, [daNap, handle, advance]);
  const len = (0, esm.spring)({
    frame: f,
    fps,
    config: {
      damping: 18,
      stiffness: 90
    }
  });
  if (danCanh) return /* @__PURE__ */React.createElement(DanCanhToHop, {
    nhom: (daNap == null ? void 0 : daNap.nhom) ?? null,
    c: danCanh,
    url,
    f,
    khungNen,
    d,
    fps,
    bang,
    chieu
  });
  return /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement(MayQuay, {
    pos: [Math.sin(f * 4e-3) * 0.4 * chieu, 3.6, 9],
    nhin: [0, 1.4, 0]
  }), /* @__PURE__ */React.createElement(GianDen, {
    bang,
    nhan: 0.8,
    tam: [0, 1.4, 0]
  }), /* @__PURE__ */React.createElement(San, null), /* @__PURE__ */React.createElement("mesh", {
    position: [0, 0.12, 0],
    receiveShadow: true
  }, /* @__PURE__ */React.createElement("cylinderGeometry", {
    args: [1.8, 1.9, 0.24, 64]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: "#263040",
    metalness: 0.25,
    roughness: 0.5
  })), daNap && /* @__PURE__ */React.createElement("group", {
    position: [0, 0.25, 0],
    rotation: [0, Math.sin(f * 8e-3) * 0.25 * chieu, 0],
    scale: 2.6 * len
  }, /* @__PURE__ */React.createElement("primitive", {
    object: daNap.nhom
  })));
}
