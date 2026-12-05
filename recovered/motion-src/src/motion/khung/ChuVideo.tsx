let phongXong = false;
const huaPhong = Promise.all([new FontFace("InterMotion", `url('${(0, esm.staticFile)("InterDisplay-Medium.otf")}')`, {
  weight: "500"
}).load(), new FontFace("InterMotion", `url('${(0, esm.staticFile)("InterDisplay-Regular.otf")}')`, {
  weight: "400"
}).load(), new FontFace(PHONG.dam, `url('${(0, esm.staticFile)("BeVietnamPro-Black.ttf")}')`).load(), new FontFace(PHONG.so, `url('${(0, esm.staticFile)("Anton-Regular.ttf")}')`).load(), new FontFace("BangersVN", `url('${(0, esm.staticFile)("Bangers-Regular.ttf")}')`).load()]).then((fs?: any) => {
  fs.forEach((f?: any) => document.fonts.add(f));
  phongXong = true;
});
function usePhong() {
  const [xong, setXong]: any = (0, react.useState)(phongXong);
  const [cho]: any = (0, react.useState)(() => phongXong ? null : (0, esm.delayRender)("phong-chu"));
  (0, react.useEffect)(() => {
    if (cho === null) return;
    huaPhong.then(() => {
      setXong(true);
      (0, esm.continueRender)(cho);
    }, esm.cancelRender);
  }, [cho]);
  return xong;
}
function TieuDe({
  pc,
  bang,
  kieu = "gach-sang",
  nenCode,
  myThuat
}: any) {
  const {
    rong: W,
    cao: H,
    boCuc: BO_CUC,
    ngang
  }: any = useKhungMotion();
  const chuCode = nenCode ? mauChuCode(nenCode, bang.nhan) : void 0,
    cotTrai = !!chuCode && ngang && (myThuat == null ? void 0 : myThuat.boCuc) !== "chu-tren";
  const frame = (0, esm.useCurrentFrame)();
  const {
    fps
  }: any = (0, esm.useVideoConfig)();
  const s = (0, esm.spring)({
    frame,
    fps,
    config: {
      damping: 14,
      stiffness: 90
    }
  });
  const gach = (0, esm.interpolate)(frame, [10, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: esm.Easing.out(esm.Easing.cubic)
  });
  const co = cotTrai ? 64 : Math.min(ngang ? 68 : 92, (W - 120) / (Math.max(10, pc.tieuDe.length) * 0.68));
  return /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      top: cotTrai ? H * 0.22 : chuCode ? H * 0.05 : BO_CUC.tieuDeTop,
      width: cotTrai ? W * (myThuat ? 0.235 : 0.3) : W,
      left: cotTrai ? W * ((myThuat == null ? void 0 : myThuat.boCuc) === "chu-phai" ? 0.745 : myThuat ? 0.025 : 0.035) : 0,
      textAlign: cotTrai || kieu === "can-trai" ? "left" : "center",
      color: (chuCode == null ? void 0 : chuCode.chu) ?? "white",
      ...(kieu === "can-trai" ? {
        padding: "0 60px",
        boxSizing: "border-box"
      } : {}),
      ...((myThuat == null ? void 0 : myThuat.boCuc) === "chu-tren" && nenCode ? {
        width: "max-content",
        maxWidth: W * 0.9,
        left: "50%",
        transform: "translateX(-50%)",
        padding: "12px 28px",
        borderRadius: 12,
        background: nenCode,
        boxSizing: "border-box"
      } : {})
    }
  }, /* @__PURE__ */React.createElement("div", {
    style: {
      fontFamily: PHONG.dam,
      fontSize: ngang ? 20 : 26,
      ...(ngang ? {
        lineHeight: 1.2
      } : {}),
      letterSpacing: cotTrai ? 4 : ngang ? 6 : 10,
      color: (chuCode == null ? void 0 : chuCode.chu) ?? "#9a9a9a",
      opacity: s * (chuCode ? 0.8 : 1),
      overflowWrap: "anywhere"
    }
  }, pc.nhanChuDe.toUpperCase()), /* @__PURE__ */React.createElement("div", {
    style: {
      fontFamily: PHONG.dam,
      fontSize: co,
      lineHeight: 1.1,
      marginTop: ngang ? 10 : 18,
      padding: "0 50px",
      textWrap: "balance",
      transform: `translateY(${(1 - s) * 30}px)`,
      opacity: s,
      textShadow: (chuCode == null ? void 0 : chuCode.bong) ?? "0 2px 5px rgba(0,0,0,.9), 0 0 16px rgba(0,0,0,.65)",
      ...(cotTrai ? {
        padding: 0,
        textWrap: "balance",
        overflowWrap: "anywhere"
      } : {}),
      ...(kieu === "nhan-khoi" ? {
        background: bang.toi,
        border: `2px solid ${bang.nhan}`,
        borderRadius: 20,
        marginLeft: 50,
        marginRight: 50,
        padding: ngang ? "8px 30px" : "20px 30px"
      } : {}),
      ...(kieu === "can-trai" ? {
        paddingLeft: 24,
        borderLeft: `8px solid ${bang.nhan}`
      } : {})
    }
  }, pc.tieuDe.toUpperCase()), kieu !== "toi-gian" && /* @__PURE__ */React.createElement("div", {
    style: {
      margin: `${ngang ? 12 : 22}px ${cotTrai || kieu === "can-trai" ? "0" : "auto"} 0`,
      height: 4,
      width: (cotTrai ? 220 : 420) * gach,
      background: (chuCode == null ? void 0 : chuCode.nhan) ?? bang.nhan,
      boxShadow: chuCode ? void 0 : `0 0 18px ${bang.nhan}`
    }
  }), pc.dongPhu && /* @__PURE__ */React.createElement("div", {
    style: {
      fontFamily: PHONG.so,
      fontSize: ngang ? 24 : 34,
      ...(ngang ? {
        lineHeight: 1.2
      } : {}),
      letterSpacing: cotTrai ? 4 : ngang ? 8 : 14,
      color: (chuCode == null ? void 0 : chuCode.nhan) ?? bang.nhan,
      marginTop: ngang ? 6 : 18,
      opacity: gach,
      overflowWrap: "anywhere"
    }
  }, pc.dongPhu.toUpperCase()));
}
function PhuDe({
  pc,
  moc,
  bang,
  kieu = "cum-nhan",
  nenCode,
  giay = false,
  netTay = false,
  phongCach
}: any) {
  const chuCode = nenCode ? mauChuCode(nenCode, bang.nhan) : void 0;
  const {
    rong: W,
    cao: H,
    boCuc: BO_CUC,
    ngang
  }: any = useKhungMotion();
  const frame = (0, esm.useCurrentFrame)();
  const {
    fps
  }: any = (0, esm.useVideoConfig)();
  const t = frame / fps;
  const i = moc.cau.findIndex((c?: any) => t >= c.batDau - 0.05 && t < c.ketThuc + 0.25);
  if (i < 0) return null;
  const cau = moc.cau[i];
  const cum = pc.cumPhuDe[i];
  const tong = cum.reduce((a?: any, c?: any) => a + c.length, 0);
  let moc0 = cau.batDau;
  let hien = cum[cum.length - 1];
  let tuKhung = Math.round(moc0 * fps);
  for (const c of cum) {
    const dai = (cau.ketThuc - cau.batDau) * c.length / tong;
    if (t < moc0 + dai) {
      hien = c;
      tuKhung = Math.round(moc0 * fps);
      break;
    }
    moc0 += dai;
  }
  const s = (0, esm.spring)({
    frame: frame - tuKhung,
    fps,
    config: {
      damping: 12,
      stiffness: 180,
      mass: 0.5
    }
  });
  return /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      top: giay || netTay || phongCach ? H * 0.88 : BO_CUC.phuDeTop,
      width: W,
      padding: "0 90px",
      boxSizing: "border-box",
      textAlign: "center"
    }
  }, /* @__PURE__ */React.createElement("span", {
    style: {
      fontFamily: PHONG.dam,
      fontSize: ngang ? 42 : 50,
      lineHeight: 1.3,
      color: (chuCode == null ? void 0 : chuCode.nhan) ?? bang.nhan,
      textTransform: "uppercase",
      display: "inline-block",
      transform: kieu === "cum-nhan" ? `scale(${0.85 + 0.15 * s})` : void 0,
      opacity: kieu === "cum-nhan" ? s : 1,
      textShadow: (chuCode == null ? void 0 : chuCode.bong) ?? "0 4px 0 #000, 0 0 24px rgba(0,0,0,0.9)",
      ...(kieu === "trang-ro" ? {
        color: "#ffffff",
        textTransform: "none"
      } : {}),
      ...(kieu === "hop-mau" ? {
        color: "#ffffff",
        background: bang.toi,
        border: `2px solid ${bang.nhan}`,
        padding: "12px 22px",
        borderRadius: 16,
        fontSize: ngang ? 40 : 46
      } : {}),
      ...(kieu === "gach-chan" ? {
        color: "#ffffff",
        borderBottom: `5px solid ${bang.nhan}`,
        paddingBottom: 10
      } : {}),
      ...(kieu === "vien-chu" ? {
        color: "#ffffff",
        WebkitTextStroke: `1px ${bang.nhan}`,
        letterSpacing: 1
      } : {}),
      ...(giay ? {
        color: "#263d53",
        textTransform: "none",
        background: "#f4e8ca",
        padding: "14px 28px",
        fontSize: Math.min(ngang ? 44 : 50, (W - 240) / Math.max(8, hien.length) * 1.6),
        textShadow: "none",
        boxShadow: "1px 3px 8px #493f3226",
        transform: `translateY(${(1 - Math.min(1, s)) * 8}px)`,
        opacity: Math.min(1, s),
        border: "2px solid #f9f0da",
        borderRadius: 2
      } : {}),
      ...(netTay ? {
        fontFamily: "InterMotion",
        fontWeight: 500,
        color: "#403d32",
        textTransform: "none",
        background: "#f3ecd7ed",
        padding: "12px 24px",
        fontSize: Math.min(ngang ? 39 : 48, (W - 230) / Math.max(8, hien.length) * 1.7),
        textShadow: "none",
        transform: "none",
        opacity: Math.min(1, s),
        borderBottom: "2px solid #c2b792"
      } : {}),
      ...(phongCach ? {
        fontFamily: "InterMotion",
        fontWeight: 500,
        color: phongCach.chu,
        textTransform: "none",
        background: phongCach.nen + "f0",
        padding: "11px 24px",
        fontSize: Math.max(28, Math.min(ngang ? 40 : 48, (W - 210) / Math.max(8, hien.length) * 1.65)),
        lineHeight: 1.3,
        textShadow: "none",
        WebkitTextStroke: "none",
        letterSpacing: 0,
        transform: `translateY(${(1 - Math.min(1, s)) * 6}px)`,
        opacity: Math.min(1, s),
        border: "1px solid " + phongCach.nhan + "70",
        borderLeft: "4px solid " + phongCach.nhan,
        borderRadius: 8,
        boxShadow: "0 3px 12px #00000012"
      } : {})
    }
  }, giay ? hien.split(" ").map((tu?: any, j?: any) => /* @__PURE__ */React.createElement("span", {
    key: j,
    style: {
      color: j === 0 ? "#cb5f50" : void 0
    }
  }, j ? " " : "", tu)) : hien));
}
