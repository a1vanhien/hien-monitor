function PhongCachDacBiet({
  data,
  pc,
  moc,
  mau,
  tieuDeDayDu
}: any) {
  const f = (0, esm.useCurrentFrame)(),
    {
      rong: w,
      cao: h,
      ngang
    }: any = useKhungMotion(),
    ds = (0, react.useMemo)(() => dongThoiGian(pc, moc), [pc, moc]),
    hinh = (0, react.useMemo)(() => duLieuPhongCachDacBiet(data, mau), [data, mau]);
  const i = ds.findIndex((c?: any) => f >= c.tu && f < c.den),
    chiSo = i < 0 ? ds.length - 1 : i,
    pixel = mau.kieu === "diem-anh",
    toi = ["hologram", "hat", "diem-anh", "ascii", "crt", "led", "may"].includes(mau.kieu);
  const chu = typeof tieuDeDayDu === "string" && tieuDeDayDu.trim() ? tieuDeDayDu.replace(/\s+/g, " ").trim().slice(0, 120) : pc.tieuDe,
    font = ngang ? Math.max(38, Math.min(64, 2e3 / Math.max(22, chu.length))) : Math.max(50, Math.min(68, 2200 / Math.max(22, chu.length)));
  return /* @__PURE__ */React.createElement(esm.AbsoluteFill, {
    style: {
      background: mau.nen
    }
  }, /* @__PURE__ */React.createElement(ThreeCanvas, {
    width: w,
    height: h,
    dpr: pixel ? 0.2 : 1,
    shadows: true,
    camera: {
      fov: 54,
      near: 0.1,
      far: 200,
      position: [7, 5, 12]
    },
    style: {
      position: "absolute",
      inset: 0,
      width: w,
      height: h,
      imageRendering: pixel ? "pixelated" : void 0
    }
  }, /* @__PURE__ */React.createElement(MoiTruong, null), /* @__PURE__ */React.createElement(CanhCode, {
    data: hinh,
    chiSo,
    f: Math.max(0, Math.min(hinh.canh[chiSo].khung.length - 1, f - ds[chiSo].tu)),
    bang: bangCho("luc"),
    phongCachDacBiet: mau
  }), laHauKyDotHai(mau.kieu) && /* @__PURE__ */React.createElement(HauKyPhongCachDotHai, {
    kieu: mau.kieu,
    frame: f,
    tong: Math.ceil(moc.tong * 30),
    nen: mau.nen
  })), mau.kieu === "sa-ban" && /* @__PURE__ */React.createElement(esm.AbsoluteFill, {
    "aria-hidden": true,
    style: {
      backdropFilter: "blur(2px)",
      maskImage: "linear-gradient(black,transparent 28%,transparent 76%,black)",
      pointerEvents: "none"
    }
  }), ["mau-nuoc", "in-luoi", "phu-dieu"].includes(mau.kieu) && /* @__PURE__ */React.createElement(esm.AbsoluteFill, {
    "aria-hidden": true,
    style: {
      opacity: 0.09,
      mixBlendMode: "multiply",
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")`,
      pointerEvents: "none"
    }
  }), /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      left: w * 0.05,
      right: w * 0.05,
      top: h * 0.045,
      color: mau.muc,
      fontFamily: "InterMotion",
      borderTop: `${mau.kieu === "diem-anh" ? 5 : 2}px solid ${mau.nhanMau}`,
      paddingTop: ngang ? 14 : 20
    }
  }, /* @__PURE__ */React.createElement("div", {
    style: {
      fontSize: ngang ? 15 : 20,
      letterSpacing: 3,
      textTransform: "uppercase",
      color: mau.nhanMau
    }
  }, mau.ten), /* @__PURE__ */React.createElement("div", {
    style: {
      fontFamily: ["mau-nuoc", "phu-dieu", "in-luoi"].includes(mau.kieu) ? "Georgia,serif" : "InterMotion",
      fontSize: font,
      lineHeight: 1.18,
      fontWeight: 600,
      marginTop: 9,
      maxWidth: ngang ? "80%" : "100%",
      overflowWrap: "break-word"
    }
  }, chu)), /* @__PURE__ */React.createElement("div", {
    "aria-hidden": true,
    style: {
      position: "absolute",
      left: w * 0.05,
      bottom: h * 0.045,
      color: mau.muc,
      opacity: 0.65,
      fontSize: ngang ? 13 : 17,
      fontFamily: "InterMotion",
      letterSpacing: 2
    }
  }, mau.nhan.toLocaleUpperCase("vi")), /* @__PURE__ */React.createElement(PhuDe, {
    pc,
    moc,
    bang: {
      ...bangCho("luc"),
      nhan: mau.muc,
      toi: mau.nhanMau
    },
    nenCode: toi ? mau.nen : void 0,
    phongCach: {
      nen: mau.nen,
      chu: mau.muc,
      nhan: mau.nhanMau
    }
  }));
}
