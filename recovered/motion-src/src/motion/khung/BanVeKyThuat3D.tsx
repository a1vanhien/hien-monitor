function BanVeKyThuat3D({
  data,
  pc,
  moc
}: any) {
  const f = (0, esm.useCurrentFrame)(),
    {
      rong: w,
      cao: h,
      ngang
    }: any = useKhungMotion(),
    ds = (0, react.useMemo)(() => dongThoiGian(pc, moc), [pc, moc]),
    hinh = (0, react.useMemo)(() => duLieuBanVe3D(data), [data]);
  const cur = Math.max(0, ds.findIndex((c?: any) => f >= c.tu && f < c.den)),
    i = f >= ds[ds.length - 1].den ? ds.length - 1 : cur;
  return /* @__PURE__ */React.createElement(esm.AbsoluteFill, {
    style: {
      background: "#e8dfcb"
    }
  }, /* @__PURE__ */React.createElement(ThreeCanvas, {
    width: w,
    height: h,
    shadows: true,
    camera: {
      fov: 54,
      near: 0.1,
      far: 200,
      position: [8, 6, 10]
    },
    style: {
      position: "absolute",
      inset: 0
    }
  }, /* @__PURE__ */React.createElement(MoiTruong, null), /* @__PURE__ */React.createElement(CanhCode, {
    data: hinh,
    chiSo: i,
    f: Math.max(0, Math.min(hinh.canh[i].khung.length - 1, f - ds[i].tu)),
    bang: bangCho("vang"),
    banVeKyThuat: true
  })), /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      left: w * 0.045,
      top: h * 0.045,
      color: "#342f2b",
      borderTop: "2px solid #746955",
      paddingTop: 12
    }
  }, /* @__PURE__ */React.createElement("div", {
    style: {
      fontFamily: "InterMotion",
      fontSize: ngang ? 16 : 20,
      letterSpacing: 4
    }
  }, "TUNGDV MOTION \xB7 B\u1ED8 S\u01AFU T\u1EACP"), /* @__PURE__ */React.createElement("div", {
    style: {
      fontFamily: "Georgia,serif",
      fontSize: ngang ? 45 : 52,
      marginTop: 8
    }
  }, pc.tieuDe), /* @__PURE__ */React.createElement("div", {
    style: {
      fontFamily: "InterMotion",
      fontSize: ngang ? 17 : 21,
      letterSpacing: 2,
      marginTop: 8
    }
  }, "B\u1EA2N V\u1EBC K\u1EF8 THU\u1EACT \xB7 M\xD4 H\xCCNH 3D")), /* @__PURE__ */React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: "3%",
      border: "1px solid #95877388",
      pointerEvents: "none"
    }
  }), /* @__PURE__ */React.createElement(PhuDe, {
    pc,
    moc,
    bang: bangCho("vang"),
    netTay: true
  }));
}
