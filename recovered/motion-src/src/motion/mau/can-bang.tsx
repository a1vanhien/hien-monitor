const TRU = 3.3;
const DON = 2.3;
const DAY = 1.25;
const canBang = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    chieu
  }: any) => {
    const {
      geo,
      mat
    }: any = useVat("xu", bang);
    const dich = p.nghieng === "trai" ? 0.3 : p.nghieng === "phai" ? -0.3 : 0;
    const s = (0, esm.spring)({
      frame: f - Math.round(d * 0.2),
      fps,
      config: {
        damping: 7,
        stiffness: 40,
        mass: 1.4
      }
    });
    const lacDau = 0.07 * Math.sin(f * 0.18) * Math.max(0, 1 - f / (d * 0.25));
    const g = dich * s + lacDau;
    const kimLoai = /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: bang.kimLoai,
      metalness: 1,
      roughness: 0.2,
      emissive: bang.toi,
      emissiveIntensity: 0.3
    });
    const soXu = (ben?: any) => p.nghieng === "can" ? 4 : p.nghieng === ben ? 7 : 2;
    return /* @__PURE__ */React.createElement("group", null, /* @__PURE__ */React.createElement(MayQuay, {
      pos: quayQuanh(f / d, {
        r: 8.6,
        cao: [3, 2.6],
        goc: [-0.22, 0.12],
        chieu
      }),
      nhin: [0, 2, 0]
    }), /* @__PURE__ */React.createElement(San, null), /* @__PURE__ */React.createElement("mesh", {
      position: [0, 0.12, 0],
      receiveShadow: true,
      castShadow: true
    }, /* @__PURE__ */React.createElement("cylinderGeometry", {
      args: [0.9, 1.05, 0.24, 64]
    }), kimLoai), /* @__PURE__ */React.createElement("mesh", {
      position: [0, TRU / 2, 0],
      castShadow: true
    }, /* @__PURE__ */React.createElement("cylinderGeometry", {
      args: [0.06, 0.09, TRU, 24]
    }), kimLoai), /* @__PURE__ */React.createElement("mesh", {
      position: [0, TRU, 0]
    }, /* @__PURE__ */React.createElement("sphereGeometry", {
      args: [0.16, 32, 32]
    }), kimLoai), /* @__PURE__ */React.createElement("group", {
      position: [0, TRU, 0],
      rotation: [0, 0, g]
    }, /* @__PURE__ */React.createElement("mesh", {
      castShadow: true
    }, /* @__PURE__ */React.createElement("boxGeometry", {
      args: [DON * 2, 0.07, 0.09]
    }), kimLoai)), ["trai", "phai"].map((ben?: any) => {
      const sx = ben === "trai" ? -1 : 1;
      const x = sx * DON * Math.cos(g);
      const y = TRU + sx * DON * Math.sin(g);
      const n = soXu(ben);
      return /* @__PURE__ */React.createElement("group", {
        key: ben,
        position: [x, y, 0]
      }, /* @__PURE__ */React.createElement("mesh", {
        position: [0, -DAY / 2, 0]
      }, /* @__PURE__ */React.createElement("cylinderGeometry", {
        args: [0.012, 0.012, DAY, 6]
      }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
        color: "#8a8a8a"
      })), /* @__PURE__ */React.createElement("mesh", {
        position: [0, -DAY, 0],
        castShadow: true,
        receiveShadow: true
      }, /* @__PURE__ */React.createElement("cylinderGeometry", {
        args: [0.72, 0.6, 0.07, 64]
      }), kimLoai), Array.from({
        length: n
      }, (_?: any, i?: any) => /* @__PURE__ */React.createElement("mesh", {
        key: i,
        geometry: geo,
        material: mat,
        castShadow: true,
        position: [((0, esm.random)(`cb${ben}${i}`) - 0.5) * 0.08, -DAY + 0.04 + DAY_VAT.xu / 2 + i * DAY_VAT.xu, ((0, esm.random)(`cz${ben}${i}`) - 0.5) * 0.08],
        scale: [0.7, 1, 0.7]
      })), /* @__PURE__ */React.createElement(NhanChu3D, {
        chu: ben === "trai" ? p.trai : p.phai,
        vt: [0, -DAY - 0.55, 0.6],
        cao: 0.3,
        mau: p.nghieng === ben ? "#ffffff" : "#bdbdbd",
        quang: p.nghieng === ben ? bang.quang : null,
        mo: (0, esm.interpolate)(f, [8, 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        })
      }));
    }), /* @__PURE__ */React.createElement(GianDen, {
      bang,
      nhan: 0.5,
      tam: [0, 2, 0]
    }));
  }
};
