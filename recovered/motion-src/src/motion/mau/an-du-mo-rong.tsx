const an_du_mo_rong_kep = (x?: any) => Math.max(0, Math.min(1, x));
function DayBuoc({
  tu,
  den,
  mau
}: any) {
  const a = new Vector3(...tu),
    b = new Vector3(...den),
    huong = b.clone().sub(a);
  const xoay = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), huong.clone().normalize());
  return /* @__PURE__ */React.createElement("mesh", {
    position: a.add(b).multiplyScalar(0.5),
    quaternion: xoay
  }, /* @__PURE__ */React.createElement("cylinderGeometry", {
    args: [0.018, 0.018, huong.length(), 8]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: mau,
    metalness: 0.6,
    roughness: 0.4
  }));
}
const khinhKhiCau = {
  San3D: (o?: any) => {
    if ((o.phienBanVe ?? 1) >= 2) return /* @__PURE__ */React.createElement(KhiCauTuDung, {
      ...o
    });
    const {
      p,
      f,
      d,
      fps,
      bang,
      chieu
    }: any = o;
    const tha = p.buong ? an_du_mo_rong_kep((f - d * 0.25) / (d * 0.45)) : 0;
    const bay = tha * 1.25 + Math.sin(f / fps * 1.5) * 0.045;
    return /* @__PURE__ */React.createElement("group", null, /* @__PURE__ */React.createElement(MayQuay, {
      pos: quayQuanh(f / d, {
        r: 9.6,
        cao: [3.5, 4.1],
        goc: [-0.22, 0.2],
        chieu
      }),
      nhin: [0, 2.8, 0]
    }), /* @__PURE__ */React.createElement(San, null), /* @__PURE__ */React.createElement(GianDen, {
      bang,
      tam: [0, 2.3, 0]
    }), /* @__PURE__ */React.createElement("group", {
      position: [0, bay, 0]
    }, /* @__PURE__ */React.createElement("group", {
      position: [0, 3.55, 0],
      scale: [1, 1.25, 1]
    }, Array.from({
      length: 8
    }, (_?: any, i?: any) => /* @__PURE__ */React.createElement("mesh", {
      key: i,
      castShadow: true
    }, /* @__PURE__ */React.createElement("sphereGeometry", {
      args: [1.05, 16, 24, i * Math.PI / 4, Math.PI / 4]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: i % 2 ? bang.kimLoai : bang.nhan,
      metalness: 0.45,
      roughness: 0.3
    })))), [-1, 1].flatMap((x?: any) => [-1, 1].map((z?: any) => /* @__PURE__ */React.createElement(DayBuoc, {
      key: `${x}-${z}`,
      tu: [x * 0.36, 1.2, z * 0.3],
      den: [x * 0.5, 2.75, z * 0.4],
      mau: bang.kimLoai
    }))), /* @__PURE__ */React.createElement("mesh", {
      position: [0, 0.93, 0],
      castShadow: true
    }, /* @__PURE__ */React.createElement("boxGeometry", {
      args: [0.9, 0.55, 0.72]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: bang.kimLoai,
      metalness: 0.65,
      roughness: 0.4
    })), Array.from({
      length: p.tai
    }, (_?: any, i?: any) => {
      const x = (i - (p.tai - 1) / 2) * 0.34,
        roi = tha * (1.83 + i * 0.05);
      return /* @__PURE__ */React.createElement("mesh", {
        key: i,
        position: [x, 0.68 - roi, 0.53],
        scale: [0.19, 0.26, 0.16],
        visible: 0.68 + bay - roi > 0.15
      }, /* @__PURE__ */React.createElement("sphereGeometry", {
        args: [1, 16, 12]
      }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
        color: bang.canhBao,
        roughness: 0.7
      }));
    })), /* @__PURE__ */React.createElement(NhanChu3D, {
      chu: p.nhan,
      vt: [0, 0.65, 1.6],
      cao: 0.3,
      mau: bang.den
    }));
  },
  Chu2D: (o?: any) => (o.phienBanVe ?? 1) >= 2 ? /* @__PURE__ */React.createElement(ChuKhiCauTuDung, {
    ...o
  }) : null
};
const thapRuiRo = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    chieu
  }: any) => {
    const lay = an_du_mo_rong_kep((f - d * 0.2) / (d * 0.3)),
      nghieng = an_du_mo_rong_kep((f - d * 0.6) / (d * 0.3)) * 0.11;
    return /* @__PURE__ */React.createElement("group", null, /* @__PURE__ */React.createElement(MayQuay, {
      pos: quayQuanh(f / d, {
        r: 8.4,
        cao: [3.7, 3.1],
        goc: [0.4, 0.7],
        chieu
      }),
      nhin: [0, p.tang * 0.18, 0]
    }), /* @__PURE__ */React.createElement(San, null), /* @__PURE__ */React.createElement(GianDen, {
      bang,
      tam: [0, 1.2, 0],
      canhBao: nghieng * 5
    }), /* @__PURE__ */React.createElement("group", {
      rotation: [0, 0, -nghieng]
    }, Array.from({
      length: p.tang
    }, (_?: any, i?: any) => /* @__PURE__ */React.createElement("group", {
      key: i,
      position: [0, 0.18 + i * 0.37, 0],
      rotation: [0, i % 2 ? Math.PI / 2 : 0, 0]
    }, [-1, 0, 1].map((k?: any) => /* @__PURE__ */React.createElement("mesh", {
      key: k,
      position: [k * 0.65 + (i === p.yeu && k === 0 ? lay * 2.4 * (i % 2 ? -1 : 1) : 0), 0, 0],
      castShadow: true,
      receiveShadow: true,
      scale: Math.max(1e-3, (0, esm.spring)({
        frame: f - i * 3,
        fps,
        config: {
          damping: 20
        }
      }))
    }, /* @__PURE__ */React.createElement("boxGeometry", {
      args: [0.6, 0.34, 1.9]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: i === p.yeu && k === 0 ? bang.canhBao : bang.kimLoai,
      metalness: 0.6,
      roughness: 0.35
    })))))), /* @__PURE__ */React.createElement(NhanChu3D, {
      chu: p.nhan,
      vt: [0, p.tang * 0.37 + 0.55, 0],
      cao: 0.3,
      mau: bang.den
    }));
  }
};
const domino = {
  San3D: ({
    p,
    f,
    d,
    bang,
    chieu
  }: any) => {
    const cach = Math.min(0.85, 6 / (p.so - 1)),
      trai = -(p.so - 1) * cach / 2,
      tre = d * 0.6 / p.so;
    return /* @__PURE__ */React.createElement("group", null, /* @__PURE__ */React.createElement(MayQuay, {
      pos: quayQuanh(f / d, {
        r: 11.5,
        cao: [4.2, 3.6],
        goc: [-0.2, 0.22],
        chieu,
        tam: [0.65, 0, 0]
      }),
      nhin: [0.65, 0.7, 0]
    }), /* @__PURE__ */React.createElement(San, null), /* @__PURE__ */React.createElement(GianDen, {
      bang,
      tam: [0, 0.9, 0]
    }), Array.from({
      length: p.so
    }, (_?: any, i?: any) => {
      const k = an_du_mo_rong_kep((f - d * 0.12 - i * tre) / Math.max(8, tre * 1.8));
      return /* @__PURE__ */React.createElement("group", {
        key: i,
        position: [trai + i * cach, 0.04, 0],
        rotation: [0, 0, -k * 1.32]
      }, /* @__PURE__ */React.createElement("mesh", {
        position: [0, 0.8, 0],
        castShadow: true,
        receiveShadow: true
      }, /* @__PURE__ */React.createElement("boxGeometry", {
        args: [0.22, 1.6, 0.72]
      }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
        color: k > 0.1 ? bang.nhan : bang.kimLoai,
        metalness: 0.55,
        roughness: 0.3,
        emissive: bang.nhan,
        emissiveIntensity: k > 0.1 && k < 0.95 ? 0.4 : 0.03
      })));
    }), /* @__PURE__ */React.createElement(NhanChu3D, {
      chu: p.nhanDau,
      vt: [trai, 0.65, 1.4],
      cao: 0.28,
      mau: bang.den
    }), /* @__PURE__ */React.createElement(NhanChu3D, {
      chu: p.nhanCuoi,
      vt: [-trai, 0.65, 1.4],
      cao: 0.28,
      mau: bang.den
    }));
  }
};
const binhTichLuy = {
  San3D: ({
    p,
    f,
    d,
    bang,
    chieu
  }: any) => {
    const muc = p.muc * an_du_mo_rong_kep(f / (d * 0.78)),
      cao = Math.max(0.015, muc * 3.2),
      nguong = p.nguong * 3.2 + 0.1;
    return /* @__PURE__ */React.createElement("group", null, /* @__PURE__ */React.createElement(MayQuay, {
      pos: quayQuanh(f / d, {
        r: 7.6,
        cao: [3.5, 3.2],
        goc: [-0.2, 0.25],
        chieu
      }),
      nhin: [0, 1.8, 0]
    }), /* @__PURE__ */React.createElement(San, null), /* @__PURE__ */React.createElement(GianDen, {
      bang,
      tam: [0, 1.5, 0]
    }), /* @__PURE__ */React.createElement("mesh", {
      position: [0, 1.75, 0]
    }, /* @__PURE__ */React.createElement("cylinderGeometry", {
      args: [1.45, 1.45, 3.3, 40, 1, true]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: bang.den,
      transparent: true,
      opacity: 0.13,
      side: DoubleSide,
      depthWrite: false,
      metalness: 0.3,
      roughness: 0.2
    })), /* @__PURE__ */React.createElement("mesh", {
      position: [0, cao / 2 + 0.1, 0]
    }, /* @__PURE__ */React.createElement("cylinderGeometry", {
      args: [1.36, 1.36, cao, 40]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: bang.nhan,
      metalness: 0.4,
      roughness: 0.2,
      emissive: bang.nhan,
      emissiveIntensity: 0.18
    })), [0.1, 3.4, nguong].map((y?: any, i?: any) => /* @__PURE__ */React.createElement("mesh", {
      key: i,
      position: [0, y, 0],
      rotation: [Math.PI / 2, 0, 0]
    }, /* @__PURE__ */React.createElement("torusGeometry", {
      args: [1.46, i === 2 ? 0.025 : 0.045, 8, 48]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: i === 2 && muc >= p.nguong ? bang.nhan : bang.kimLoai,
      emissive: bang.nhan,
      emissiveIntensity: i === 2 && muc >= p.nguong ? 1 : 0.05,
      metalness: 0.7,
      roughness: 0.3
    }))), f < d * 0.78 && Array.from({
      length: 5
    }, (_?: any, i?: any) => /* @__PURE__ */React.createElement("mesh", {
      key: i,
      position: [Math.sin(i * 2.4) * 0.35, (0, esm.interpolate)((f * 0.025 + i / 5) % 1, [0, 1], [4.3, cao + 0.15]), Math.cos(i * 2.4) * 0.35]
    }, /* @__PURE__ */React.createElement("sphereGeometry", {
      args: [0.07, 12, 10]
    }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
      color: bang.nhan
    }))), /* @__PURE__ */React.createElement(NhanChu3D, {
      chu: p.nhan,
      vt: [0, 3.95, 0.3],
      cao: 0.27,
      mau: bang.den
    }));
  }
};
