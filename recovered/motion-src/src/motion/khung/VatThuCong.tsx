function VatThuCong({
  geo,
  v,
  mau,
  kieu
}: any) {
  const hieuUng = timMauThuCong(kieu).hieuUng;
  const kinh = hieuUng === "kinh-ghep",
    net = hieuUng === "khac" || hieuUng === "to-mau",
    bong = hieuUng === "bong-giay";
  const canh = (0, react.useMemo)(() => kinh || net ? new EdgesGeometry(geo, kinh ? 0 : 24) : null, [geo, kinh, net]);
  (0, react.useEffect)(() => () => canh == null ? void 0 : canh.dispose(), [canh]);
  const van = coVanThuCong(hieuUng) ? vanThuCong(hieuUng) : void 0;
  const vai = hieuUng === "vai" || hieuUng === "len" || hieuUng === "theu";
  const rgb = [1, 3, 5].map((i?: any) => parseInt(mau.slice(i, i + 2), 16) / 255);
  const muc = net && !(hieuUng === "khac" && v.trangTri) && rgb.reduce((n?: any, x?: any, i?: any) => n + x * [0.2126, 0.7152, 0.0722][i], 0) < 0.32;
  if (laHieuUngChatLieu(hieuUng)) return /* @__PURE__ */react.createElement(VatChatLieu, {
    geo,
    v,
    mau,
    kieu: hieuUng
  });
  return /* @__PURE__ */react.createElement("group", {
    position: v.p,
    rotation: v.r,
    scale: v.s,
    visible: v.o > 1e-3
  }, net && /* @__PURE__ */react.createElement("mesh", {
    geometry: geo,
    scale: 1.04
  }, /* @__PURE__ */react.createElement("meshBasicMaterial", {
    side: BackSide,
    color: "#273840",
    transparent: v.o < 1,
    opacity: v.o
  })), /* @__PURE__ */react.createElement("mesh", {
    geometry: geo,
    castShadow: !bong,
    receiveShadow: true
  }, bong ? /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: v.trangTri ? "#bda77f" : "#2f3440",
    side: DoubleSide,
    transparent: v.o < 1,
    opacity: v.o
  }) : net ? /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: muc ? "#273840" : hieuUng === "to-mau" ? "#fffdf7" : "#eee6d6",
    map: muc ? void 0 : van,
    side: DoubleSide,
    transparent: v.o < 1,
    opacity: v.o
  }) : /* @__PURE__ */react.createElement("meshPhysicalMaterial", {
    color: mau,
    map: van,
    bumpMap: vai || hieuUng === "men-ran" || hieuUng === "sap" ? van : void 0,
    bumpScale: hieuUng === "len" ? 0.065 : hieuUng === "theu" ? 0.035 : hieuUng === "vai" ? 0.018 : 8e-3,
    roughness: hieuUng === "men-ran" ? 0.25 : hieuUng === "trang-men" ? 0.2 : kinh ? 0.18 : 1,
    metalness: hieuUng === "trang-men" ? 0.65 : 0,
    clearcoat: hieuUng === "men-ran" ? 0.85 : hieuUng === "trang-men" ? 1 : kinh ? 0.8 : 0,
    clearcoatRoughness: 0.17,
    flatShading: kinh,
    side: DoubleSide,
    transparent: v.o < 1,
    opacity: v.o
  })), canh && /* @__PURE__ */react.createElement("lineSegments", {
    geometry: canh
  }, /* @__PURE__ */react.createElement("lineBasicMaterial", {
    color: kinh ? "#30434a" : "#273840",
    transparent: v.o < 1,
    opacity: v.o
  })));
}
