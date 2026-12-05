const kyTu = (s?: any) => Array.from(new Intl.Segmenter("vi", {
  granularity: "grapheme"
}).segment(s), (x?: any) => x.segment);
const VeChuTheoMau_nen = (hex?: any, mo?: any) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${mo})`;
function xepDongChu(text?: any, k?: any, co?: any, rong?: any, cao?: any, canLeTheoCo: any = false) {
  const ctx = document.createElement("canvas").getContext("2d");
  const xep = (c2?: any) => {
    const rongTrong = rong - (canLeTheoCo ? c2 * 2.2 : 0);
    ctx.font = `${c2}px ${PHONG_CHU_MOTION[k.phong]}`;
    const doChu = (s?: any) => ctx.measureText(s).width + Math.max(0, kyTu(s).length - 1) * k.gianChu * c2;
    const tu = text.trim().split(/\s+/).flatMap((t?: any) => {
      if (doChu(t) <= rongTrong) return [t];
      const ds2: any[] = [];
      let phan = "";
      for (const ch of kyTu(t)) {
        if (phan && doChu(phan + ch) > rongTrong) {
          ds2.push(phan);
          phan = "";
        }
        phan += ch;
      }
      if (phan) ds2.push(phan);
      return ds2;
    });
    const dong: any[] = [];
    let d = "";
    for (const t of tu) {
      if (d && doChu(d + " " + t) > rongTrong) {
        dong.push(d);
        d = "";
      }
      d += (d ? " " : "") + t;
    }
    if (d) dong.push(d);
    return dong;
  };
  let c = co,
    ds = xep(c);
  while (ds.length * c * 1.4 > cao - (canLeTheoCo ? c * 0.7 : 0) && c > 8) {
    c *= 0.94;
    ds = xep(c);
  }
  return {
    co: c,
    dong: ds
  };
}
function VeChuTheoMau({
  text,
  k,
  giay,
  dai,
  rong,
  cao,
  canh = "giua",
  canLeTheoCo = false,
  W,
  H
}: any) {
  const loi = k.chuHoa ? text.toLocaleUpperCase("vi") : text;
  const coGoc = Math.min(W, H) * k.co;
  const fit = (0, react.useMemo)(() => canLeTheoCo ? xepDongChu(loi, k, coGoc, rong, cao, true) : xepDongChu(loi, k, coGoc, rong - coGoc * 2.5, cao - coGoc * 0.7), [loi, k, coGoc, rong, cao, canLeTheoCo]);
  const tach = fit.dong.map((d?: any) => k.tach === "cum" ? [d] : k.tach === "tu" ? d.split(/(\s+)/) : kyTu(d)),
    tong = tach.flat().filter((s?: any) => s.trim()).length;
  let thuTu = 0;
  const tb = k.trinhBay,
    phuDe = !!tb && ["cum", "dong", "karaoke"].includes(tb.kieu);
  const tienDo = Math.max(0, Math.min(0.999, giay / Math.max(1e-3, dai)));
  const dang = Math.floor(tienDo * tong);
  const cs: any = {
    fontFamily: PHONG_CHU_MOTION[k.phong],
    fontSize: fit.co,
    lineHeight: 1.4,
    letterSpacing: `${k.gianChu}em`,
    fontWeight: 400,
    textAlign: canh === "trai" ? "left" : "center",
    color: k.mau,
    background: VeChuTheoMau_nen(k.nen, k.moNen),
    borderRadius: `${k.boGoc}em`,
    padding: ".35em 1.1em",
    boxSizing: "border-box",
    maxWidth: rong,
    width: "max-content",
    margin: canh === "trai" ? 0 : "0 auto",
    whiteSpace: "nowrap",
    textShadow: k.bong ? "0 .05em .12em rgba(0,0,0,.35)" : void 0
  };
  if (tb) {
    cs.position = "relative";
    if (tb.kieu === "trich-dan" || tb.kieu === "toi-gian") cs.background = "transparent";
    if (tb.kieu === "banner") cs.borderLeft = `.16em solid ${tb.mau}`;
    if (tb.kieu === "nhan") cs.borderBottom = `.14em solid ${tb.mau}`;
    if (tb.kieu === "neon") {
      cs.border = `.06em solid ${tb.mau}`;
      cs.boxShadow = `0 0 .4em ${tb.mau}aa, inset 0 0 .25em ${tb.mau}55`;
      cs.textShadow = `0 0 .2em ${tb.mau}`;
    }
    if (tb.kieu === "trich-dan" || tb.kieu === "toi-gian") cs.textShadow = "0 .04em .2em #000b";
  }
  return /* @__PURE__ */React.createElement("div", {
    "data-chu-moi": true,
    "data-kieu-chu": tb == null ? void 0 : tb.kieu,
    style: cs
  }, (tb == null ? void 0 : tb.kieu) === "trich-dan" && /* @__PURE__ */React.createElement("svg", {
    "aria-hidden": "true",
    viewBox: "0 0 24 24",
    style: {
      position: "absolute",
      left: ".12em",
      top: ".1em",
      width: ".65em",
      height: ".65em",
      fill: tb.mau
    }
  }, /* @__PURE__ */React.createElement("path", {
    d: "M2 14C2 8 5 4 10 3v4c-3 1-4 3-4 5h4v9H2zm12 0c0-6 3-10 8-11v4c-3 1-4 3-4 5h4v9h-8z"
  })), tb && (tb.kieu === "toi-gian" || tb.kieu === "trich-dan") && /* @__PURE__ */React.createElement("i", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      left: "32%",
      width: "36%",
      height: ".07em",
      borderRadius: ".1em",
      background: tb.mau,
      ...(tb.kieu === "toi-gian" ? {
        top: ".1em"
      } : {
        bottom: ".1em"
      })
    }
  }), tach.map((dong?: any, j?: any) => /* @__PURE__ */React.createElement("div", {
    key: j
  }, dong.map((s?: any, i?: any) => {
    if (!s.trim()) return /* @__PURE__ */React.createElement("span", {
      key: i
    }, s);
    const n = thuTu++,
      m = chuyenDongChu(k, giay, dai, n, tong),
      nhan = phuDe ? tb.kieu === "dong" ? n <= dang : n === dang : k.nhan === "cuoi" ? n === tong - 1 : k.nhan === "dai" ? s.length >= 6 : k.nhan === "luan-phien" ? n % 2 === 0 : false;
    const nay = (tb == null ? void 0 : tb.kieu) === "karaoke" && n === dang ? 1 + 0.2 * (1 - (tienDo * tong - dang)) ** 3 : 1;
    return /* @__PURE__ */React.createElement("span", {
      key: i,
      style: {
        display: "inline-block",
        opacity: m.mo,
        color: nhan ? k.mauNhan : k.mau,
        WebkitTextStroke: k.vien ? `${k.vien}em ${k.mauVien}` : void 0,
        paintOrder: "stroke fill",
        transform: `translate(${m.x}em,${m.y}em) rotate(${m.quay}deg) skewX(${k.nghieng}deg) scale(${m.sx * nay},${m.sy * nay})`,
        transformOrigin: "50% 60%"
      }
    }, s);
  }))));
}
