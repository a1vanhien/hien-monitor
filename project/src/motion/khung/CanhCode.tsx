import { hinhTheoPhongCach } from "./hinh-phong-cach";
import { giuKhungCoDinhPhongCach, laKieuPhongCachDotHai } from "../../shared/motion/phong-cach-dac-biet-dot-hai";
import { VatPhongCachDotHai } from "./VatPhongCachDotHai";
import { VatPhongCachDacBiet } from "./VatPhongCachDacBiet";
import { laKieuThuCong } from "../../shared/motion/mau-thu-cong";
import { VatThuCong } from "./VatThuCong";
import { vanGiayTuDung, vatLieuTuDung } from "../nguyen-lieu/vat-lieu-tu-dung";
import { useKhungMotion } from "./khung-hinh";
import { baoCanhCode, baoDienBienCode, canMayChuTheCode, canMayCode, mayTrenMatBeCode } from "./can-khung-code";
import { khungHoatHinh } from "../../shared/motion/hoat-hinh";
import { CODE_API } from "../../shared/motion/code-api";
import { GianDen, MayQuay, San } from "./chung3d";
import { SanKhauGuong } from "./SanKhauGuong";
import { Fragment, createElement, useEffect, useMemo } from "react";
import { BackSide, DataTexture, DoubleSide, EdgesGeometry, SRGBColorSpace } from "three";
import { useThree } from "@react-three/fiber";
function Vat({
  v,
  m,
  bang,
  giay = false,
  hoatHinh,
  banVeKyThuat = false,
  phongCachDacBiet,
  frame = 0,
  tam = [0, 0, 0]
}: any) {
  const geo = useMemo(() => hinhTheoPhongCach(m, hoatHinh), [m, hoatHinh]);
  useEffect(() => () => geo.dispose(), [geo]);
  const vien = useMemo(() => banVeKyThuat ? new EdgesGeometry(geo, 38) : null, [geo, banVeKyThuat]);
  useEffect(() => () => vien == null ? void 0 : vien.dispose(), [vien]);
  const mau = m.vatLieu === "toi" ? "#202026" : m.vatLieu === "bac" ? "#c5cedb" : bang.kimLoai;
  const chat = typeof m.vatLieu === "object" ? m.vatLieu : void 0;
  if (phongCachDacBiet && laKieuPhongCachDotHai(phongCachDacBiet.kieu)) return /* @__PURE__ */createElement(VatPhongCachDotHai, {
    geo,
    v,
    mau: (chat == null ? void 0 : chat.mau) ?? mau,
    kieu: phongCachDacBiet.kieu,
    frame
  });
  if (phongCachDacBiet) return /* @__PURE__ */createElement(VatPhongCachDacBiet, {
    geo,
    v,
    mau: (chat == null ? void 0 : chat.mau) ?? mau,
    kieu: phongCachDacBiet.kieu,
    frame,
    tam
  });
  if (laKieuThuCong(hoatHinh)) return /* @__PURE__ */createElement(VatThuCong, {
    geo,
    v,
    mau: (chat == null ? void 0 : chat.mau) ?? mau,
    kieu: hoatHinh
  });
  if (hoatHinh === "hoat-hinh") return /* @__PURE__ */createElement("group", {
    position: v.p,
    rotation: v.r,
    scale: v.s,
    visible: v.o > 1e-3
  }, /* @__PURE__ */createElement("mesh", {
    geometry: geo,
    scale: 1.025
  }, /* @__PURE__ */createElement("meshBasicMaterial", {
    color: "#263544",
    side: BackSide,
    transparent: v.o < 1,
    opacity: v.o
  })), /* @__PURE__ */createElement("mesh", {
    geometry: geo,
    castShadow: true,
    receiveShadow: true
  }, /* @__PURE__ */createElement("meshToonMaterial", {
    color: (chat == null ? void 0 : chat.mau) ?? mau,
    transparent: v.o < 1,
    opacity: v.o,
    side: DoubleSide
  })));
  if (banVeKyThuat) return /* @__PURE__ */createElement("mesh", {
    geometry: geo,
    position: v.p,
    rotation: v.r,
    scale: v.s,
    visible: v.o > 1e-3,
    castShadow: true,
    receiveShadow: true
  }, /* @__PURE__ */createElement("meshPhysicalMaterial", {
    color: (chat == null ? void 0 : chat.mau) ?? mau,
    map: chat && chat.van !== "tron" ? vatLieuTuDung(chat.van, true) : void 0,
    metalness: (chat == null ? void 0 : chat.kimLoai) ?? 0.65,
    roughness: Math.max(0.2, (chat == null ? void 0 : chat.nham) ?? 0.34),
    clearcoat: 0.28,
    clearcoatRoughness: 0.22,
    transparent: v.o < 1,
    opacity: v.o,
    side: DoubleSide
  }), vien && /* @__PURE__ */createElement("lineSegments", {
    geometry: vien
  }, /* @__PURE__ */createElement("lineBasicMaterial", {
    color: "#49453f",
    transparent: true,
    opacity: v.o * 0.15
  })));
  return /* @__PURE__ */createElement("mesh", {
    geometry: geo,
    position: v.p,
    rotation: v.r,
    scale: v.s,
    visible: v.o > 1e-3,
    castShadow: true,
    receiveShadow: true
  }, /* @__PURE__ */createElement("meshStandardMaterial", {
    color: (chat == null ? void 0 : chat.mau) ?? mau,
    map: hoatHinh === "do-choi-go" ? vatLieuTuDung("go", true) : giay ? vanGiayTuDung() : chat && chat.van !== "tron" ? vatLieuTuDung(chat.van, true) : void 0,
    flatShading: hoatHinh === "da-giac" || hoatHinh === "khoi-vuong",
    metalness: giay || hoatHinh ? 0 : (chat == null ? void 0 : chat.kimLoai) ?? (m.vatLieu === "toi" ? 0.35 : 0.85),
    roughness: hoatHinh === "dat-nan" ? 1 : hoatHinh === "do-choi-go" ? 0.86 : giay ? 0.95 : (chat == null ? void 0 : chat.nham) ?? (m.vatLieu === "toi" ? 0.38 : 0.24),
    emissive: m.vatLieu === "sang" ? bang.nhan : bang.toi,
    emissiveIntensity: giay || chat || hoatHinh ? 0 : m.vatLieu === "sang" ? 1.4 : 0.14,
    transparent: v.o < 1,
    opacity: v.o,
    side: DoubleSide
  }));
}
function MayCodeMoi({
  data,
  chiSo,
  may,
  frame,
  vung,
  giuKhung = false,
  beGuong,
  uuTienTieuDiem = true
}: any) {
  var _a;
  const {
    camera
  }: any = useThree();
  const {
    rong,
    cao
  }: any = useKhungMotion();
  const moi = data.phienBanTrinhBay === 2;
  const mt = (_a = data.sanKhau) == null ? void 0 : _a.myThuat;
  const hopCoDinh = useMemo(() => baoCanhCode(data, chiSo, moi, !!mt && uuTienTieuDiem), [data, chiSo, moi, mt, uuTienTieuDiem]);
  const hop = useMemo(() => mt && !giuKhung ? baoDienBienCode(data, chiSo, frame, uuTienTieuDiem) : hopCoDinh, [data, chiSo, frame, mt, hopCoDinh, giuKhung, uuTienTieuDiem]);
  const hopVe = useMemo(() => {
    if (beGuong === void 0) return hop;
    const ra = hop.clone();
    ra.expandByPoint(hop.min.clone().setY(2 * beGuong - hop.max.y));
    return ra;
  }, [hop, beGuong]);
  const {
    viTri,
    nhin
  } = moi ? canMayChuTheCode(hopVe, may, rong, cao, mt == null ? void 0 : mt.boCuc, vung) : canMayCode(hopVe, may, rong, cao);
  if ("fov" in camera) camera.fov = 54;
  camera.position.set(...viTri);
  camera.lookAt(...nhin);
  camera.updateProjectionMatrix();
  return null;
}
function NenCode({
  s
}: any) {
  const tex = useMemo(() => {
    if (!s.myThuat) return null;
    const duLieu = new Uint8Array(256 * 4);
    for (let y = 0; y < 256; y++) {
      for (let c = 0; c < 3; c++) duLieu[y * 4 + c] = Math.round(parseInt(s.myThuat.nenPhu.slice(c * 2 + 1, c * 2 + 3), 16) * (1 - y / 255) + parseInt(s.nen.slice(c * 2 + 1, c * 2 + 3), 16) * y / 255);
      duLieu[y * 4 + 3] = 255;
    }
    const t = new DataTexture(duLieu, 1, 256);
    t.colorSpace = SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [s.nen, s.myThuat]);
  useEffect(() => () => tex == null ? void 0 : tex.dispose(), [tex]);
  return tex ? /* @__PURE__ */createElement("primitive", {
    object: tex,
    attach: "background"
  }) : /* @__PURE__ */createElement("color", {
    attach: "background",
    args: [s.nen]
  });
}
export function CanhCode({
  data,
  chiSo,
  f: frame,
  bang,
  vung,
  giay,
  hoatHinh,
  banVeKyThuat = false,
  phongCachDacBiet,
  giuMay = false
}: any) {
  var _a, _b, _c;
  const f = khungHoatHinh(frame, hoatHinh),
    c = data.canh[chiSo],
    k = c == null ? void 0 : c.khung[f];
  if (![1, CODE_API].includes(data.phienBan) || !k) throw new Error("Thi\u1EBFu khung thi\u1EBFt k\u1EBF m\u1EDBi. Kh\xF4ng thay b\u1EB1ng c\u1EA3nh c\xF3 s\u1EB5n.");
  const s = data.sanKhau;
  const sanY = useMemo(() => banVeKyThuat ? baoCanhCode(data, chiSo, true, true).min.y - 0.04 : 0, [data, chiSo, banVeKyThuat]);
  const hop = useMemo(() => phongCachDacBiet ? baoCanhCode(data, chiSo, true, true) : void 0, [data, chiSo, phongCachDacBiet]);
  const tam = hop ? [(hop.min.x + hop.max.x) / 2, (hop.min.y + hop.max.y) / 2, (hop.min.z + hop.max.z) / 2] : [0, 0, 0];
  const kieu = phongCachDacBiet == null ? void 0 : phongCachDacBiet.kieu;
  const dayBe = useMemo(() => phongCachDacBiet && ["sa-ban", "kinh", "hologram", "guong"].includes(phongCachDacBiet.kieu) ? baoCanhCode(data, chiSo).min.y : 0, [data, chiSo, phongCachDacBiet]);
  const mayVe = phongCachDacBiet && ["sa-ban", "kinh", "hologram", "guong"].includes(phongCachDacBiet.kieu) ? mayTrenMatBeCode(k.mayQuay) : k.mayQuay;
  return /* @__PURE__ */createElement(Fragment, null, s ? /* @__PURE__ */createElement(Fragment, null, /* @__PURE__ */createElement(NenCode, {
    s
  }), /* @__PURE__ */createElement("fog", {
    attach: "fog",
    args: [s.nen, ...(s.myThuat && !s.myThuat.suong ? [1e3, 2e3] : [18, 50])]
  }), !giuMay && /* @__PURE__ */createElement(MayCodeMoi, {
    data,
    chiSo,
    may: mayVe,
    frame: f,
    vung,
    giuKhung: !!phongCachDacBiet && giuKhungCoDinhPhongCach(phongCachDacBiet.kieu),
    beGuong: kieu === "guong" ? dayBe - 0.025 : void 0,
    uuTienTieuDiem: !(phongCachDacBiet && laKieuPhongCachDotHai(phongCachDacBiet.kieu))
  }), /* @__PURE__ */createElement("hemisphereLight", {
    args: [s.denChinh, s.san, ((_a = s.myThuat) == null ? void 0 : _a.denNen) ?? 0.7]
  }), /* @__PURE__ */createElement("directionalLight", {
    position: ((_b = s.myThuat) == null ? void 0 : _b.viTriDen) ?? [-3, 8, 5],
    color: s.denChinh,
    intensity: s.cuongDo,
    castShadow: true,
    "shadow-mapSize-width": 1024,
    "shadow-mapSize-height": 1024,
    "shadow-camera-left": -8,
    "shadow-camera-right": 8,
    "shadow-camera-top": 12,
    "shadow-camera-bottom": -4,
    "shadow-normalBias": 0.025
  }), /* @__PURE__ */createElement("directionalLight", {
    position: [4, 5, -3],
    color: s.denVien,
    intensity: s.cuongDo * 0.7
  }), ((_c = s.myThuat) == null ? void 0 : _c.hienSan) !== false && /* @__PURE__ */createElement("mesh", {
    rotation: [-Math.PI / 2, 0, 0],
    receiveShadow: true
  }, /* @__PURE__ */createElement("planeGeometry", {
    args: [100, 100]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    color: s.san,
    roughness: 0.74,
    metalness: 0.08
  }))) : /* @__PURE__ */createElement(Fragment, null, /* @__PURE__ */createElement(MayQuay, {
    pos: k.mayQuay.viTri,
    nhin: k.mayQuay.nhin
  }), /* @__PURE__ */createElement(San, null), /* @__PURE__ */createElement(GianDen, {
    bang,
    tam: [0, 2, 0]
  })), banVeKyThuat && /* @__PURE__ */createElement(Fragment, null, /* @__PURE__ */createElement("mesh", {
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, sanY, 0],
    receiveShadow: true
  }, /* @__PURE__ */createElement("planeGeometry", {
    args: [150, 150]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    color: "#e8dfcb",
    roughness: 0.9
  })), /* @__PURE__ */createElement("gridHelper", {
    args: [50, 100, "#b6ab97", "#ccc2ad"],
    position: [0, sanY + 0.015, 0]
  })), hop && ["sa-ban", "kinh", "hologram"].includes(kieu ?? "") && /* @__PURE__ */createElement("mesh", {
    position: [tam[0], dayBe - 0.14, tam[2]],
    receiveShadow: true
  }, /* @__PURE__ */createElement("boxGeometry", {
    args: [Math.max(4, hop.max.x - hop.min.x + 0.8), 0.24, Math.max(3, hop.max.z - hop.min.z + 0.8)]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    color: kieu === "hologram" ? "#102d3c" : kieu === "kinh" ? "#ced7ef" : "#d1ddcc",
    roughness: 0.6,
    metalness: 0.1
  })), hop && kieu === "hologram" && /* @__PURE__ */createElement("gridHelper", {
    args: [12, 24, "#317380", "#193e51"],
    position: [tam[0], dayBe - 0.01, tam[2]]
  }), hop && kieu === "phu-dieu" && /* @__PURE__ */createElement("mesh", {
    position: [tam[0], tam[1], hop.min.z * 0.18 - 0.12],
    receiveShadow: true
  }, /* @__PURE__ */createElement("boxGeometry", {
    args: [hop.max.x - hop.min.x + 0.8, hop.max.y - hop.min.y + 0.8, 0.14]
  }), /* @__PURE__ */createElement("meshStandardMaterial", {
    color: "#d7c5a3",
    roughness: 0.85
  })), kieu === "guong" && /* @__PURE__ */createElement(SanKhauGuong, {
    data,
    chiSo
  }), /* @__PURE__ */createElement("group", {
    scale: kieu === "phu-dieu" ? [1, 1, 0.18] : [1, 1, 1]
  }, k.vat.map((v?: any, i?: any) => /* @__PURE__ */createElement(Vat, {
    key: hoatHinh || phongCachDacBiet ? v.ma ?? i : i,
    v,
    m: data.mauVat[v.m],
    bang,
    giay,
    hoatHinh,
    banVeKyThuat,
    phongCachDacBiet,
    frame: f,
    tam
  }))));
}
