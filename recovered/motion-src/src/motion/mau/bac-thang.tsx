const BUOC_CAO = 0.55;
const RONG_TONG = 5.2;
const luc = (i?: any, n?: any, d?: any) => 6 + i * d * 0.75 / n;
const bacThang = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    chieu
  }: any) => {
    const n = p.muc.length;
    const rong = RONG_TONG / n;
    const x = (i?: any) => -RONG_TONG / 2 + rong * (i + 0.5);
    const len = p.muc.map((_?: any, i?: any) => (0, esm.spring)({
      frame: f - luc(i, n, d),
      fps,
      config: {
        damping: 14,
        stiffness: 120
      }
    }));
    let bac = -1;
    for (let i = 0; i < n; i++) if (f >= luc(i, n, d) + 6) bac = i;
    const tuLuc = bac >= 0 ? luc(bac, n, d) + 6 : 0;
    const nhay = Math.min(1, (f - tuLuc) / 12);
    const tu = Math.max(0, bac - 1);
    const bx = bac < 0 ? x(0) - rong : (0, esm.interpolate)(nhay, [0, 1], [bac === 0 ? x(0) - rong : x(tu), x(bac)]);
    const dinhTu = bac <= 0 ? 0 : (tu + 1) * BUOC_CAO;
    const dinhDen = bac < 0 ? 0 : (bac + 1) * BUOC_CAO;
    const by = (0, esm.interpolate)(nhay, [0, 1], [dinhTu, dinhDen]) + Math.sin(nhay * Math.PI) * 0.7 + 0.22;
    return /* @__PURE__ */React.createElement("group", null, /* @__PURE__ */React.createElement(MayQuay, {
      pos: quayQuanh(f / d, {
        r: 8,
        cao: [3.4, 2.8],
        goc: [0.42, 0.18],
        chieu
      }),
      nhin: [0, 1.2, 0]
    }), /* @__PURE__ */React.createElement(San, null), p.muc.map((_?: any, i?: any) => {
      const cao = (i + 1) * BUOC_CAO * len[i];
      const dangSang = i === bac;
      return /* @__PURE__ */React.createElement("group", {
        key: i
      }, /* @__PURE__ */React.createElement("mesh", {
        position: [x(i), Math.max(1e-3, cao / 2), 0],
        castShadow: true,
        receiveShadow: true,
        scale: [1, Math.max(1e-3, len[i]), 1]
      }, /* @__PURE__ */React.createElement("boxGeometry", {
        args: [rong * 0.94, (i + 1) * BUOC_CAO, 1.6]
      }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
        color: "#141418",
        metalness: 0.65,
        roughness: 0.25,
        emissive: bang.nhan,
        emissiveIntensity: dangSang ? 0.5 : 0.12
      })), /* @__PURE__ */React.createElement("mesh", {
        position: [x(i), cao + 6e-3, 0],
        rotation: [-Math.PI / 2, 0, 0]
      }, /* @__PURE__ */React.createElement("planeGeometry", {
        args: [rong * 0.94, 1.6]
      }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
        color: bang.nhan,
        transparent: true,
        opacity: (dangSang ? 0.5 : 0.15) * len[i],
        toneMapped: false
      })), /* @__PURE__ */React.createElement(NhanChu3D, {
        chu: String(i + 1),
        vt: [x(i), cao / 2, 0.85],
        cao: Math.min(0.5, (i + 1) * BUOC_CAO * 0.6),
        mau: "#ffffff",
        mo: len[i]
      }));
    }), /* @__PURE__ */React.createElement("mesh", {
      position: [bx, by, 0]
    }, /* @__PURE__ */React.createElement("sphereGeometry", {
      args: [0.22, 32, 32]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: "#ffffff",
      toneMapped: false
    })), /* @__PURE__ */React.createElement("mesh", {
      position: [bx, by, 0]
    }, /* @__PURE__ */React.createElement("sphereGeometry", {
      args: [0.55, 24, 24]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: bang.nhan,
      transparent: true,
      opacity: 0.3,
      blending: AdditiveBlending,
      depthWrite: false
    })), /* @__PURE__ */React.createElement("pointLight", {
      position: [bx, by + 0.3, 0.3],
      intensity: 12,
      distance: 5,
      color: bang.nhan
    }), /* @__PURE__ */React.createElement(GianDen, {
      bang,
      nhan: 0.4,
      tam: [0, 1, 0]
    }));
  },
  // Nhãn từng bậc đọc ở dạng danh sách 2D phía trên sân khấu — nhãn dài đặt trên bậc hẹp sẽ đè nhau.
  Chu2D: ({
    p,
    f,
    d,
    fps,
    bang
  }: any) => {
    const n = p.muc.length;
    return /* @__PURE__ */React.createElement("div", {
      style: {
        position: "absolute",
        top: BO_CUC.chuSanKhauTop - 10,
        left: 110,
        right: 110
      }
    }, p.muc.map((m?: any, i?: any) => {
      const s = (0, esm.spring)({
        frame: f - luc(i, n, d),
        fps,
        config: {
          damping: 14,
          stiffness: 140
        }
      });
      const laMoi = f >= luc(i, n, d) && (i === n - 1 || f < luc(i + 1, n, d));
      return /* @__PURE__ */React.createElement("div", {
        key: i,
        style: {
          display: "flex",
          alignItems: "baseline",
          gap: 22,
          opacity: s * (laMoi ? 1 : 0.55),
          transform: `translateX(${(1 - s) * -40}px)`,
          marginBottom: 6
        }
      }, /* @__PURE__ */React.createElement("span", {
        style: {
          fontFamily: PHONG.so,
          fontSize: 52,
          color: bang.nhan,
          minWidth: 40,
          textShadow: `0 0 20px rgba(${bang.quang},0.6)`
        }
      }, i + 1), /* @__PURE__ */React.createElement("span", {
        style: {
          fontFamily: PHONG.dam,
          fontSize: 44,
          color: "white",
          textShadow: "0 3px 0 #000"
        }
      }, m.toUpperCase()));
    }));
  }
};
