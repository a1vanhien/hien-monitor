const tienDo = (f?: any, d?: any) => (0, esm.interpolate)(f, [6, Math.max(12, d * 0.72)], [0, 1], {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
  easing: esm.Easing.inOut(esm.Easing.cubic)
});
function dinhDangSo(v?: any, le?: any, laNam: any = false) {
  if (laNam) return String(Math.round(v));
  return le ? v.toLocaleString("vi-VN", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }) : Math.round(v).toLocaleString("vi-VN");
}
const COT = 11;
const soNhay = {
  San3D: ({
    p,
    f,
    d,
    bang,
    chieu
  }: any) => {
    const k = tienDo(f, d);
    const giam = p.den < p.tu;
    const mau = new Color(giam ? bang.canhBao : bang.nhan);
    const cuoi = giam ? 1 - k * 0.8 : 0.15 + k * 0.85;
    return /* @__PURE__ */React.createElement("group", null, /* @__PURE__ */React.createElement(MayQuay, {
      pos: [Math.sin(0.25 * chieu * (f / d)) * 7, (0, esm.interpolate)(f, [0, d], [1.6, 2.1]), (0, esm.interpolate)(f, [0, d], [8.2, 7.2])],
      nhin: [0, 0.9, 0]
    }), /* @__PURE__ */React.createElement(San, null), Array.from({
      length: COT
    }, (_?: any, i?: any) => {
      const x = (i - (COT - 1) / 2) * 0.62;
      const z = -Math.abs(x) * 0.35;
      const hinh = 0.35 + 0.65 * Math.pow(1 - Math.abs(i - (COT - 1) / 2) / ((COT - 1) / 2), 0.7);
      const rung = 0.06 * Math.sin(f * 0.22 + i * 1.7) * k;
      const cao = Math.max(0.04, (hinh * cuoi + rung) * 1.6 * (0.85 + 0.3 * (0, esm.random)(`sn${i}`)));
      return /* @__PURE__ */React.createElement("mesh", {
        key: i,
        position: [x, cao / 2, z],
        castShadow: true
      }, /* @__PURE__ */React.createElement("boxGeometry", {
        args: [0.42, cao, 0.42]
      }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
        color: "#141418",
        metalness: 0.6,
        roughness: 0.25,
        emissive: mau,
        emissiveIntensity: 0.25 + 0.9 * k * hinh
      }));
    }), /* @__PURE__ */React.createElement("mesh", {
      position: [0, 1, -2.2],
      rotation: [0, 0, Math.PI / 2]
    }, /* @__PURE__ */React.createElement("torusGeometry", {
      args: [2.3, 0.035, 12, 160, Math.PI * 2 * Math.max(1e-3, k)]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: mau,
      toneMapped: false
    })), /* @__PURE__ */React.createElement("mesh", {
      position: [0, 1, -2.21]
    }, /* @__PURE__ */React.createElement("torusGeometry", {
      args: [2.3, 0.012, 8, 160]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: "#2a2a2e"
    })), /* @__PURE__ */React.createElement(GianDen, {
      bang,
      nhan: 0.4 + 0.6 * k,
      canhBao: giam ? 1 : 0,
      tam: [0, 0.6, 0]
    }));
  },
  Chu2D: ({
    p,
    f,
    d,
    fps,
    bang
  }: any) => {
    const k = tienDo(f, d);
    const le = !Number.isInteger(p.tu) || !Number.isInteger(p.den);
    const v = p.tu + (p.den - p.tu) * k;
    const giam = p.den < p.tu;
    const mau = giam ? bang.canhBao : bang.nhan;
    const quang = giam ? "255,59,31" : bang.quang;
    const s = (0, esm.spring)({
      frame: f,
      fps,
      config: {
        damping: 14
      }
    });
    const nay = k >= 1 ? (0, esm.spring)({
      frame: f - Math.round(Math.max(12, d * 0.72)),
      fps,
      config: {
        damping: 8,
        stiffness: 220
      }
    }) : 0;
    const laNam = !le && [p.tu, p.den].every((x?: any) => x >= 1e3 && x <= 2999) && (!p.donVi || /^năm$/i.test(p.donVi));
    const chuSo = `${p.tienTo}${dinhDangSo(v, le, laNam)}`;
    const co = Math.min(190, 1500 / Math.max(3, chuSo.length + p.donVi.length * 0.45));
    return /* @__PURE__ */React.createElement("div", {
      style: {
        position: "absolute",
        top: BO_CUC.chuSanKhauTop,
        width: W,
        textAlign: "center",
        opacity: s
      }
    }, /* @__PURE__ */React.createElement("div", {
      style: {
        fontFamily: PHONG.dam,
        fontSize: 28,
        letterSpacing: 6,
        color: "#bdbdbd"
      }
    }, p.nhan.toUpperCase()), /* @__PURE__ */React.createElement("div", {
      style: {
        fontFamily: PHONG.so,
        fontSize: co,
        lineHeight: 1.05,
        color: mau,
        transform: `scale(${1 + 0.08 * Math.sin(nay * Math.PI)})`,
        textShadow: `0 0 34px rgba(${quang},0.6)`
      }
    }, chuSo, p.donVi && /* @__PURE__ */React.createElement("span", {
      style: {
        fontSize: co * 0.42,
        marginLeft: 18
      }
    }, p.donVi.toUpperCase())));
  }
};
