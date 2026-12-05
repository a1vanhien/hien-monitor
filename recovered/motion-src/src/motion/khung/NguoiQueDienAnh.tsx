function sac(mau?: any, heSo?: any) {
  return "#" + [1, 3, 5].map((i?: any) => Math.round(Math.min(255, parseInt(mau.slice(i, i + 2), 16) * heSo)).toString(16).padStart(2, "0")).join("");
}
function NguoiQueDienAnh({
  data,
  pc,
  moc
}: any) {
  const f = (0, esm.useCurrentFrame)(),
    {
      rong: w,
      cao: h
    }: any = useKhungMotion();
  const ds = (0, react.useMemo)(() => dongThoiGian(pc, moc), [pc, moc]);
  const bien = (0, react.useMemo)(() => {
    kiemDuLieuNguoiQueDienAnh(data);
    return data.mauVat.map(bienGiay);
  }, [data]);
  const hop = (0, react.useMemo)(() => hopCacCanhGiay(data, bien), [data, bien]);
  const quanTrong = (0, react.useMemo)(() => hopCacCanhGiay({
    ...data,
    canh: data.canh.map((c?: any) => ({
      ...c,
      khung: c.khung.map((k?: any) => ({
        ...k,
        vat: k.vat.filter((v?: any) => {
          var _a;
          return !v.trangTri && (!((_a = v.ma) == null ? void 0 : _a.startsWith("dv-")) || v.ma.endsWith("-dau"));
        })
      }))
    }))
  }, bien), [data, bien]);
  const bang = (0, react.useMemo)(() => [...new Set(data.mauVat.map((m?: any) => typeof m.vatLieu === "object" ? m.vatLieu.mau.toLowerCase() : "#19212e"))], [data]);
  let so = ds.findIndex((c?: any) => f >= c.tu && f < c.den);
  if (so < 0) so = f >= ds[ds.length - 1].den ? ds.length - 1 : 0;
  const canh = data.canh[so],
    khung = canh.khung[Math.max(0, Math.min(canh.khung.length - 1, f - ds[so].tu))];
  const fit = khungCanhGiay(hop[so], w, h * 0.95);
  const may = khung.mayQuay;
  const {
    tiLe,
    tamX,
    tamY
  }: any = canKhungDienAnh(fit, quanTrong[so], w, h, may);
  const px = (x?: any) => w / 2 + (x - tamX) * tiLe;
  const py = (y?: any) => h * 0.45 - (y - tamY) * tiLe;
  const lop = khung.vat.map((v?: any) => ({
    v,
    m: data.mauVat[v.m],
    p: chieuGiay(bien[v.m], v, data.mauVat[v.m]),
    z: doSauGiay(chieuGiay(bien[v.m], v, data.mauVat[v.m], false))
  })).sort((a?: any, b?: any) => a.z - b.z);
  const nen = data.sanKhau.nen,
    nenPhu = data.sanKhau.myThuat.nenPhu,
    vien = data.sanKhau.denChinh;
  return /* @__PURE__ */React.createElement(esm.AbsoluteFill, {
    "data-mau-nguoi-que-dien-anh": "1",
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
  }, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("linearGradient", {
    id: "da-nen",
    x2: "0",
    y2: "1"
  }, /* @__PURE__ */React.createElement("stop", {
    stopColor: nen
  }), /* @__PURE__ */React.createElement("stop", {
    offset: "1",
    stopColor: nenPhu
  })), /* @__PURE__ */React.createElement("radialGradient", {
    id: "da-vien-toi"
  }, /* @__PURE__ */React.createElement("stop", {
    offset: ".42",
    stopColor: "#050b18",
    stopOpacity: "0"
  }), /* @__PURE__ */React.createElement("stop", {
    offset: "1",
    stopColor: "#050b18",
    stopOpacity: ".38"
  })), /* @__PURE__ */React.createElement("filter", {
    id: "da-bong",
    x: "-30%",
    y: "-30%",
    width: "160%",
    height: "160%"
  }, /* @__PURE__ */React.createElement("feDropShadow", {
    dx: "0",
    dy: "4",
    stdDeviation: "3",
    floodColor: "#080f1c",
    floodOpacity: ".25"
  })), bang.map((m?: any, i?: any) => /* @__PURE__ */React.createElement("linearGradient", {
    key: m,
    id: `da-mau-${i}`,
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "1"
  }, /* @__PURE__ */React.createElement("stop", {
    stopColor: sac(m, 1.12)
  }), /* @__PURE__ */React.createElement("stop", {
    offset: ".6",
    stopColor: m
  }), /* @__PURE__ */React.createElement("stop", {
    offset: "1",
    stopColor: sac(m, 0.76)
  })))), /* @__PURE__ */React.createElement("rect", {
    width: w,
    height: h,
    fill: "url(#da-nen)"
  }), lop.map(({
    v,
    m,
    p
  }: any, j?: any) => {
    var _a;
    if (v.o <= 1e-3) return null;
    const mau = typeof m.vatLieu === "object" ? m.vatLieu.mau.toLowerCase() : "#19212e";
    const duong = (diem?: any) => diem.map((q?: any, i?: any) => `${i ? "L" : "M"}${px(q[0]).toFixed(2)},${py(q[1]).toFixed(2)}`).join(" ") + (m.hinh === "tube" ? "" : "Z");
    let d = duong(p);
    if (m.hinh === "torus") {
      const r = Math.max(0, m.thamSo[0] - m.thamSo[1]);
      d += " " + duong(chieuGiay(vongGiay(r, r), v, m));
    }
    const tube = m.hinh === "tube",
      nguoi = ((_a = v.ma) == null ? void 0 : _a.startsWith("dv-")) && !v.trangTri;
    const mat = /-(mat-|dong-tu-|may-|mieng)/.test(v.ma ?? "");
    const chi = /-(tay|chan)-/.test(v.ma ?? "");
    const net = tube ? Math.max(0.7, m.thamSo[0] * 2 * tiLe * v.s[1]) : Math.max(0.8, tiLe * (v.trangTri ? 7e-3 : 0.012));
    return /* @__PURE__ */React.createElement("g", {
      key: v.ma ?? j,
      opacity: v.o,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      filter: !v.trangTri && !mat && !tube ? "url(#da-bong)" : void 0
    }, nguoi && !mat && /* @__PURE__ */React.createElement("path", {
      d,
      fill: "none",
      stroke: vien,
      strokeWidth: tube ? net + Math.max(chi ? 3 : 1.4, tiLe * (chi ? 0.045 : 0.018)) : Math.max(chi ? 2.5 : 1.8, tiLe * (chi ? 0.035 : 0.025)),
      opacity: chi ? 0.85 : 0.5
    }), /* @__PURE__ */React.createElement("path", {
      d,
      fill: tube ? "none" : `url(#da-mau-${bang.indexOf(mau)})`,
      fillRule: "evenodd",
      stroke: tube ? mau : mat ? sac(mau, 0.8) : "#14212d",
      strokeWidth: net
    }));
  }), /* @__PURE__ */React.createElement("rect", {
    width: w,
    height: h,
    fill: "url(#da-vien-toi)",
    pointerEvents: "none"
  })), /* @__PURE__ */React.createElement(PhuDe, {
    pc,
    moc,
    bang: bangCho("luc"),
    phongCach: {
      nen: "#101b2b",
      chu: "#fff5de",
      nhan: "#f0cd8d"
    }
  }));
}
