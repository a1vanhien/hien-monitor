function NenDong({
  ma,
  f,
  fps,
  bang
}: any) {
  const t = Math.max(0, f) / fps;
  if (ma === "dung-yen") return null;
  if (ma === "luoi-chay") return /* @__PURE__ */react.createElement("group", {
    position: [0, 0.015, t * 0.8 % 1]
  }, Array.from({
    length: 21
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement(react.Fragment, {
    key: i
  }, /* @__PURE__ */react.createElement("mesh", {
    position: [i - 10, 0, -5],
    rotation: [-Math.PI / 2, 0, 0]
  }, /* @__PURE__ */react.createElement("planeGeometry", {
    args: [0.018, 22]
  }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: bang.nhan,
    transparent: true,
    opacity: 0.2,
    depthWrite: false
  })), /* @__PURE__ */react.createElement("mesh", {
    position: [0, 0, i - 15],
    rotation: [-Math.PI / 2, 0, 0]
  }, /* @__PURE__ */react.createElement("planeGeometry", {
    args: [22, 0.018]
  }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: bang.nhan,
    transparent: true,
    opacity: 0.2,
    depthWrite: false
  })))));
  if (ma === "vong-sang") return /* @__PURE__ */react.createElement("group", {
    position: [0, 1.5, -4]
  }, [0, 1, 2].map((i?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: i,
    rotation: [0, 0, t * (0.2 + i * 0.06) * (i % 2 ? -1 : 1) + i * 2]
  }, /* @__PURE__ */react.createElement("torusGeometry", {
    args: [2.8 + i * 0.55, 0.035, 6, 72, Math.PI * 1.3]
  }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: bang.nhan,
    transparent: true,
    opacity: 0.25 + i * 0.1
  }))));
  if (ma === "cot-luot") return /* @__PURE__ */react.createElement(react.Fragment, null, Array.from({
    length: 12
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: i,
    position: [(i % 2 ? -1 : 1) * (3.4 + i % 3 * 0.4), 1.8, -10 + (i * 1.3 + t * 1.3) % 8]
  }, /* @__PURE__ */react.createElement("boxGeometry", {
    args: [0.12, 3.6, 0.25]
  }), /* @__PURE__ */react.createElement("meshStandardMaterial", {
    color: bang.toi,
    emissive: bang.nhan,
    emissiveIntensity: 0.45
  }))));
  if (ma === "hat-roi") return /* @__PURE__ */react.createElement(react.Fragment, null, Array.from({
    length: 32
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: i,
    position: [Math.sin(i * 13.37) * 5, 5 - (i * 0.71 + t * (1 + i % 3 * 0.15)) % 5.5, -3 - i % 5],
    rotation: [0, 0, 0.3]
  }, /* @__PURE__ */react.createElement("boxGeometry", {
    args: [0.025, 0.14 + i % 3 * 0.04, 0.025]
  }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: bang.den,
    transparent: true,
    opacity: 0.3 + i % 4 * 0.12
  }))));
  if (ma === "song-san") return /* @__PURE__ */react.createElement(react.Fragment, null, [0, 1, 2, 3, 4, 5].map((i?: any) => {
    const r = 0.05 + (i * 1.2 + t * 1.3) % 7.2;
    return /* @__PURE__ */react.createElement("mesh", {
      key: i,
      rotation: [-Math.PI / 2, 0, 0],
      position: [0, 0.025, -0.4]
    }, /* @__PURE__ */react.createElement("ringGeometry", {
      args: [r, r + 0.045, 80]
    }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
      color: bang.nhan,
      transparent: true,
      opacity: Math.max(0, 1 - r / 7.25) * 0.45,
      depthWrite: false
    }));
  }));
  if (ma === "rem-sang") return /* @__PURE__ */react.createElement("group", {
    position: [0, 0, -5]
  }, Array.from({
    length: 15
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: i,
    position: [(i - 7) * 0.65 + Math.sin(t * 0.65 + i * 0.6) * 0.24, 2.5, Math.cos(t * 0.4 + i) * 0.3]
  }, /* @__PURE__ */react.createElement("planeGeometry", {
    args: [0.16, 6]
  }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: bang.nhan,
    transparent: true,
    opacity: 0.08 + Math.sin(t + i * 0.5) ** 2 * 0.2,
    depthWrite: false
  }))));
  return /* @__PURE__ */react.createElement(react.Fragment, null, [0, 1, 2].map((i?: any) => /* @__PURE__ */react.createElement("mesh", {
    key: i,
    position: [0, 0.5 + (t * 0.7 + i * 1.4) % 4, -5 - i * 0.2],
    rotation: [0, 0, Math.sin(t * 0.3) * 0.08]
  }, /* @__PURE__ */react.createElement("planeGeometry", {
    args: [11, 0.08]
  }), /* @__PURE__ */react.createElement("meshBasicMaterial", {
    color: bang.nhan,
    transparent: true,
    opacity: 0.3,
    depthWrite: false
  }))), /* @__PURE__ */react.createElement("pointLight", {
    position: [Math.sin(t * 0.7) * 4, 3, -3],
    color: bang.nhan,
    intensity: 25 + Math.sin(t) * 12
  }));
}
