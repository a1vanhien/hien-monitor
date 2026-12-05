const KhungKeChuyen_kep = (x?: any) => Math.max(0, Math.min(1, x));
const trich = (s?: any, n?: any) => {
  const tu = s.trim().split(/\s+/);
  return tu.slice(0, n).join(" ") + (tu.length > n ? "\u2026" : "");
};
function KhungKeChuyen({
  kieu,
  moc,
  nen,
  children,
  khung: khungVe
}: any) {
  const {
    rong: w,
    cao: h,
    ngang
  }: any = useKhungMotion();
  const hienTai = (0, esm.useCurrentFrame)(),
    f = khungVe ?? hienTai,
    {
      fps
    }: any = (0, esm.useVideoConfig)(),
    t = f / fps;
  const chiSo = moc.cau.reduce((gan?: any, c2?: any, n?: any) => t >= c2.batDau ? n : gan, 0);
  const i = chiSo < 0 ? Math.max(0, moc.cau.length - 1) : chiSo;
  const c = moc.cau[i],
    daDoc = c ? KhungKeChuyen_kep((t - c.batDau) / Math.max(0.01, c.ketThuc - c.batDau)) : 0;
  const cum = chiaCumDuPhong((c == null ? void 0 : c.loi) ?? ""),
    tongChu = cum.reduce((n?: any, s?: any) => n + s.length, 0);
  let dem = 0;
  const dangDoc = cum.findIndex((s?: any) => {
    dem += s.length;
    return daDoc < dem / Math.max(1, tongChu);
  });
  const j = dangDoc < 0 ? Math.max(0, cum.length - 1) : dangDoc;
  const v = vungHinhMau(kieu, w, h),
    x = v.trai * w,
    y = v.tren * h,
    rw = (v.phai - v.trai) * w,
    rh = (v.duoi - v.tren) * h;
  const chu = mauChuCode(nen, "#176b71").chu;
  const net = Math.max(2, w / 650),
    co = Math.min(w, h);
  const khung = {
    position: "absolute",
    boxSizing: "border-box"
  };
  const the = {
    ...khung,
    background: "#fffdf8",
    color: "#273942",
    border: `${net}px solid #c8c5b9`,
    borderRadius: co * 0.012,
    padding: co * 0.018,
    boxShadow: `0 ${co * 8e-3}px ${co * 0.022}px #172b3a18`,
    fontFamily: PHONG.dam,
    overflow: "hidden",
    overflowWrap: "anywhere"
  };
  const veHinh = /* @__PURE__ */React.createElement(esm.AbsoluteFill, {
    style: {
      clipPath: ["bang-chuyen", "vong-xoay", "sach-lat"].includes(kieu) ? "inset(25% 2% 18% 2%)" : kieu === "cuon-tranh" ? "inset(24% 0 18.5% 0)" : `inset(${v.tren * 100}% ${(1 - v.phai) * 100}% ${(1 - v.duoi) * 100}% ${v.trai * 100}%)`
    }
  }, children);
  return /* @__PURE__ */React.createElement(esm.AbsoluteFill, {
    "data-khung-ke-chuyen": kieu,
    style: {
      background: nen
    }
  }, kieu === "cat-dan" && /* @__PURE__ */React.createElement("svg", {
    width: w,
    height: h,
    style: khung
  }, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("pattern", {
    id: "cham-tap-chi",
    width: co * 0.018,
    height: co * 0.018,
    patternUnits: "userSpaceOnUse"
  }, /* @__PURE__ */React.createElement("circle", {
    cx: "3",
    cy: "3",
    r: "1.2",
    fill: "#263b43",
    opacity: ".12"
  }))), /* @__PURE__ */React.createElement("path", {
    d: `M${w * 0.06} ${h * 0.27}H${w * 0.94}V${h * 0.79}H${w * 0.06}Z`,
    fill: "url(#cham-tap-chi)"
  }), /* @__PURE__ */React.createElement("ellipse", {
    cx: w * (ngang ? 0.5 : 0.5),
    cy: h * 0.53,
    rx: w * (ngang ? 0.32 : 0.39),
    ry: h * (ngang ? 0.2 : 0.23),
    fill: "#d8a93d",
    opacity: ".30"
  }), ngang && /* @__PURE__ */React.createElement("path", {
    d: `M${w * 0.36} ${h * 0.26}V${h * 0.79}`,
    stroke: "#263b43",
    opacity: ".16",
    strokeWidth: "2"
  }), /* @__PURE__ */React.createElement("path", {
    d: `M${w * 0.08} ${h * 0.245}L${w * 0.35} ${h * 0.235}L${w * 0.35} ${h * 0.258}L${w * 0.08} ${h * 0.268}Z`,
    fill: "#b85c44"
  })), kieu === "chieu-bong" && /* @__PURE__ */React.createElement("svg", {
    width: w,
    height: h,
    style: khung
  }, /* @__PURE__ */React.createElement("path", {
    d: `M0 ${h * 0.61}H${w}V${h * 0.81}H0Z`,
    fill: "#f4c07a",
    opacity: ".055"
  }), /* @__PURE__ */React.createElement("path", {
    d: `M${w * 0.06} ${h * 0.61}H${w * 0.94}`,
    stroke: "#c8e0f4",
    opacity: ".15"
  })), kieu === "kinh-lup" && /* @__PURE__ */React.createElement("svg", {
    "data-to-in-kinh-lup": true,
    width: w,
    height: h,
    style: khung
  }, /* @__PURE__ */React.createElement("rect", {
    x: x - co * 0.012,
    y: y - co * 0.012,
    width: rw + co * 0.024,
    height: rh + co * 0.024,
    fill: "#f7f8f3",
    stroke: "#cdd3cc",
    strokeWidth: net
  }), [0, 1].flatMap((a?: any) => [0, 1].map((b?: any) => {
    const px = a ? x + rw + co * 0.012 : x - co * 0.012,
      py = b ? y + rh + co * 0.012 : y - co * 0.012,
      sx = a ? 1 : -1,
      sy = b ? 1 : -1;
    return /* @__PURE__ */React.createElement("path", {
      key: `${a}${b}`,
      d: `M${px + sx * co * 8e-3},${py}h${sx * co * 0.03}M${px},${py + sy * co * 8e-3}v${sy * co * 0.03}`,
      stroke: "#8d989b",
      strokeWidth: net,
      fill: "none"
    });
  }))), kieu === "truyen-tranh" && /* @__PURE__ */React.createElement("svg", {
    "data-trang-truyen": true,
    width: w,
    height: h,
    style: khung
  }, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("pattern", {
    id: "tram-trang",
    width: co * 0.016,
    height: co * 0.016,
    patternUnits: "userSpaceOnUse"
  }, /* @__PURE__ */React.createElement("circle", {
    cx: co * 4e-3,
    cy: co * 4e-3,
    r: co * 22e-4,
    fill: "#e0582f",
    opacity: ".18"
  }))), /* @__PURE__ */React.createElement("rect", {
    x: w * 0.03,
    y: h * 0.25,
    width: w * 0.94,
    height: h * 0.56,
    fill: "url(#tram-trang)"
  })), kieu === "mua-roi" && /* @__PURE__ */React.createElement("svg", {
    "data-san-khau-mua-roi": true,
    width: w,
    height: h,
    style: khung
  }, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("radialGradient", {
    id: "den-roi-san-khau",
    cx: "50%",
    cy: "35%",
    r: "65%"
  }, /* @__PURE__ */React.createElement("stop", {
    offset: "0",
    stopColor: "#f6d79a",
    stopOpacity: ".24"
  }), /* @__PURE__ */React.createElement("stop", {
    offset: "1",
    stopColor: "#f6d79a",
    stopOpacity: "0"
  }))), /* @__PURE__ */React.createElement("rect", {
    x,
    y,
    width: rw,
    height: rh,
    fill: "url(#den-roi-san-khau)"
  }), /* @__PURE__ */React.createElement("path", {
    d: `M${x} ${(v.duoi - 0.03) * h}H${x + rw}V${v.duoi * h}H${x}Z`,
    fill: "#6b4329"
  }), [0.25, 0.5, 0.75].map((n?: any) => /* @__PURE__ */React.createElement("path", {
    key: n,
    d: `M${x + rw * n} ${(v.duoi - 0.03) * h}V${v.duoi * h}`,
    stroke: "#4f2f1d",
    strokeWidth: net
  })), /* @__PURE__ */React.createElement("path", {
    d: `M${x} ${(v.duoi - 0.03) * h}H${x + rw}`,
    stroke: "#a8754c",
    strokeWidth: net * 1.5
  })), kieu === "ban-ve" && /* @__PURE__ */React.createElement("svg", {
    width: w,
    height: h,
    style: khung
  }, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("pattern", {
    id: "luoi-ban-ve",
    width: co * 0.045,
    height: co * 0.045,
    patternUnits: "userSpaceOnUse"
  }, /* @__PURE__ */React.createElement("path", {
    d: `M${co * 0.045} 0H0V${co * 0.045}`,
    fill: "none",
    stroke: chu,
    strokeOpacity: ".09",
    strokeWidth: net / 2
  }))), /* @__PURE__ */React.createElement("rect", {
    width: w,
    height: h,
    fill: "url(#luoi-ban-ve)"
  })), kieu === "ho-so" && /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement("div", {
    style: {
      ...the,
      left: x - co * 0.015,
      top: y - co * 0.018,
      width: rw + co * 0.03,
      height: rh + co * 0.075,
      transform: "rotate(-.4deg)"
    }
  }), /* @__PURE__ */React.createElement("div", {
    style: {
      ...khung,
      left: x + rw * 0.4,
      top: y - co * 0.026,
      width: rw * 0.2,
      height: co * 0.036,
      background: "#d7b77b",
      opacity: 0.75,
      transform: "rotate(-4deg)"
    }
  }), moc.cau.slice(Math.max(0, i - (ngang ? 2 : 1)), Math.max(1, i)).map((q?: any, n?: any) => /* @__PURE__ */React.createElement("div", {
    key: q.batDau,
    "data-trich-ho-so": true,
    style: {
      ...the,
      left: w * (ngang ? 0.065 : 0.09),
      top: h * (ngang ? 0.3 + n * 0.19 : 0.247),
      width: w * (ngang ? 0.245 : 0.82),
      height: h * (ngang ? 0.145 : 0.077),
      fontSize: co * (ngang ? 0.025 : 0.029),
      lineHeight: 1.4,
      transform: `rotate(${n % 2 ? 1 : -1}deg)`,
      borderLeft: `${co * 7e-3}px solid #ad583d`
    }
  }, trich(q.loi, ngang ? 12 : 10), /* @__PURE__ */React.createElement("span", {
    style: {
      display: "block",
      width: `${100 * KhungKeChuyen_kep((f - ((c == null ? void 0 : c.batDau) ?? 0) * fps) / 18)}%`,
      height: net * 2,
      background: "#c28a38",
      marginTop: co * 0.012
    }
  }))), i > 0 && /* @__PURE__ */React.createElement("svg", {
    width: w,
    height: h,
    style: khung
  }, /* @__PURE__ */React.createElement("path", {
    d: ngang ? `M${w * 0.31},${h * 0.37} Q${w * 0.33},${h * 0.37} ${x},${y + rh * 0.22}` : `M${w * 0.5},${h * 0.325}V${y}`,
    fill: "none",
    stroke: "#ad583d",
    strokeWidth: net * 1.4,
    pathLength: "1",
    strokeDasharray: "1",
    strokeDashoffset: 1 - KhungKeChuyen_kep((t - ((c == null ? void 0 : c.batDau) ?? 0)) * 2)
  }))), kieu === "giao-dien" && /* @__PURE__ */React.createElement("div", {
    style: {
      ...the,
      left: w * 0.065,
      top: h * 0.245,
      width: w * 0.87,
      height: h * 0.55,
      padding: 0
    }
  }, /* @__PURE__ */React.createElement("div", {
    style: {
      height: h * 0.042,
      background: "#e8eeef",
      borderBottom: `${net}px solid #cbd5d7`,
      display: "flex",
      alignItems: "center",
      gap: co * 8e-3,
      paddingLeft: co * 0.02
    }
  }, ["#a6b8be", "#a6b8be", "#176b71"].map((m?: any, n?: any) => /* @__PURE__ */React.createElement("span", {
    key: n,
    style: {
      width: co * 8e-3,
      height: co * 8e-3,
      borderRadius: "50%",
      background: m
    }
  })), /* @__PURE__ */React.createElement("span", {
    style: {
      marginLeft: co * 0.012,
      fontSize: co * 0.019,
      fontWeight: 600
    }
  }, "Ghi ch\xFA"))), veHinh, kieu === "mua-roi" && /* @__PURE__ */React.createElement("svg", {
    "data-man-nhung": true,
    width: w,
    height: h,
    style: {
      ...khung,
      pointerEvents: "none"
    }
  }, [0, 1].map((s?: any) => {
    const mo = 1 - Math.pow(1 - KhungKeChuyen_kep(t / 0.9), 3),
      e = w * (0.27 - (0.27 - 0.085) * mo),
      tr = y,
      da = v.duoi * h,
      cao = da - tr;
    return /* @__PURE__ */React.createElement("g", {
      key: s,
      transform: s ? `translate(${w},0) scale(-1,1)` : void 0
    }, /* @__PURE__ */React.createElement("path", {
      d: `M0 ${tr}H${e}C${e - co * 0.02} ${tr + cao * 0.35} ${e + co * 0.015} ${tr + cao * 0.7} ${e - co * 0.03} ${da}H0Z`,
      fill: "#8e1f2b"
    }), [0.35, 0.65].map((n?: any) => /* @__PURE__ */React.createElement("path", {
      key: n,
      d: `M${e * n} ${tr}C${e * n - co * 0.01} ${tr + cao * 0.4} ${e * n + co * 0.01} ${tr + cao * 0.7} ${e * n - co * 0.012} ${da}`,
      fill: "none",
      stroke: "#5e1119",
      strokeWidth: co * 6e-3,
      opacity: ".6"
    })));
  }), /* @__PURE__ */React.createElement("path", {
    "data-diem-man": true,
    d: `M0 ${y}H${w}V${y + co * 0.022}` + Array.from({
      length: 12
    }, (_?: any, n?: any) => `Q${w * (1 - (n + 0.5) / 12)} ${y + co * 0.05} ${w * (1 - (n + 1) / 12)} ${y + co * 0.022}`).join("") + "Z",
    fill: "#7a1823"
  }), /* @__PURE__ */React.createElement("path", {
    d: `M0 ${y + co * 4e-3}H${w}`,
    stroke: "#d4a55a",
    strokeWidth: co * 3e-3
  })), kieu === "giay-cat" && /* @__PURE__ */React.createElement("svg", {
    "data-lop-giay": true,
    width: w,
    height: h,
    style: {
      ...khung,
      pointerEvents: "none"
    }
  }, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("filter", {
    id: "bong-giay"
  }, /* @__PURE__ */React.createElement("feDropShadow", {
    dx: "0",
    dy: co * 6e-3,
    stdDeviation: co * 8e-3,
    floodOpacity: ".16"
  }))), [0, 1, 2].map((n?: any) => {
    const a = co * (0.016 + n * 0.015),
      lech = Math.sin(t * 0.35) * co * 3e-3 * (3 - n);
    return /* @__PURE__ */React.createElement("path", {
      key: n,
      "data-tang-giay": n,
      fill: ["#d9d2b6", "#e8dfc9", "#f0e9d8"][n],
      fillRule: "evenodd",
      filter: "url(#bong-giay)",
      transform: `translate(${lech},0)`,
      d: `M${w * 0.035} ${h * 0.24}H${w * 0.965}V${h * 0.815}H${w * 0.035}Z M${w * 0.035 + a} ${h * 0.24 + a}V${h * 0.815 - a}H${w * 0.965 - a}V${h * 0.24 + a}Z`
    });
  })), kieu === "phac-thao" && /* @__PURE__ */React.createElement("svg", {
    "data-giay-phac-thao": true,
    width: w,
    height: h,
    style: {
      ...khung,
      pointerEvents: "none"
    }
  }, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("pattern", {
    id: "cham-so-tay",
    width: co * 0.024,
    height: co * 0.024,
    patternUnits: "userSpaceOnUse"
  }, /* @__PURE__ */React.createElement("circle", {
    cx: "2",
    cy: "2",
    r: co * 85e-5,
    fill: "#747c74",
    opacity: ".2"
  }))), /* @__PURE__ */React.createElement("rect", {
    x: w * 0.04,
    y: h * 0.24,
    width: w * 0.92,
    height: h * 0.57,
    rx: co * 0.015,
    fill: "url(#cham-so-tay)"
  }), /* @__PURE__ */React.createElement("path", {
    d: `M${w * 0.07},${h * 0.79}Q${w * 0.4},${h * 0.795} ${w * (0.07 + 0.4 * daDoc)},${h * 0.79}`,
    fill: "none",
    stroke: "#d2b44b",
    strokeOpacity: ".5",
    strokeWidth: co * 7e-3,
    strokeLinecap: "round"
  })), kieu === "ban-ve" && /* @__PURE__ */React.createElement("svg", {
    width: w,
    height: h,
    style: khung,
    fill: "none",
    stroke: chu,
    strokeOpacity: ".4",
    strokeWidth: net
  }, [0, 1].flatMap((a?: any) => [0, 1].map((b?: any) => /* @__PURE__ */React.createElement("path", {
    key: `${a}${b}`,
    d: `M${(a ? v.phai : v.trai) * w},${(b ? v.duoi : v.tren) * h + (b ? -1 : 1) * co * 0.025}V${(b ? v.duoi : v.tren) * h}h${(a ? -1 : 1) * co * 0.025}`
  }))), /* @__PURE__ */React.createElement("path", {
    d: `M${w * 0.065},${h * 0.79}H${w * 0.935}`
  }), /* @__PURE__ */React.createElement("path", {
    d: `M${x + rw * daDoc},${h * 0.786}v${h * 8e-3}`,
    stroke: "#176b71",
    strokeOpacity: "1",
    strokeWidth: net * 3
  })), kieu === "ho-so" && /* @__PURE__ */React.createElement("div", {
    "data-trich-hien-tai": true,
    style: {
      ...khung,
      left: x + co * 0.012,
      top: y + rh + co * 8e-3,
      width: rw - co * 0.024,
      fontFamily: PHONG.dam,
      fontSize: co * 0.025,
      fontWeight: 700,
      color: "#273942",
      lineHeight: 1.3
    }
  }, trich(cum[j] ?? (c == null ? void 0 : c.loi) ?? "", 9)), kieu === "giao-dien" && /* @__PURE__ */React.createElement("div", {
    "data-tai-lieu": true,
    style: {
      ...khung,
      left: w * (ngang ? 0.09 : 0.1),
      top: h * (ngang ? 0.33 : 0.635),
      width: w * (ngang ? 0.32 : 0.8),
      height: h * (ngang ? 0.4 : 0.135),
      overflow: "hidden",
      color: "#273942",
      fontFamily: PHONG.dam,
      fontSize: co * (ngang ? 0.036 : 0.032),
      lineHeight: 1.55
    }
  }, cum.slice(Math.max(0, j - (ngang ? 2 : 1)), j + 1).map((s?: any, n?: any, arr?: any) => /* @__PURE__ */React.createElement("span", {
    key: s + n,
    style: {
      background: n === arr.length - 1 ? "#d7f0e8" : "transparent",
      boxDecorationBreak: "clone",
      borderRadius: co * 4e-3
    }
  }, s, " ")), /* @__PURE__ */React.createElement("span", {
    style: {
      display: "inline-block",
      verticalAlign: "middle",
      height: co * 0.035,
      width: net,
      background: "#176b71",
      opacity: f % 30 < 20 ? 1 : 0.25
    }
  }), /* @__PURE__ */React.createElement("div", {
    style: {
      marginTop: co * 0.025,
      width: `${daDoc * 100}%`,
      height: net * 2,
      background: "#176b71"
    }
  })));
}
