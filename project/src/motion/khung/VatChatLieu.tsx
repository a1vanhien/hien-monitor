import { coVanThuCong } from "../../shared/motion/mau-thu-cong";
import { vanChatLieu } from "../nguyen-lieu/van-chat-lieu";
import { createElement, useEffect, useMemo } from "react";
import { DoubleSide, EdgesGeometry } from "three";
export function VatChatLieu({
  geo,
  v,
  mau,
  kieu
}: any) {
  const net = kieu === "khung-day" || kieu === "muc-lam",
    lam = kieu === "muc-lam",
    inCham = kieu === "in-cham";
  const canh = useMemo(() => net ? new EdgesGeometry(geo, 0) : null, [geo, net]);
  useEffect(() => () => canh == null ? void 0 : canh.dispose(), [canh]);
  const van = coVanThuCong(kieu) ? vanChatLieu(kieu) : void 0;
  return /* @__PURE__ */createElement("group", {
    position: v.p,
    rotation: v.r,
    scale: v.s,
    visible: v.o > 1e-3
  }, /* @__PURE__ */createElement("mesh", {
    geometry: geo,
    castShadow: !net,
    receiveShadow: true
  }, net ? /* @__PURE__ */createElement("meshBasicMaterial", {
    color: lam ? "#e4eef9" : mau,
    transparent: true,
    opacity: v.o * (lam ? 0.6 : 0.035),
    depthWrite: lam,
    side: DoubleSide
  }) : inCham ? /* @__PURE__ */createElement("meshBasicMaterial", {
    color: mau,
    map: van,
    side: DoubleSide,
    transparent: v.o < 1,
    opacity: v.o
  }) : /* @__PURE__ */createElement("meshPhysicalMaterial", {
    color: mau,
    map: van,
    bumpMap: ["dat-nung", "nut-ban", "may-tre", "gach-kham", "nhom-xuoc"].includes(kieu) ? van : void 0,
    bumpScale: kieu === "nut-ban" ? 0.045 : kieu === "may-tre" ? 0.04 : kieu === "gach-kham" ? 0.018 : 8e-3,
    metalness: kieu === "nhom-xuoc" ? 0.92 : 0,
    roughness: kieu === "nhom-xuoc" ? 0.4 : kieu === "cam-thach" ? 0.3 : kieu === "gach-kham" ? 0.25 : kieu === "cao-su" ? 0.22 : 1,
    clearcoat: kieu === "cam-thach" ? 0.7 : kieu === "gach-kham" ? 0.8 : kieu === "cao-su" ? 1 : 0,
    clearcoatRoughness: 0.15,
    sheen: kieu === "cao-su" ? 0.5 : 0,
    sheenColor: mau,
    side: DoubleSide,
    transparent: v.o < 1,
    opacity: v.o
  })), canh && /* @__PURE__ */createElement("lineSegments", {
    geometry: canh
  }, /* @__PURE__ */createElement("lineBasicMaterial", {
    color: lam ? "#23567f" : mau,
    transparent: v.o < 1,
    opacity: v.o
  })));
}
