import { PHONG, VAT_LIEU_TU_DUNG } from "../../shared/motion/khoa";
import { vatLieuTuDung } from "../nguyen-lieu/vat-lieu-tu-dung";
import { trangThaiKhiCau } from "../../shared/motion/khi-cau-tu-dung";
import { MayQuay } from "../khung/chung3d";
import { useKhungMotion } from "../khung/khung-hinh";
import { createElement, useMemo } from "react";
import { LatheGeometry, Quaternion, SplineCurve, Vector2, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const duongMem = (ds?: any) => new SplineCurve(ds.map((v?: any) => new Vector2(...v))).getPoints(80).map((v?: any) => new Vector2(Math.max(1e-3, v.x), v.y));
function Day({
  a,
  b,
  r = 0.014,
  mau = VAT_LIEU_TU_DUNG.nep
}: any) {
  const tu = new Vector3(...a),
    den = new Vector3(...b),
    v = den.clone().sub(tu);
  return /* @__PURE__ */createElement("mesh", {
    position: tu.add(den).multiplyScalar(0.5),
    quaternion: new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), v.clone().normalize()),
    castShadow: true
  }, /* @__PURE__ */createElement("cylinderGeometry", {
    args: [r, r, v.length(), 8]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    color: mau,
    roughness: 0.9
  }));
}
function Go({
  p,
  kt,
  map = false
}: any) {
  const geo = useMemo(() => new RoundedBoxGeometry(...kt, 2, 0.035), [kt[0], kt[1], kt[2]]);
  return /* @__PURE__ */createElement("mesh", {
    position: p,
    geometry: geo,
    castShadow: true,
    receiveShadow: true
  }, /* @__PURE__ */createElement("meshStandardMaterial", {
    map: map ? vatLieuTuDung("go") : void 0,
    color: map ? "white" : VAT_LIEU_TU_DUNG.goSang,
    roughness: 0.67
  }));
}
function Gio() {
  const dan = vatLieuTuDung("dan");
  return /* @__PURE__ */createElement("group", null, /* @__PURE__ */createElement(Go, {
    p: [0, 1.04, 0],
    kt: [2.2, 0.15, 1.32],
    map: true
  }), [-1, 1].map((b?: any) => /* @__PURE__ */createElement("group", {
    key: b
  }, /* @__PURE__ */createElement("mesh", {
    position: [0, 1.49, b * 0.65],
    castShadow: true,
    receiveShadow: true
  }, /* @__PURE__ */createElement("boxGeometry", {
    args: [2.12, 0.8, 0.065]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    map: dan,
    roughness: 0.91
  })), /* @__PURE__ */createElement("mesh", {
    position: [b * 1.07, 1.49, 0],
    castShadow: true,
    receiveShadow: true
  }, /* @__PURE__ */createElement("boxGeometry", {
    args: [0.065, 0.8, 1.3]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    map: dan,
    roughness: 0.91
  })), /* @__PURE__ */createElement(Go, {
    p: [0, 1.96, b * 0.66],
    kt: [2.3, 0.12, 0.13]
  }), /* @__PURE__ */createElement(Go, {
    p: [b * 1.09, 1.96, 0],
    kt: [0.13, 0.12, 1.35]
  }), [-1, 1].map((z?: any) => /* @__PURE__ */createElement("group", {
    key: z
  }, /* @__PURE__ */createElement(Go, {
    p: [b * 1.06, 1.5, z * 0.62],
    kt: [0.1, 0.98, 0.1],
    map: true
  }), /* @__PURE__ */createElement(Day, {
    a: [b * 0.96, 1.98, z * 0.56],
    b: [b * 0.21, 3.5, z * 0.16],
    r: 0.022
  }))))), /* @__PURE__ */createElement("mesh", {
    position: [0, 2.92, 0],
    rotation: [Math.PI / 2, 0, 0]
  }, /* @__PURE__ */createElement("torusGeometry", {
    args: [0.25, 0.027, 8, 28]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    color: VAT_LIEU_TU_DUNG.dong,
    metalness: 0.75,
    roughness: 0.32
  })), /* @__PURE__ */createElement("mesh", {
    position: [0, 2.88, 0]
  }, /* @__PURE__ */createElement("cylinderGeometry", {
    args: [0.12, 0.17, 0.22, 20]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    color: VAT_LIEU_TU_DUNG.thep,
    metalness: 0.55,
    roughness: 0.38
  })));
}
function Bao({
  x,
  y,
  quay
}: any) {
  const geo = useMemo(() => new LatheGeometry(duongMem([[0.01, 0], [0.23, 0.04], [0.31, 0.22], [0.29, 0.43], [0.15, 0.61], [0.09, 0.65], [0.13, 0.7], [0.01, 0.72]]), 32), []);
  return /* @__PURE__ */createElement("group", {
    position: [x, y, 0.88],
    rotation: [0, 0, quay]
  }, /* @__PURE__ */createElement("mesh", {
    geometry: geo,
    castShadow: true,
    receiveShadow: true
  }, /* @__PURE__ */createElement("meshStandardMaterial", {
    map: vatLieuTuDung("vai"),
    roughness: 0.96
  })), /* @__PURE__ */createElement("mesh", {
    position: [0, 0.65, 0],
    rotation: [Math.PI / 2, 0, 0]
  }, /* @__PURE__ */createElement("torusGeometry", {
    args: [0.1, 0.019, 6, 20]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    color: VAT_LIEU_TU_DUNG.nep,
    roughness: 1
  })), /* @__PURE__ */createElement("mesh", {
    position: [0, 0.43, 0.282],
    rotation: [-0.12, 0, 0.05]
  }, /* @__PURE__ */createElement("boxGeometry", {
    args: [0.16, 0.2, 8e-3]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    color: VAT_LIEU_TU_DUNG.trangVai,
    roughness: 0.9
  })), /* @__PURE__ */createElement(Day, {
    a: [0, 0.65, 0],
    b: [0.08, 0.54, 0.08],
    r: 9e-3
  }));
}
export function KhiCauTuDung({
  p,
  f,
  d,
  fps,
  chieu
}: any) {
  const s = trangThaiKhiCau(p, f, d, fps);
  const cacManh = useMemo(() => {
    const diem = duongMem([[0.28, 0], [0.42, 0.35], [0.9, 0.92], [1.39, 1.7], [1.49, 2.38], [1.26, 3.03], [0.72, 3.55], [1e-3, 3.78]]);
    return Array.from({
      length: 16
    }, (_?: any, i?: any) => new LatheGeometry(diem, 12, i * Math.PI / 8, Math.PI / 8 - 1e-3));
  }, []);
  const e = s.t * s.t * (3 - 2 * s.t),
    g = (-0.22 + e * 0.4) * chieu;
  return /* @__PURE__ */createElement("group", null, /* @__PURE__ */createElement("color", {
    attach: "background",
    args: [VAT_LIEU_TU_DUNG.nen]
  }), /* @__PURE__ */createElement("fog", {
    attach: "fog",
    args: [VAT_LIEU_TU_DUNG.nen, 15, 45]
  }), /* @__PURE__ */createElement(MayQuay, {
    pos: [Math.sin(g) * 10.7, 5.4 + s.cao * 0.55, Math.cos(g) * 10.7],
    nhin: [0, 3.65 + s.cao * 0.55, 0]
  }), /* @__PURE__ */createElement("hemisphereLight", {
    args: [VAT_LIEU_TU_DUNG.trangVai, VAT_LIEU_TU_DUNG.san, 0.8]
  }), /* @__PURE__ */createElement("directionalLight", {
    position: [-3, 8, 5],
    color: VAT_LIEU_TU_DUNG.trangVai,
    intensity: 2.2,
    castShadow: true,
    "shadow-mapSize-width": 1024,
    "shadow-mapSize-height": 1024,
    "shadow-camera-left": -6,
    "shadow-camera-right": 6,
    "shadow-camera-top": 11,
    "shadow-camera-bottom": -3,
    "shadow-normalBias": 0.025
  }), /* @__PURE__ */createElement("directionalLight", {
    position: [4, 5, -3],
    color: VAT_LIEU_TU_DUNG.xanhVai,
    intensity: 1.9
  }), /* @__PURE__ */createElement("directionalLight", {
    position: [1, 3, 6],
    color: VAT_LIEU_TU_DUNG.trangVai,
    intensity: 0.5
  }), /* @__PURE__ */createElement("mesh", {
    rotation: [-Math.PI / 2, 0, 0],
    receiveShadow: true
  }, /* @__PURE__ */createElement("planeGeometry", {
    args: [100, 100]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    color: VAT_LIEU_TU_DUNG.san,
    roughness: 0.73,
    metalness: 0.08
  })), /* @__PURE__ */createElement("mesh", {
    position: [0, -0.055, 0],
    receiveShadow: true
  }, /* @__PURE__ */createElement("cylinderGeometry", {
    args: [2.35, 2.4, 0.1, 72]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    color: VAT_LIEU_TU_DUNG.thep,
    metalness: 0.3,
    roughness: 0.54
  })), /* @__PURE__ */createElement("group", {
    position: [0, s.cao, 0],
    rotation: [0, 0, Math.sin(f / fps * 0.8) * 6e-3]
  }, /* @__PURE__ */createElement(Gio, null), /* @__PURE__ */createElement("group", {
    position: [0, 3.48, 0]
  }, cacManh.map((geometry?: any, i?: any) => /* @__PURE__ */createElement("mesh", {
    key: i,
    geometry,
    castShadow: true,
    receiveShadow: true
  }, /* @__PURE__ */createElement("meshStandardMaterial", {
    map: vatLieuTuDung("vai-trang"),
    color: i % 4 < 2 ? VAT_LIEU_TU_DUNG.trangVai : VAT_LIEU_TU_DUNG.xanhVai,
    roughness: 0.88,
    metalness: 0
  }))), [-1, 1].flatMap((x?: any) => [-1, 1].map((z?: any) => /* @__PURE__ */createElement(Day, {
    key: `${x}-${z}`,
    a: [x * 0.22, 0.04, z * 0.17],
    b: [x * 0.75, 1, z * 0.52],
    r: 0.012
  })))), s.tui.map((t?: any) => !t.daTha && /* @__PURE__ */createElement(Day, {
    key: t.i,
    a: [t.x, 1.94, 0.68],
    b: [t.x, 1.67, 0.88],
    r: 0.012
  }))), s.tui.map((t?: any) => /* @__PURE__ */createElement(Bao, {
    key: t.i,
    x: t.x,
    y: t.y,
    quay: t.quay
  })));
}
export function ChuKhiCauTuDung({
  p,
  f,
  d,
  fps,
  bang
}: any) {
  const s = trangThaiKhiCau(p, f, d, fps);
  const {
    ngang
  }: any = useKhungMotion();
  const nhan = s.taiCon === p.tai ? "G\xC1NH N\u1EB6NG \u0110ANG GI\u1EEE" : s.taiCon ? "BU\xD4NG T\u1EEANG PH\u1EA6N" : "NH\u1EB8 G\xC1NH \u0110\u1EC2 TI\u1EBEN L\xCAN";
  return /* @__PURE__ */createElement("div", {
    style: {
      position: "absolute",
      top: ngang ? 460 : 1660,
      left: ngang ? 110 : 76,
      width: ngang ? 450 : 928,
      fontFamily: PHONG.dam,
      color: bang.den
    }
  }, ngang && /* @__PURE__ */createElement("div", {
    style: {
      fontSize: 34,
      lineHeight: 1.2,
      marginBottom: 24
    }
  }, p.nhan), /* @__PURE__ */createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      fontSize: 23,
      letterSpacing: 2
    }
  }, /* @__PURE__ */createElement("span", {
    style: {
      width: 7,
      height: 46,
      background: bang.nhan,
      borderRadius: 2
    }
  }), nhan), /* @__PURE__ */createElement("div", {
    style: {
      paddingLeft: 23,
      marginTop: 10,
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, Array.from({
    length: p.tai
  }, (_?: any, i?: any) => /* @__PURE__ */createElement("span", {
    key: i,
    style: {
      width: 36,
      height: 5,
      borderRadius: 3,
      background: s.tui[i].daTha ? "rgba(255,255,255,.18)" : bang.nhan
    }
  })), /* @__PURE__ */createElement("span", {
    style: {
      marginLeft: 7,
      fontSize: 20,
      opacity: 0.7
    }
  }, s.taiCon, " t\xFAi c\xF2n treo"), !ngang && /* @__PURE__ */createElement("span", {
    style: {
      marginLeft: 12,
      fontSize: 20,
      opacity: 0.7
    }
  }, p.nhan)));
}
