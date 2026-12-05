function KhongGian({
  c,
  bang
}: any) {
  const mau = MAU_KHONG_GIAN[c.khongGian];
  return /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("mesh", {
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.08, 0],
    receiveShadow: true
  }, /* @__PURE__ */react.createElement("planeGeometry", {
    args: [80, 80]
  }), /* @__PURE__ */react.createElement("meshStandardMaterial", {
    color: mau.san,
    roughness: 0.65,
    metalness: 0.15
  })), c.khongGian === "phong-vom" && /* @__PURE__ */react.createElement(react.Fragment, null, [-1, 1].map((ben?: any) => /* @__PURE__ */react.createElement("group", {
    key: ben
  }, [0, 1, 2, 3].map((i?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: i,
    position: [ben * (3.8 + i * 0.3), 2, -2 - i * 1.6]
  }, /* @__PURE__ */react.createElement("boxGeometry", {
    args: [0.15, 4.2, 0.18]
  }), /* @__PURE__ */react.createElement("meshStandardMaterial", {
    color: mau.vien,
    emissive: bang.toi,
    emissiveIntensity: 0.5
  }))))), [0, 1, 2].map((i?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: i,
    position: [0, 2, -3 - i * 1.6]
  }, /* @__PURE__ */react.createElement("torusGeometry", {
    args: [4, 0.06, 8, 64, Math.PI]
  }), /* @__PURE__ */react.createElement("meshStandardMaterial", {
    color: mau.vien
  })))), c.khongGian === "bac-thang" && [-1, 1].map((ben?: any) => /* @__PURE__ */react.createElement("group", {
    key: ben
  }, [0, 1, 2, 3].map((i?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: i,
    position: [ben * (3.5 + i * 0.6), (i + 1) * 0.3, -2 - i],
    receiveShadow: true,
    castShadow: true
  }, /* @__PURE__ */react.createElement("boxGeometry", {
    args: [1.5, (i + 1) * 0.6, 2]
  }), /* @__PURE__ */react.createElement("meshStandardMaterial", {
    color: mau.vien,
    roughness: 0.8
  }))))), c.khongGian === "dao-noi" && /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("mesh", {
    position: [0, -0.23, 0],
    receiveShadow: true
  }, /* @__PURE__ */react.createElement("cylinderGeometry", {
    args: [3.8, 3.2, 0.5, 7]
  }), /* @__PURE__ */react.createElement("meshStandardMaterial", {
    color: mau.san
  })), [0, 1, 2, 3, 4, 5].map((i?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: i,
    position: [Math.cos(i) * 4.5, 0.2 + i % 3 * 0.3, -3 + Math.sin(i) * 2],
    rotation: [0, i, 0]
  }, /* @__PURE__ */react.createElement("dodecahedronGeometry", {
    args: [0.5 + i % 2 * 0.3, 0]
  }), /* @__PURE__ */react.createElement("meshStandardMaterial", {
    color: mau.vien,
    roughness: 0.9
  })))));
}
function DanCanhToHop({
  nhom,
  c,
  url,
  f,
  d,
  fps,
  bang,
  chieu,
  khungNen
}: any) {
  const pos = viTriMayQuay(c, f, d, chieu);
  const so = c.soLuong ?? (c.boCuc === "trung-tam" ? 1 : 5);
  const vat = (0, react.useMemo)(() => nhom && !c.vatGhep ? Array.from({
    length: so
  }, () => taoVatTrinhBay(nhom)) : [], [nhom, so, c.vatGhep]);
  return /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement(MayQuay, {
    pos,
    nhin: [0, 1.25, 0]
  }), laBoiCanh(c.khongGian) || c.anhSang ? /* @__PURE__ */react.createElement(DenBoiCanh, {
    c
  }) : /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement(GianDen, {
    bang,
    nhan: 0.65,
    tam: [0, 1.3, 0]
  }), /* @__PURE__ */react.createElement("ambientLight", {
    intensity: 0.5
  })), laBoiCanh(c.khongGian) ? /* @__PURE__ */react.createElement(BoiCanhNen, {
    c,
    url,
    f: khungNen ?? f,
    fps
  }) : /* @__PURE__ */react.createElement(KhongGian, {
    c,
    bang
  }), /* @__PURE__ */react.createElement(NenDong, {
    ma: c.nenDong ?? "dung-yen",
    f: khungNen ?? f,
    fps,
    bang
  }), c.vatGhep && /* @__PURE__ */react.createElement(NhomVatGhep, {
    ds: c.vatGhep,
    url,
    f,
    d,
    fps,
    c,
    chieu
  }), !c.vatGhep && vat.map((v?: any, i?: any) => {
    const tre = c.dienBien === "tich-luy" ? i * Math.min(fps * 0.27, d / (so + 2)) : i * 3;
    const len = (0, esm.spring)({
      frame: f - tre,
      fps,
      config: {
        damping: 17,
        stiffness: 95
      }
    });
    const lech = c.boCuc === "lech-trai" ? -0.65 : c.boCuc === "lech-phai" ? 0.65 : 0;
    const x = so === 1 ? lech : c.boCuc === "vong-cung" ? Math.cos(Math.PI * 0.15 + i * Math.PI * 0.7 / (so - 1)) * 2.6 : c.boCuc === "hai-ben" ? (i % 2 ? -1 : 1) * (1.2 + Math.floor(i / 2) * 0.7) : (i - (so - 1) / 2) * (c.boCuc === "cheo-sau" ? 0.8 : 1.15) + lech;
    const z = so === 1 ? 0 : c.boCuc === "vong-cung" ? -1 + Math.sin(i * 0.7) * 1.8 : c.boCuc === "cheo-sau" ? -i * 0.8 : (i - (so - 1) / 2) * -0.38;
    const tyLe = so === 1 ? 2.7 : 1.25 + i * 0.12;
    if (c.xuatHien !== void 0 || c.chuyenDong !== void 0) {
      const pose = tuTheVat(f - tre, fps, d, c.xuatHien, c.chuyenDong, chieu);
      datDoMo(v, pose.mo);
      return /* @__PURE__ */react.createElement("group", {
        key: i,
        position: [x + pose.viTri[0], pose.viTri[1], z + pose.viTri[2]],
        scale: tyLe * pose.tyLe,
        rotation: pose.quay
      }, /* @__PURE__ */react.createElement("primitive", {
        object: v.nhom
      }));
    }
    const moc = c.dienBien === "lon-len" ? 0.3 + 0.7 * Math.min(1, (f - tre) / Math.max(1, d * 0.65)) : 1;
    const nhun = c.dienBien === "nhip-song" ? Math.sin(f * 0.065 + i * 0.7) * 0.18 : 0;
    return /* @__PURE__ */react.createElement("group", {
      key: i,
      position: [x, Math.max(0, nhun) + (1 - len) * 0.8, z],
      scale: tyLe * len * Math.max(0.05, moc),
      rotation: [0, Math.sin(f * 0.018 + i) * 0.16 * chieu, 0]
    }, /* @__PURE__ */react.createElement("primitive", {
      object: v.nhom
    }));
  }));
}
