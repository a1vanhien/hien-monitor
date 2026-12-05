function NguoiQueNguon({
  nhom,
  cao
}: any) {
  const diem = (ten?: any) => {
    const o = nhom.getObjectByName(ten);
    if (!o) throw Error("Nh\xE2n v\u1EADt ng\u01B0\u1EDDi que thi\u1EBFu kh\u1EDBp ngu\u1ED3n: " + ten);
    return nhom.worldToLocal(o.getWorldPosition(new Vector3()));
  };
  const noi = [["pelvis", "spine_03"], ["spine_03", "neck_01"], ["spine_03", "upperarm_l"], ["spine_03", "upperarm_r"], ["upperarm_l", "lowerarm_l"], ["lowerarm_l", "hand_l"], ["upperarm_r", "lowerarm_r"], ["lowerarm_r", "hand_r"], ["pelvis", "thigh_l"], ["thigh_l", "calf_l"], ["calf_l", "foot_l"], ["foot_l", "ball_l"], ["pelvis", "thigh_r"], ["thigh_r", "calf_r"], ["calf_r", "foot_r"], ["foot_r", "ball_r"]];
  const dau = diem("head"),
    co = cao * 0.073;
  return /* @__PURE__ */React.createElement("group", null, noi.map(([a, b]: any) => {
    const x = diem(a),
      y = diem(b),
      huong = y.clone().sub(x),
      d = huong.length();
    if (d < 1e-4) return null;
    const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), huong.normalize());
    return /* @__PURE__ */React.createElement("mesh", {
      key: a + b,
      position: x.add(y).multiplyScalar(0.5),
      quaternion: q,
      castShadow: true
    }, /* @__PURE__ */React.createElement("cylinderGeometry", {
      args: [cao * 0.012, cao * 0.012, d, 8]
    }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
      color: "#253746",
      roughness: 1
    }));
  }), /* @__PURE__ */React.createElement("group", {
    position: dau
  }, /* @__PURE__ */React.createElement("mesh", {
    castShadow: true
  }, /* @__PURE__ */React.createElement("sphereGeometry", {
    args: [co, 24, 16]
  }), /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: "#fff8e7",
    roughness: 1
  })), [-1, 1].map((n?: any) => /* @__PURE__ */React.createElement("mesh", {
    key: n,
    position: [n * co * 0.32, co * 0.1, co * 0.93]
  }, /* @__PURE__ */React.createElement("sphereGeometry", {
    args: [co * 0.09, 8, 8]
  }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
    color: "#253746"
  }))), /* @__PURE__ */React.createElement("mesh", {
    position: [0, -co * 0.32, co * 0.95]
  }, /* @__PURE__ */React.createElement("boxGeometry", {
    args: [co * 0.42, co * 0.045, co * 0.04]
  }), /* @__PURE__ */React.createElement("meshBasicMaterial", {
    color: "#253746"
  }))));
}
