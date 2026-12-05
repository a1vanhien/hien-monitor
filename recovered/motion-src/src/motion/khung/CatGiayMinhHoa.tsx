function CatGiayMinhHoa({
  data,
  pc,
  moc
}: any) {
  const f = (0, esm.useCurrentFrame)(),
    {
      rong: w,
      cao: h,
      ngang
    }: any = useKhungMotion();
  const ds = (0, react.useMemo)(() => dongThoiGian(pc, moc), [pc, moc]);
  const cacBien = (0, react.useMemo)(() => {
    kiemDuLieuCatGiay(data);
    return data.mauVat.map(bienGiay);
  }, [data]);
  const cacHop = (0, react.useMemo)(() => hopCacCanhGiay(data, cacBien), [data, cacBien]);
  const nen = mauNenCatGiay(data.sanKhau.nen);
  const cur = Math.max(0, ds.findIndex((c?: any) => f >= c.tu && f < c.den)),
    i = f >= ds[ds.length - 1].den ? ds.length - 1 : cur;
  const ve = (so?: any, khung?: any) => {
    const {
      tiLe,
      tamX,
      tamY
    }: any = khungCanhGiay(cacHop[so], w, h);
    const px = (x?: any) => w / 2 + (x - tamX) * tiLe;
    const py = (y2?: any) => h * 0.44 - (y2 - tamY) * tiLe;
    const c = data.canh[so],
      k = c.khung[Math.max(0, Math.min(c.khung.length - 1, khung))];
    return /* @__PURE__ */React.createElement("g", null, k.vat.map((v?: any) => ({
      v,
      p: chieuGiay(cacBien[v.m], v, data.mauVat[v.m])
    })).sort((a?: any, b?: any) => doSauGiay(a.p) - doSauGiay(b.p)).map(({
      v,
      p
    }: any, j?: any) => {
      const m = data.mauVat[v.m],
        mau = typeof m.vatLieu === "object" ? m.vatLieu.mau : "#263d53";
      let d = p.map((p2?: any, i2?: any) => `${i2 ? "L" : "M"}${px(p2[0]).toFixed(2)},${py(p2[1]).toFixed(2)}`).join(" ") + (m.hinh === "tube" ? "" : "Z");
      if (m.hinh === "torus") d += " " + chieuGiay(vongGiay(Math.max(0, m.thamSo[0] - m.thamSo[1]), Math.max(0, m.thamSo[0] - m.thamSo[1])), v, m).map((p2?: any, i2?: any) => `${i2 ? "L" : "M"}${px(p2[0]).toFixed(2)},${py(p2[1]).toFixed(2)}`).join(" ") + "Z";
      const rong = m.hinh === "tube" ? m.thamSo[0] * 2 * tiLe * Math.max(v.s[0], v.s[1]) : ngang ? 1.3 : 1.7;
      return /* @__PURE__ */React.createElement("g", {
        key: v.ma ?? j,
        opacity: v.o,
        filter: m.hinh === "tube" ? void 0 : "url(#giay-mep)"
      }, m.hinh === "tube" ? /* @__PURE__ */React.createElement("path", {
        d,
        fill: "none",
        stroke: mau,
        strokeWidth: rong,
        strokeLinejoin: "round",
        strokeLinecap: "round"
      }) : /* @__PURE__ */React.createElement("path", {
        d,
        fill: mau,
        fillRule: "evenodd",
        stroke: "#f5e9d0",
        strokeWidth: rong,
        strokeLinejoin: "round"
      }));
    }));
  };
  const lt = f - ds[i].tu,
    noi = 12,
    q = Math.min(1, Math.max(0, lt / noi)),
    y = h * (1 - (1 - (1 - q) ** 3));
  return /* @__PURE__ */React.createElement(esm.AbsoluteFill, {
    "data-mau-cat-giay": CAT_GIAY_API,
    style: {
      background: nen,
      overflow: "hidden"
    }
  }, /* @__PURE__ */React.createElement("svg", {
    width: w,
    height: h,
    viewBox: `0 0 ${w} ${h}`,
    style: {
      position: "absolute",
      inset: 0
    }
  }, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("filter", {
    id: "giay-mep",
    x: "-15%",
    y: "-15%",
    width: "130%",
    height: "130%",
    colorInterpolationFilters: "sRGB"
  }, /* @__PURE__ */React.createElement("feTurbulence", {
    type: "fractalNoise",
    baseFrequency: ".045",
    numOctaves: 2,
    seed: 19,
    result: "hat-mep"
  }), /* @__PURE__ */React.createElement("feDisplacementMap", {
    in: "SourceGraphic",
    in2: "hat-mep",
    scale: ngang ? 2.5 : 3.5,
    xChannelSelector: "R",
    yChannelSelector: "G"
  }), /* @__PURE__ */React.createElement("feDropShadow", {
    dx: "1.1",
    dy: "2.5",
    stdDeviation: "1.4",
    floodColor: "#493f32",
    floodOpacity: ".15"
  })), /* @__PURE__ */React.createElement("filter", {
    id: "giay-hat"
  }, /* @__PURE__ */React.createElement("feTurbulence", {
    type: "fractalNoise",
    baseFrequency: ".7",
    numOctaves: 3,
    seed: 7
  }), /* @__PURE__ */React.createElement("feColorMatrix", {
    type: "saturate",
    values: "0"
  })), /* @__PURE__ */React.createElement("clipPath", {
    id: "giay-noi"
  }, /* @__PURE__ */React.createElement("path", {
    d: `M0 ${y} ${Array.from({
      length: 31
    }, (_?: any, j?: any) => `L${w * j / 30} ${y + Math.sin(j * 2.7) * 3}`).join(" ")} L${w} ${h}L0 ${h}Z`
  }))), i > 0 && q < 1 && ve(i - 1, data.canh[i - 1].khung.length - 1), /* @__PURE__ */React.createElement("g", {
    clipPath: i > 0 && q < 1 ? "url(#giay-noi)" : void 0
  }, /* @__PURE__ */React.createElement("rect", {
    width: w,
    height: h,
    fill: nen
  }), ve(i, f - ds[i].tu)), /* @__PURE__ */React.createElement("rect", {
    width: w,
    height: h,
    filter: "url(#giay-hat)",
    opacity: ".11",
    style: {
      mixBlendMode: "multiply"
    }
  })), /* @__PURE__ */React.createElement(PhuDe, {
    pc,
    moc,
    bang: bangCho("tim"),
    giay: true
  }));
}
