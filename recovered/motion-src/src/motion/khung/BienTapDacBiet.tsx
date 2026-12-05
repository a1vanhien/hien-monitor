const MUC = "#202126",
  NHAN = "#6653bd",
  GIAY = "#f7f7f5",
  VIEN = "#dddde3";
function dongChu(chu?: any, rong?: any, co?: any, maxDong: any = 3, lienCum: any = "") {
  const ctx = document.createElement("canvas").getContext("2d");
  for (let c = co; c >= 26; c -= 2) {
    ctx.font = `500 ${c}px InterMotion`;
    const dong: any[] = [];
    let cur = "";
    for (const tu of chu.split(/\s+/)) {
      if (ctx.measureText(tu).width > rong) continue;
      const thu = cur ? cur + " " + tu : tu;
      if (ctx.measureText(thu).width > rong && cur) {
        dong.push(cur);
        cur = tu;
      } else cur = thu;
    }
    if (cur) dong.push(cur);
    if (dong.length <= maxDong && dong.join(" ") === chu.replace(/\s+/g, " ")) {
      let chia = function (dau?: any, con?: any) {
        const key = `${dau}:${con}`,
          cu = memo.get(key);
        if (cu) return cu;
        if (!con) return {
          dong: [],
          diem: dau === tu.length ? 0 : Infinity
        };
        let tot = {
          dong: [],
          diem: Infinity
        };
        for (let den = dau + 1; den <= tu.length - con + 1; den++) {
          const s = tu.slice(dau, den).join(" "),
            r = ctx.measureText(s).width;
          if (r > rong) break;
          const sau = chia(den, con - 1),
            catCum = dauCum >= 0 && den > dauCum && den < dauCum + cum.length;
          const diem = (rong - r) ** 2 + sau.diem + (den - dau === 1 && tu.length > 3 ? rong ** 2 : 0) + (catCum ? rong ** 2 * 4 : 0);
          if (diem < tot.diem) tot = {
            dong: [s, ...sau.dong],
            diem
          };
        }
        memo.set(key, tot);
        return tot;
      };
      const tu = chu.split(/\s+/),
        soDong = dong.length,
        memo = /* @__PURE__ */new Map();
      const sach = (s?: any) => s.toLocaleLowerCase("vi").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
      const cum = sach(lienCum).split(" "),
        dauCum = lienCum ? tu.findIndex((_?: any, i?: any) => cum.every((t?: any, j?: any) => sach(tu[i + j] ?? "") === t)) : -1;
      return {
        dong: chia(0, soDong).dong,
        co: c
      };
    }
  }
  throw new Error("Ch\u1EEF c\u1EE7a b\u1EA3n bi\xEAn t\u1EADp ch\u01B0a v\u1EEBa khung. R\xFAt ng\u1EAFn tr\xEDch l\u1EDDi r\u1ED3i t\u1EA1o l\u1EA1i.");
}
function Chu({
  chu,
  x,
  y,
  rong,
  co,
  mau = MUC,
  giua = false,
  maxDong = 2
}: any) {
  const fit = dongChu(chu, rong, co, maxDong);
  return /* @__PURE__ */React.createElement("text", {
    "data-chu-bien-tap": chu,
    x: giua ? x + rong / 2 : x,
    y,
    fill: mau,
    fontFamily: "InterMotion",
    fontWeight: "500",
    fontSize: fit.co,
    textAnchor: giua ? "middle" : "start"
  }, fit.dong.map((d?: any, i?: any) => /* @__PURE__ */React.createElement("tspan", {
    key: i,
    x: giua ? x + rong / 2 : x,
    dy: i ? fit.co * 1.25 : 0
  }, d)));
}
function The({
  x,
  y,
  w,
  h,
  chu,
  so,
  t,
  toi = false,
  nhan = false,
  quay = 0
}: any) {
  const q = loXoBienTap(t, 170, 26);
  return /* @__PURE__ */React.createElement("g", {
    transform: `translate(${x},${y + (1 - q) * 45}) rotate(${quay},${w / 2},${h / 2}) scale(${0.94 + 0.06 * q})`,
    opacity: kepBienTap(q * 2)
  }, /* @__PURE__ */React.createElement("rect", {
    y: "14",
    width: w,
    height: h,
    rx: "22",
    fill: "#252338",
    opacity: ".045"
  }), /* @__PURE__ */React.createElement("rect", {
    width: w,
    height: h,
    rx: "22",
    fill: toi ? "#262431" : nhan ? "#e8e3fb" : "#ffffff",
    stroke: toi ? "#262431" : nhan ? "#c8bfeb" : VIEN,
    strokeWidth: "1.6"
  }), /* @__PURE__ */React.createElement("path", {
    d: `M26 46h24`,
    stroke: toi ? "#c7b7ff" : NHAN,
    strokeWidth: "4",
    strokeLinecap: "round"
  }), /* @__PURE__ */React.createElement("text", {
    x: w - 28,
    y: "48",
    textAnchor: "end",
    fontFamily: "InterMotion",
    fontSize: "19",
    fill: toi ? "#a8a3bb" : "#8c889b"
  }, String(so + 1).padStart(2, "0")), /* @__PURE__ */React.createElement(Chu, {
    chu,
    x: 26,
    y: h * 0.55,
    rong: w - 52,
    co: Math.min(39, w / 7),
    mau: toi ? "#ffffff" : MUC
  }));
}
function KetNoi({
  c,
  t,
  w,
  h
}: any) {
  const cw = w * 0.33,
    ch = 150,
    cx = w * 0.5,
    cy = h * 0.49;
  const xy = c.nhan.length === 2 ? [[w * 0.335, h * 0.02], [w * 0.335, h * 0.74]] : c.nhan.length === 3 ? [[w * 0.02, h * 0.04], [w * 0.65, h * 0.04], [w * 0.335, h * 0.74]] : [[w * 0.02, h * 0.04], [w * 0.65, h * 0.04], [w * 0.02, h * 0.74], [w * 0.65, h * 0.74]];
  return /* @__PURE__ */React.createElement("g", null, c.nhan.map((chu?: any, i?: any) => {
    const [x, y] = xy[i],
      endX = x + cw / 2,
      endY = y + ch / 2,
      q = kepBienTap((t - 0.5 - i * 0.14) * 0.65),
      a = 1 - q;
    const px = cx * (a * a * a + 3 * a * a * q) + endX * (3 * a * q * q + q * q * q),
      py = cy * (a * a * a + 3 * a * q * q) + endY * (3 * a * a * q + q * q * q);
    return /* @__PURE__ */React.createElement("g", {
      key: i
    }, /* @__PURE__ */React.createElement("path", {
      d: `M${cx},${cy}C${cx},${endY} ${endX},${cy} ${endX},${endY}`,
      fill: "none",
      stroke: "#cfc9de",
      strokeWidth: "2"
    }), /* @__PURE__ */React.createElement("path", {
      d: `M${cx},${cy}C${cx},${endY} ${endX},${cy} ${endX},${endY}`,
      fill: "none",
      stroke: NHAN,
      strokeWidth: "2.8",
      pathLength: 1,
      strokeDasharray: "1",
      strokeDashoffset: 1 - q
    }), /* @__PURE__ */React.createElement("circle", {
      cx: px,
      cy: py,
      r: 5,
      fill: NHAN,
      opacity: q > 0 && q < 1 ? 1 : 0
    }), /* @__PURE__ */React.createElement(The, {
      x,
      y,
      w: cw,
      h: ch,
      chu,
      so: i,
      t: t - 0.2 - i * 0.12,
      nhan: i === c.nhan.length - 1
    }));
  }), /* @__PURE__ */React.createElement("circle", {
    cx,
    cy: cy + 10,
    r: w * 0.145,
    fill: "#252338",
    opacity: ".05"
  }), /* @__PURE__ */React.createElement("circle", {
    cx,
    cy,
    r: w * 0.145,
    fill: "#292635"
  }), /* @__PURE__ */React.createElement("circle", {
    cx,
    cy,
    r: w * 0.125,
    fill: "none",
    stroke: "#82739f",
    strokeWidth: "1"
  }), /* @__PURE__ */React.createElement(Chu, {
    chu: c.trongTam,
    x: cx - w * 0.115,
    y: cy - 5,
    rong: w * 0.23,
    co: w * 0.045,
    mau: "#ffffff",
    giua: true
  }));
}
function SapXep({
  c,
  t,
  w,
  h
}: any) {
  const cw = w * 0.45,
    ch = h * 0.32,
    q = loXoBienTap(t - 1.4, 120, 24);
  return /* @__PURE__ */React.createElement("g", null, c.nhan.map((chu?: any, i?: any) => {
    const x0 = w * (0.22 + i % 2 * 0.09),
      y0 = h * (0.16 + i * 0.08),
      x1 = c.nhan.length === 3 && i === 2 ? w * 0.26 : i % 2 * w * 0.52,
      y1 = c.nhan.length === 2 ? h * 0.2 : Math.floor(i / 2) * h * 0.42;
    const x = x0 + (x1 - x0) * q,
      y = y0 + (y1 - y0) * q;
    return /* @__PURE__ */React.createElement(The, {
      key: i,
      x,
      y,
      w: cw,
      h: ch,
      chu,
      so: i,
      t: t - i * 0.15,
      quay: [-9, 7, -4, 11][i] * (1 - q),
      toi: i === 0,
      nhan: i === 3
    });
  }), /* @__PURE__ */React.createElement("path", {
    d: `M0 ${h * 0.93}H${w}`,
    stroke: "#d5d0df"
  }), /* @__PURE__ */React.createElement("path", {
    d: `M0 ${h * 0.93}H${w * kepBienTap((t - 2.5) / 0.7)}`,
    stroke: NHAN,
    strokeWidth: "3"
  }));
}
function DoiChieu({
  c,
  t,
  w,
  h
}: any) {
  const cw = w * 0.46,
    ch = h * 0.74;
  return /* @__PURE__ */React.createElement("g", null, [0, 1].map((i?: any) => /* @__PURE__ */React.createElement("g", {
    key: i,
    transform: `translate(${i * w * 0.54},0)`
  }, /* @__PURE__ */React.createElement("rect", {
    y: "14",
    width: cw,
    height: ch,
    rx: "28",
    fill: "#292635",
    opacity: ".055"
  }), /* @__PURE__ */React.createElement("rect", {
    width: cw,
    height: ch,
    rx: "28",
    fill: i ? "#292635" : "#ffffff",
    stroke: i ? "#292635" : VIEN
  }), /* @__PURE__ */React.createElement("path", {
    d: `M30 55h${cw - 60}`,
    stroke: i ? "#51495f" : "#e6e2ee",
    strokeWidth: "2"
  }), /* @__PURE__ */React.createElement(Chu, {
    chu: c.nhan[i],
    x: 28,
    y: 105,
    rong: cw - 56,
    co: 41,
    mau: i ? "#ffffff" : MUC
  }), Array.from({
    length: 5
  }, (_?: any, j?: any) => {
    const q = loXoBienTap(t - 0.4 - j * 0.1, 170, 26),
      xx = i ? cw * 0.5 : cw * (0.32 + j % 2 * 0.3),
      yy = i ? ch * 0.42 + j * ch * 0.095 : ch * 0.45 + j * ch * 0.07;
    return /* @__PURE__ */React.createElement("g", {
      key: j,
      opacity: kepBienTap(q),
      transform: `translate(${xx},${yy + (1 - q) * 30}) rotate(${i ? 0 : [-8, 9, -12, 5, -4][j]})`
    }, /* @__PURE__ */React.createElement("rect", {
      x: -cw * 0.28,
      width: cw * 0.56,
      height: "22",
      rx: "5",
      fill: i ? "#b7a2ef" : "#dad6e4"
    }), /* @__PURE__ */React.createElement("rect", {
      x: -cw * 0.28,
      y: "8",
      width: cw * 0.18,
      height: "6",
      rx: "3",
      fill: i ? "#f1ebff" : "#ada6bd"
    }));
  }))));
}
function TuKhoa({
  c,
  t,
  w,
  h
}: any) {
  const q = loXoBienTap(t - 0.15, 170, 26);
  const fit = dongChu(c.trongTam, w * 0.88, 102, 2),
    baseline = h * 0.43 - (fit.dong.length - 1) * fit.co * 0.55,
    ke = baseline + (fit.dong.length - 1) * fit.co * 1.25 + fit.co * 0.42;
  return /* @__PURE__ */React.createElement("g", null, /* @__PURE__ */React.createElement("ellipse", {
    cx: w * 0.5,
    cy: h * 0.43,
    rx: w * 0.44,
    ry: h * 0.33,
    fill: "none",
    stroke: "#c6bcdd",
    strokeWidth: "1.8",
    transform: `rotate(-14,${w * 0.5},${h * 0.43})`
  }), /* @__PURE__ */React.createElement("ellipse", {
    cx: w * 0.5,
    cy: h * 0.43,
    rx: w * 0.27,
    ry: h * 0.42,
    fill: "none",
    stroke: "#ded7e9",
    strokeWidth: "1.8",
    transform: `rotate(38,${w * 0.5},${h * 0.43})`
  }), /* @__PURE__ */React.createElement("g", {
    transform: `translate(0,${(1 - q) * 70})`,
    opacity: kepBienTap(q)
  }, /* @__PURE__ */React.createElement(Chu, {
    chu: c.trongTam,
    x: w * 0.06,
    y: baseline,
    rong: w * 0.88,
    co: 102,
    mau: NHAN,
    giua: true
  }), /* @__PURE__ */React.createElement("path", {
    d: `M${w * 0.18} ${ke}Q${w * 0.5} ${ke - 12} ${w * 0.82} ${ke}`,
    stroke: NHAN,
    strokeWidth: "6",
    fill: "none",
    pathLength: 1,
    strokeDasharray: "1",
    strokeDashoffset: 1 - kepBienTap(t - 0.8)
  })), c.nhan.slice(0, 2).map((chu?: any, i?: any) => /* @__PURE__ */React.createElement(The, {
    key: i,
    x: i ? w * 0.58 : 0,
    y: i ? h * 0.04 : h * 0.7,
    w: w * 0.4,
    h: 150,
    chu,
    so: i,
    t: t - 0.35 - i * 0.2,
    toi: i === 1,
    quay: i ? 5 : -4
  })));
}
function BienTapDacBiet({
  raw,
  pc,
  moc
}: any) {
  const f = (0, esm.useCurrentFrame)(),
    {
      fps
    }: any = (0, esm.useVideoConfig)(),
    {
      rong: w,
      cao: h,
      ngang
    }: any = useKhungMotion();
  const keHoach = (0, react.useMemo)(() => docKeHoachBienTap(raw.bienTapDacBiet, moc.cau.map((c2?: any) => c2.loi), raw.ngonNguDauRa), [raw, moc]);
  const ds = (0, react.useMemo)(() => dongThoiGian(pc, moc), [pc, moc]),
    i = Math.max(0, ds.findIndex((c2?: any) => f >= c2.tu && f < c2.den));
  const so = ds.findIndex((c2?: any) => f >= c2.tu && f < c2.den) < 0 ? f < ds[0].tu ? 0 : ds.length - 1 : i,
    c = keHoach.canh[so],
    d = ds[so];
  const t = Math.max(0, (f - d.tu) / fps),
    q = loXoBienTap(t, 170, 26),
    zoom = mayBienTap(t, (d.den - d.tu) / fps),
    pad = ngang ? 105 : 76;
  const gx = ngang ? w * 0.49 : pad,
    gy = ngang ? h * 0.23 : h * 0.37,
    gw = ngang ? w * 0.445 : w - pad * 2,
    gh = ngang ? h * 0.58 : h * 0.39;
  const title = (0, react.useMemo)(() => dongChu(c.tieuDe, ngang ? w * 0.37 : w - pad * 2, 90, 2, c.trongTam), [c.tieuDe, c.trongTam, w, pad, ngang]);
  let chiSo = 0;
  return /* @__PURE__ */React.createElement(esm.AbsoluteFill, {
    "data-mau-dac-biet": "bien-tap-chuyen-dong",
    style: {
      background: GIAY,
      color: MUC,
      overflow: "hidden"
    }
  }, /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: `radial-gradient(ellipse at ${82 + 4 * Math.sin(f / fps * 0.3)}% ${40 + 5 * Math.cos(f / fps * 0.25)}%,#bfb2e740 0%,transparent 57%)`
    }
  }), /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "linear-gradient(#32304408 1px,transparent 1px),linear-gradient(90deg,#32304408 1px,transparent 1px)",
      backgroundSize: "72px 72px",
      maskImage: "linear-gradient(to bottom,transparent,#000 20%,#000 80%,transparent)"
    }
  }), /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      left: pad,
      top: ngang ? 70 : 120,
      right: pad,
      display: "flex",
      justifyContent: "space-between",
      fontFamily: "InterMotion",
      fontSize: ngang ? 20 : 26,
      letterSpacing: 3,
      color: "#777081"
    }
  }, /* @__PURE__ */React.createElement("span", null, "\xDD T\u01AF\u1EDENG / ", String(so + 1).padStart(2, "0")), /* @__PURE__ */React.createElement("span", null, String(keHoach.canh.length).padStart(2, "0"))), /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      left: pad,
      top: ngang ? h * 0.27 : h * 0.15,
      width: ngang ? w * 0.37 : w - pad * 2,
      fontFamily: "InterMotion",
      fontWeight: 500,
      fontSize: title.co,
      letterSpacing: -title.co * 0.045,
      lineHeight: 1.18,
      transform: `scale(${zoom})`,
      transformOrigin: "left center"
    }
  }, title.dong.map((dong?: any, j?: any) => /* @__PURE__ */React.createElement("div", {
    key: j,
    style: {
      whiteSpace: "nowrap"
    }
  }, dong.split(" ").map((chu?: any, k?: any) => {
    const a = loXoBienTap(t - chiSo++ * 0.045),
      accent = c.trongTam.toLocaleLowerCase("vi").includes(chu.toLocaleLowerCase("vi").replace(/[.,!?]/g, ""));
    return /* @__PURE__ */React.createElement("span", {
      key: k,
      style: {
        display: "inline-block",
        overflow: "hidden",
        verticalAlign: "top",
        paddingTop: ".18em",
        paddingBottom: ".2em",
        marginTop: "-.18em",
        marginBottom: "-.2em",
        marginRight: ".23em"
      }
    }, /* @__PURE__ */React.createElement("span", {
      style: {
        display: "inline-block",
        transform: `translateY(${(1 - a) * 125}%) rotate(${(1 - Math.min(1, a)) * 4}deg)`,
        color: accent ? NHAN : MUC
      }
    }, chu));
  })))), /* @__PURE__ */React.createElement("svg", {
    width: w,
    height: h,
    style: {
      position: "absolute",
      inset: 0,
      overflow: "visible"
    }
  }, /* @__PURE__ */React.createElement("g", {
    transform: `translate(${gx},${gy + (1 - q) * 35})`,
    opacity: kepBienTap(q * 2)
  }, c.kieu === "ket-noi" ? /* @__PURE__ */React.createElement(KetNoi, {
    c,
    t,
    w: gw,
    h: gh
  }) : c.kieu === "sap-xep" ? /* @__PURE__ */React.createElement(SapXep, {
    c,
    t,
    w: gw,
    h: gh
  }) : c.kieu === "doi-chieu" ? /* @__PURE__ */React.createElement(DoiChieu, {
    c,
    t,
    w: gw,
    h: gh
  }) : /* @__PURE__ */React.createElement(TuKhoa, {
    c,
    t,
    w: gw,
    h: gh
  }))), /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      left: pad,
      right: pad,
      bottom: ngang ? 70 : 240,
      height: 2,
      background: "#dcd8e4"
    }
  }, /* @__PURE__ */React.createElement("div", {
    style: {
      height: 2,
      width: `${kepBienTap(f / (moc.tong * fps)) * 100}%`,
      background: NHAN
    }
  })), /* @__PURE__ */React.createElement(PhuDe, {
    pc,
    moc,
    bang: {
      ...bangCho("tim"),
      nhan: NHAN
    },
    nenCode: GIAY,
    kieu: "cum-nhan"
  }));
}
