import { MAU_CHU_CO_SAN } from "../../shared/motion/mau-chu";
import { xepDongChu } from "./VeChuTheoMau";
import { PHONG_CHU_MOTION } from "../../shared/motion/chu";
import { useKhungMotion } from "./khung-hinh";
import { nhipBienTap } from "../../shared/motion/nhip-bien-tap";
import { timMauBienTap } from "../../shared/motion/mau-bien-tap";
import { vungHinhMau } from "../../shared/motion/mau-ke-chuyen";
import { Fragment, createElement, useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
const CanhBienTap_kep = (v?: any) => Math.min(1, Math.max(0, v));
const em = (v?: any) => 1 - (1 - CanhBienTap_kep(v)) ** 3;
const dinhVi = (b?: any) => ({
  position: "absolute",
  left: b.x,
  top: b.y,
  width: b.w,
  height: b.h,
  boxSizing: "border-box"
});
function ChuBienTap({
  loi,
  hop,
  co,
  mau = "#25394a",
  style = {}
}: any) {
  const k = MAU_CHU_CO_SAN[0].mau.tieuDe;
  const fit = useMemo(() => xepDongChu(loi, {
    ...k,
    phong: "dam",
    gianChu: 0
  }, co, hop.w, hop.h), [loi, co, hop.w, hop.h, k]);
  return /* @__PURE__ */createElement("div", {
    "data-loi-bien-tap": true,
    style: {
      ...dinhVi(hop),
      fontFamily: PHONG_CHU_MOTION.dam,
      fontSize: fit.co,
      lineHeight: 1.4,
      color: mau,
      fontWeight: 800,
      whiteSpace: "pre-wrap",
      ...style
    }
  }, fit.dong.join("\n"));
}
export function CanhBienTap({
  kieu,
  moc,
  ds,
  nen,
  ve,
  khung
}: any) {
  const {
      rong: w,
      cao: h
    }: any = useKhungMotion(),
    hienTai = useCurrentFrame(),
    {
      fps
    }: any = useVideoConfig();
  return /* @__PURE__ */createElement(NoiDungBienTap, {
    kieu,
    moc,
    ds,
    nen,
    ve,
    w,
    h,
    f: khung ?? hienTai,
    fps
  });
}
function NoiDungBienTap({
  kieu,
  moc,
  ds,
  nen,
  ve,
  w,
  h,
  f,
  fps
}: any) {
  var _a, _b, _c, _d, _e, _f, _g;
  const ngang = w > h,
    co = Math.min(w, h);
  const n = nhipBienTap(moc, f, fps),
    m = timMauBienTap(kieu);
  const nhan = (m == null ? void 0 : m.mauNhan) ?? "#ba492d",
    v = vungHinhMau(kieu, w, h);
  const hop = (x?: any, y?: any, r?: any, c?: any) => ({
    x: x * w,
    y: y * h,
    w: r * w,
    h: c * h
  });
  const hinh = (b?: any, frame: any = f, style: any = {}) => {
    const cau = nhipBienTap(moc, frame, fps).i;
    const c = ds.find((c2?: any) => cau >= c2.tuCau && cau <= c2.denCau) ?? ds.find((c2?: any) => frame >= c2.tu && frame < c2.den) ?? ds[ds.length - 1];
    if (!c) return null;
    const s = Math.min(b.w / (w * (v.phai - v.trai)), b.h / (h * (v.duoi - v.tren)));
    return /* @__PURE__ */createElement("div", {
      "data-hinh-bien-tap": true,
      "data-canh-bien-tap": c.chiSo,
      "data-khung-bien-tap": frame,
      style: {
        ...dinhVi(b),
        overflow: "hidden",
        ...style
      }
    }, /* @__PURE__ */createElement("div", {
      style: {
        position: "absolute",
        width: w,
        height: h,
        left: (b.w - w * (v.phai - v.trai) * s) / 2 - w * v.trai * s,
        top: (b.h - h * (v.duoi - v.tren) * s) / 2 - h * v.tren * s,
        transform: `scale(${s})`,
        transformOrigin: "top left"
      }
    }, ve(c, Math.max(c.tu, Math.min(c.den - 1, frame)))));
  };
  const chu = (loi?: any, b?: any, c: any = co * 0.055, mau: any = "#25394a", style: any = {}) => /* @__PURE__ */createElement(ChuBienTap, {
    loi,
    hop: b,
    co: c,
    mau,
    style
  });
  let noiDung;
  if (kieu === "chu-nhip") {
    const ben = n.i % 2 === 0,
      dx = (1 - em(n.vao)) * co * 0.04;
    const bChu = ngang ? hop(ben ? 0.065 : 0.535, 0.3, 0.4, 0.36) : hop(0.08, 0.275, 0.84, 0.22);
    const bHinh = ngang ? hop(ben ? 0.54 : 0.055, 0.31, 0.4, 0.43) : hop(0.12, 0.51, 0.76, 0.26);
    noiDung = /* @__PURE__ */createElement(Fragment, null, /* @__PURE__ */createElement("div", {
      style: {
        ...dinhVi(ngang ? hop(ben ? 0.52 : 0.04, 0.285, 0.44, 0.49) : hop(0.055, 0.495, 0.89, 0.3)),
        borderRadius: co * 0.045,
        background: "#e5dacb"
      }
    }), hinh(bHinh), n.j > 0 && chu(n.cum[n.j - 1], ngang ? hop(bChu.x / w, 0.24, 0.38, 0.05) : hop(0.08, 0.245, 0.84, 0.035), co * 0.022, "#80614c"), chu(n.loi, bChu, co * (ngang ? 0.08 : 0.074), nhan, {
      transform: `translateY(${dx}px)`,
      opacity: 0.35 + 0.65 * em(n.vao)
    }), /* @__PURE__ */createElement("div", {
      style: {
        ...dinhVi(hop(0.08, 0.788, 0.84, 3e-3)),
        background: "#d7c7b5"
      }
    }, /* @__PURE__ */createElement("div", {
      style: {
        width: `${n.p * 100}%`,
        height: "100%",
        background: nhan
      }
    })));
  } else if (kieu === "trang-bao") {
    const vao = n.i ? em((f - (((_a = n.c) == null ? void 0 : _a.batDau) ?? 0) * fps) / 12) : 1;
    noiDung = /* @__PURE__ */createElement("div", {
      style: {
        ...dinhVi(hop(0.055, 0.24, 0.89, 0.57)),
        background: "#fffaf0",
        borderTop: `${co * 6e-3}px solid #283a41`,
        borderBottom: `${co * 2e-3}px solid #283a41`,
        transform: `translateX(${(1 - vao) * w * 0.025}px)`,
        opacity: 0.6 + 0.4 * vao
      }
    }, /* @__PURE__ */createElement("div", {
      style: {
        position: "absolute",
        inset: co * 0.018,
        border: `${co * 1e-3}px solid #b2aa96`,
        pointerEvents: "none"
      }
    }), chu(n.loi, {
      x: w * 0.025,
      y: h * 0.02,
      w: w * 0.82,
      h: h * 0.125
    }, co * (ngang ? 0.062 : 0.05), nhan), hinh({
      x: w * 0.028,
      y: h * 0.17,
      w: w * (ngang ? 0.55 : 0.52),
      h: h * 0.34
    }), /* @__PURE__ */createElement("div", {
      style: {
        ...dinhVi({
          x: w * (ngang ? 0.6 : 0.59),
          y: h * 0.17,
          w: w * 1e-3,
          h: h * 0.34
        }),
        background: "#b2aa96"
      }
    }), chu(((_b = moc.cau[Math.max(0, n.i - 1)]) == null ? void 0 : _b.loi) ?? "", {
      x: w * (ngang ? 0.63 : 0.62),
      y: h * 0.18,
      w: w * (ngang ? 0.215 : 0.215),
      h: h * 0.31
    }, co * 0.032, "#5a5c55"));
  } else if (kieu === "tim-kiem") {
    const mo = em(n.p / 0.35),
      b = hop(0.075, 0.36, 0.85, 0.4);
    noiDung = /* @__PURE__ */createElement(Fragment, null, /* @__PURE__ */createElement("div", {
      style: {
        ...dinhVi(hop(0.075, 0.25, 0.85, 0.095)),
        borderRadius: co * 0.022,
        background: "#ffffff",
        boxShadow: `0 ${co * 5e-3}px ${co * 0.025}px #214e4120`,
        border: `${co * 2e-3}px solid #b5cfc5`
      }
    }), /* @__PURE__ */createElement("svg", {
      width: w,
      height: h,
      style: {
        position: "absolute"
      }
    }, /* @__PURE__ */createElement("circle", {
      cx: w * 0.113,
      cy: h * 0.29,
      r: co * 0.013,
      fill: "none",
      stroke: nhan,
      strokeWidth: co * 3e-3
    }), /* @__PURE__ */createElement("path", {
      d: `M${w * 0.113 + co * 0.01} ${h * 0.29 + co * 0.01}l${co * 0.014} ${co * 0.014}`,
      stroke: nhan,
      strokeWidth: co * 3e-3
    })), chu(n.loi, hop(0.16, 0.265, 0.7, 0.065), co * 0.034, "#254e45", {
      clipPath: `inset(0 ${100 * (1 - em(n.p / 0.18))}% 0 0)`
    }), hinh(b, f, {
      borderRadius: co * 0.025
    }), /* @__PURE__ */createElement("div", {
      "data-man-he-lo": true,
      style: {
        ...dinhVi(b),
        background: nen,
        clipPath: `inset(${100 * mo}% 0 0 0)`,
        borderBottom: `${co * 3e-3}px solid ${nhan}`
      }
    }), /* @__PURE__ */createElement("div", {
      style: {
        ...dinhVi(hop(0.075, 0.78, 0.85, 6e-3)),
        background: "#ccddd5"
      }
    }, /* @__PURE__ */createElement("div", {
      style: {
        width: `${n.p * 100}%`,
        height: "100%",
        background: nhan
      }
    })));
  } else if (kieu === "quet-truoc-sau") {
    const b = hop(0.07, 0.29, 0.86, 0.4),
      dau = Math.round((((_c = n.c) == null ? void 0 : _c.batDau) ?? 0) * fps),
      q = em(n.p / 0.8);
    noiDung = /* @__PURE__ */createElement(Fragment, null, /* @__PURE__ */createElement("div", {
      style: {
        ...dinhVi(hop(0.055, 0.265, 0.89, 0.52)),
        background: "#f7f9fd",
        border: `${co * 2e-3}px solid #b7c6db`,
        borderRadius: co * 0.018
      }
    }), hinh(b, dau, {
      filter: "saturate(.25)"
    }), hinh(b, f, {
      clipPath: `inset(0 ${100 * (1 - q)}% 0 0)`
    }), /* @__PURE__ */createElement("div", {
      "data-vach-quet": true,
      style: {
        position: "absolute",
        left: b.x + b.w * q,
        top: b.y,
        height: b.h,
        width: co * 3e-3,
        background: nhan
      }
    }, /* @__PURE__ */createElement("span", {
      style: {
        position: "absolute",
        top: "44%",
        left: -co * 0.015,
        width: co * 0.033,
        height: co * 0.033,
        borderRadius: "50%",
        background: "#fff",
        border: `${co * 3e-3}px solid ${nhan}`,
        boxSizing: "border-box"
      }
    })), chu(n.loi, hop(0.09, 0.71, 0.82, 0.075), co * 0.037, nhan));
  } else if (kieu === "nhat-ky-anh") {
    const cu = ngang ? hop(0.075, 0.32, 0.3, 0.3) : hop(0.13, 0.265, 0.48, 0.2);
    const dang = ngang ? hop(0.47, 0.29, 0.44, 0.37) : hop(0.12, 0.46, 0.76, 0.25);
    const giay = (b?: any) => /* @__PURE__ */createElement("div", {
      style: {
        position: "absolute",
        left: b.x - co * 0.015,
        top: b.y - co * 0.015,
        width: b.w + co * 0.03,
        height: b.h + co * 0.07,
        background: "#fffdf7",
        boxShadow: `0 ${co * 9e-3}px ${co * 0.027}px #604c3626`
      }
    });
    noiDung = /* @__PURE__ */createElement(Fragment, null, n.i > 0 && /* @__PURE__ */createElement(Fragment, null, giay(cu), hinh(cu, Math.max(0, Math.floor(moc.cau[n.i - 1].ketThuc * fps) - 1), {
      filter: "saturate(.5)",
      transform: "rotate(-3deg)"
    }), chu(moc.cau[n.i - 1].loi, {
      x: cu.x,
      y: cu.y + cu.h + co * 9e-3,
      w: cu.w,
      h: co * 0.047
    }, co * 0.018, "#6b6155")), giay(dang), hinh(dang, f, {
      transform: `rotate(${(1 - em(n.p / 0.25)) * 4}deg)`,
      transformOrigin: "center"
    }), chu(n.loi, ngang ? hop(0.48, 0.695, 0.43, 0.105) : hop(0.13, 0.745, 0.74, 0.06), co * 0.038, "#6b4c3a"), /* @__PURE__ */createElement("svg", {
      width: w,
      height: h,
      style: {
        position: "absolute",
        pointerEvents: "none"
      }
    }, /* @__PURE__ */createElement("path", {
      d: `M${dang.x + dang.w * 0.3} ${dang.y - co * 0.01}h${dang.w * 0.3}`,
      stroke: "#d8b77d",
      strokeWidth: co * 0.02,
      opacity: ".7"
    })));
  } else if (kieu === "dai-phim") {
    const dang = ngang ? hop(0.39, 0.29, 0.54, 0.43) : hop(0.1, 0.43, 0.8, 0.28);
    const film = (b?: any, frame?: any, lon: any = false) => /* @__PURE__ */createElement(Fragment, {
      key: lon ? "dang-ke" : frame
    }, /* @__PURE__ */createElement("div", {
      style: {
        position: "absolute",
        left: b.x - co * 0.015,
        top: b.y - co * 0.027,
        width: b.w + co * 0.03,
        height: b.h + co * 0.054,
        background: lon ? "#35414a" : "#65717a",
        borderRadius: co * 8e-3
      }
    }), hinh(b, frame), /* @__PURE__ */createElement("svg", {
      width: w,
      height: h,
      style: {
        position: "absolute",
        pointerEvents: "none"
      }
    }, Array.from({
      length: Math.max(4, Math.floor(b.w / (co * 0.04)))
    }, (_?: any, i?: any) => /* @__PURE__ */createElement("g", {
      key: i,
      fill: "#d6d7cf"
    }, [-1, 1].map((s?: any) => /* @__PURE__ */createElement("rect", {
      key: s,
      x: b.x + i * co * 0.04,
      y: s < 0 ? b.y - co * 0.02 : b.y + b.h + co * 8e-3,
      width: co * 0.023,
      height: co * 0.01,
      rx: co * 2e-3
    }))))));
    noiDung = /* @__PURE__ */createElement(Fragment, null, moc.cau.slice(Math.max(0, n.i - 2), n.i).map((c?: any, j?: any) => film(ngang ? hop(0.08, 0.28 + j * 0.245, 0.24, 0.19) : hop(0.08 + j * 0.46, 0.265, 0.38, 0.12), Math.floor(c.ketThuc * fps) - 1)), /* @__PURE__ */createElement("div", {
      style: {
        transform: `translateX(${(1 - em(n.p / 0.18)) * co * 0.015}px)`
      }
    }, film(dang, f, true)), chu(n.loi, ngang ? hop(0.4, 0.755, 0.52, 0.065) : hop(0.1, 0.755, 0.8, 0.055), co * 0.036, "#35414a"));
  } else if (kieu === "hai-tuyen") {
    const coCu = n.i > 0,
      ben = n.i % 2 === 0;
    const a = ngang ? hop(0.06, 0.29, 0.42, 0.35) : hop(0.1, 0.27, 0.8, 0.19);
    const b = ngang ? hop(0.52, 0.29, 0.42, 0.35) : hop(0.1, 0.54, 0.8, 0.19);
    const dang = coCu ? ben ? a : b : ngang ? hop(0.15, 0.28, 0.7, 0.4) : hop(0.1, 0.3, 0.8, 0.37),
      cu = ben ? b : a;
    noiDung = /* @__PURE__ */createElement(Fragment, null, coCu && /* @__PURE__ */createElement(Fragment, null, hinh(cu, Math.floor(moc.cau[n.i - 1].ketThuc * fps) - 1, {
      filter: "saturate(.4)",
      borderRadius: co * 0.018
    }), chu(moc.cau[n.i - 1].loi, {
      x: cu.x,
      y: cu.y + cu.h + co * 0.012,
      w: cu.w,
      h: h * (ngang ? 0.11 : 0.055)
    }, co * 0.026, "#61767e")), hinh(dang, f, {
      borderRadius: co * 0.018,
      outline: `${co * 3e-3}px solid ${nhan}`,
      outlineOffset: co * 5e-3
    }), chu(n.loi, {
      x: dang.x,
      y: dang.y + dang.h + co * 0.012,
      w: dang.w,
      h: h * (ngang ? 0.12 : 0.065)
    }, co * 0.035, nhan));
  } else if (kieu === "hanh-trinh") {
    const diem = Array.from({
      length: Math.min(3, n.i + 1)
    }, (_?: any, j?: any) => ({
      x: w * (0.13 + j * 0.37),
      y: h * (j % 2 ? 0.735 : 0.7)
    }));
    const d = diem.map((p?: any, j?: any) => `${j ? "L" : "M"}${p.x} ${p.y}`).join(" ");
    noiDung = /* @__PURE__ */createElement(Fragment, null, /* @__PURE__ */createElement("svg", {
      width: w,
      height: h,
      style: {
        position: "absolute"
      }
    }, /* @__PURE__ */createElement("path", {
      d: `M0 ${h * 0.4}Q${w * 0.18} ${h * 0.16} ${w * 0.45} ${h * 0.4}T${w} ${h * 0.4}V${h * 0.79}H0Z`,
      fill: "#d9e8df",
      opacity: ".6"
    }), /* @__PURE__ */createElement("path", {
      d,
      fill: "none",
      stroke: "#a1bfb7",
      strokeWidth: co * 0.014,
      strokeLinecap: "round"
    }), /* @__PURE__ */createElement("path", {
      d,
      fill: "none",
      stroke: nhan,
      strokeWidth: co * 4e-3,
      strokeLinecap: "round",
      pathLength: "1",
      strokeDasharray: "1",
      strokeDashoffset: 1 - em(n.p / 0.6)
    }), diem.map((p?: any, j?: any) => /* @__PURE__ */createElement("g", {
      key: j
    }, /* @__PURE__ */createElement("circle", {
      cx: p.x,
      cy: p.y,
      r: co * (j === diem.length - 1 ? 0.015 : 9e-3),
      fill: j === diem.length - 1 ? nhan : "#fffaf0",
      stroke: nhan,
      strokeWidth: co * 3e-3
    }), j === diem.length - 1 && /* @__PURE__ */createElement("circle", {
      cx: p.x,
      cy: p.y,
      r: co * (0.025 + 0.012 * em(n.p / 0.35)),
      fill: "none",
      stroke: nhan,
      opacity: ".4",
      strokeWidth: co * 2e-3
    })))), hinh(ngang ? hop(0.43, 0.28, 0.5, 0.36) : hop(0.1, 0.405, 0.8, 0.25)), chu(n.loi, ngang ? hop(0.07, 0.33, 0.32, 0.24) : hop(0.08, 0.265, 0.84, 0.12), co * (ngang ? 0.055 : 0.045), nhan));
  } else if (kieu === "phong-canh") {
    const b = hop(0.08, 0.28, 0.84, 0.43),
      dau = Math.round((((_d = n.c) == null ? void 0 : _d.batDau) ?? 0) * fps),
      s = 1.1 - 0.1 * em(n.p / 0.6);
    noiDung = /* @__PURE__ */createElement(Fragment, null, n.i > 0 && hinh(b, Math.max(0, dau - 1), {
      filter: "saturate(.5)"
    }), hinh(b, f, {
      clipPath: `circle(${22 + 54 * em(n.p / 0.32)}% at 50% 50%)`,
      transform: `scale(${s})`
    }), /* @__PURE__ */createElement("svg", {
      width: w,
      height: h,
      style: {
        position: "absolute",
        pointerEvents: "none"
      }
    }, [0, 1].flatMap((x?: any) => [0, 1].map((y?: any) => /* @__PURE__ */createElement("path", {
      key: `${x}${y}`,
      d: `M${b.x + x * b.w + (x ? -1 : 1) * co * 0.03} ${b.y + y * b.h}H${b.x + x * b.w}v${(y ? -1 : 1) * co * 0.03}`,
      stroke: nhan,
      strokeWidth: co * 3e-3,
      fill: "none"
    })))), chu(n.loi, hop(0.1, 0.745, 0.8, 0.065), co * 0.036, nhan));
  } else if (kieu === "dung-hinh") {
    const q = n.p < 0.2 ? n.p : n.p < 0.62 ? 0.2 : 0.2 + 0.8 * (n.p - 0.62) / 0.38;
    const frame = Math.round(((((_e = n.c) == null ? void 0 : _e.batDau) ?? 0) + q * ((((_f = n.c) == null ? void 0 : _f.ketThuc) ?? 0) - (((_g = n.c) == null ? void 0 : _g.batDau) ?? 0))) * fps),
      giu = n.p >= 0.2 && n.p < 0.62;
    noiDung = /* @__PURE__ */createElement(Fragment, null, /* @__PURE__ */createElement("div", {
      style: {
        ...dinhVi(hop(0.055, 0.375, 0.89, 0.4)),
        background: "#d8e5eb",
        borderRadius: co * 0.025
      }
    }), hinh(hop(0.075, 0.39, 0.85, 0.36), frame, {
      filter: giu ? "saturate(.35)" : "none"
    }), chu(n.loi, hop(0.08, 0.26, 0.84, 0.105), co * 0.05, nhan, {
      transform: `translateX(${(1 - em(n.p / 0.2)) * co * 0.012}px)`
    }), /* @__PURE__ */createElement("div", {
      "data-dung-hinh": giu ? "giu" : "chay",
      style: {
        ...dinhVi(hop(0.08, 0.365, 0.84, 3e-3)),
        background: "#b7cbd5"
      }
    }, /* @__PURE__ */createElement("div", {
      style: {
        width: `${100 * em((n.p - 0.2) / 0.35)}%`,
        height: "100%",
        background: nhan
      }
    })), giu && /* @__PURE__ */createElement("svg", {
      width: w,
      height: h,
      style: {
        position: "absolute",
        pointerEvents: "none"
      }
    }, /* @__PURE__ */createElement("path", {
      d: `M${w * 0.07} ${h * 0.395}V${h * 0.38}H${w * 0.12}M${w * 0.88} ${h * 0.38}H${w * 0.93}V${h * 0.395}M${w * 0.07} ${h * 0.75}V${h * 0.77}H${w * 0.12}M${w * 0.88} ${h * 0.77}H${w * 0.93}V${h * 0.75}`,
      stroke: nhan,
      strokeWidth: co * 3e-3,
      fill: "none"
    })));
  } else throw new Error("M\u1EABu bi\xEAn t\u1EADp ch\u01B0a c\xF3 b\u1ED9 v\u1EBD: " + kieu);
  return /* @__PURE__ */(createElement as any)(AbsoluteFill, {
    "data-bien-tap": kieu,
    "data-cau-bien-tap": n.i,
    style: {
      background: nen
    }
  }, noiDung);
}
