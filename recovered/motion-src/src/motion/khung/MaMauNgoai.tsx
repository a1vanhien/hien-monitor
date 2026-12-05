function MaMauNgoai({
  raw,
  pc,
  moc,
  id
}: any) {
  const k = (0, react.useMemo)(() => docKeHoachMaMau(raw.maMauNgoai, moc.cau.map((c2?: any) => c2.loi), id), [raw, moc, id]);
  const ds = (0, react.useMemo)(() => dongThoiGian(pc, moc), [pc, moc]),
    frame = (0, esm.useCurrentFrame)(),
    {
      rong,
      cao,
      ngang
    }: any = useKhungMotion();
  const c = ds.find((c2?: any) => frame >= c2.tu && frame < c2.den) ?? ds[ds.length - 1],
    d = k.canh[c.chiSo].noiDung,
    m = timMauMaNgoai(id);
  const Component = m.slug === "progress-steps" ? ProgressSteps : m.slug === "line-chart" ? LineChart : QuoteCard;
  const hThietKe = ngang ? 540 : m.slug === "progress-steps" ? 1200 : m.slug === "line-chart" ? 1e3 : 1e3;
  const scale = Math.min(rong * 0.94 / 960, (cao - (ngang ? 180 : 460)) / hThietKe),
    w = 960 * scale,
    h = hThietKe * scale;
  return /* @__PURE__ */React.createElement(esm.AbsoluteFill, {
    style: {
      background: "#111827",
      fontFamily: "BVP, sans-serif"
    }
  }, m.slug === "quote-card" && /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      left: "7%",
      right: "7%",
      top: ngang ? 40 : 110,
      color: "#eaf0fc",
      fontWeight: 800,
      fontSize: ngang ? 42 : 48,
      lineHeight: 1.25,
      overflowWrap: "anywhere",
      textWrap: "balance"
    }
  }, String(raw.tieuDe ?? "")), /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      width: w,
      height: h,
      left: (rong - w) / 2,
      top: (cao - h) / 2 - (ngang ? 0 : 50),
      overflow: "hidden",
      borderRadius: 24
    }
  }, /* @__PURE__ */React.createElement(esm.Sequence, {
    from: c.tu,
    durationInFrames: c.den - c.tu,
    layout: "none"
  }, /* @__PURE__ */React.createElement("div", {
    style: {
      width: 960,
      height: hThietKe,
      transform: `scale(${scale})`,
      transformOrigin: "0 0"
    }
  }, /* @__PURE__ */React.createElement(Component, {
    noiDung: d
  })))), /* @__PURE__ */React.createElement(PhuDe, {
    pc,
    moc,
    bang: bangCho("xanh"),
    phongCach: {
      nen: "#111827",
      chu: "#f2f5ff",
      nhan: "#76b5ff"
    }
  }));
}
