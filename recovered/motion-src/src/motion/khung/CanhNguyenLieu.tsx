const laKieuNguyenLieu = (k?: any) => ["chieu-bong", "cat-dan", "net-sang", "kinh-lup", "truyen-tranh", "mua-roi", "bang-chuyen", "vong-xoay", "sach-lat"].includes(k);
function boTriNguyenLieu(data?: any, chiSo?: any, w?: any, h?: any, kieu?: any, vungRieng?: any) {
  const tatCa = data.canh[chiSo].khung.flatMap((k?: any) => k.vat).filter((v2?: any) => v2.o > 0.02 && v2.s[0] > 0 && v2.s[1] > 0 && (kieu === "mua-roi" || !v2.trangTri));
  if (!tatCa.length) throw new Error("C\u1EA3nh nguy\xEAn li\u1EC7u ch\u01B0a c\xF3 ch\u1EE7 th\u1EC3 nh\xECn th\u1EA5y.");
  const moi = !["chieu-bong", "cat-dan", "net-sang"].includes(kieu),
    ro = tatCa.filter((v2?: any) => v2.o >= 0.5),
    vat = moi && ro.length ? ro : tatCa;
  const bien = vat.reduce((b2?: any, v2?: any) => [Math.min(b2[0], v2.p[0]), Math.max(b2[1], v2.p[0]), Math.min(b2[2], v2.p[1]), Math.max(b2[3], v2.p[1])], [Infinity, -Infinity, Infinity, -Infinity]);
  const cx = (bien[0] + bien[1]) / 2,
    cy = (bien[2] + bien[3]) / 2;
  const doi = kieu !== "mua-roi" && w < h && bien[1] - bien[0] > Math.max(1.2, (bien[3] - bien[2]) * 1.2);
  const viTri = (v2?: any) => doi ? [v2.p[1] - cy, -(v2.p[0] - cx)] : [v2.p[0] - cx, v2.p[1] - cy];
  const hop = vat.map((v2?: any) => {
    const [x, y] = viTri(v2),
      s = data.mauVat[v2.m].thamSo[0],
      r = s * Math.max(v2.s[0], v2.s[1]) * (Math.abs(v2.r[2]) > 0.01 ? 1.5 : 1);
    return {
      x,
      y,
      r
    };
  });
  const phanVi = (ds?: any, k?: any) => {
    const s = [...ds].sort((a?: any, b2?: any) => a - b2);
    return s[Math.min(s.length - 1, Math.max(0, Math.round(k * (s.length - 1))))];
  };
  const [trai, phai, duoi, tren] = moi ? [phanVi(hop.map((q?: any) => q.x - q.r), 0.05), phanVi(hop.map((q?: any) => q.x + q.r), 0.95), phanVi(hop.map((q?: any) => q.y - q.r), 0.05), phanVi(hop.map((q?: any) => q.y + q.r), 0.95)] : hop.reduce((b2?: any, q?: any) => [Math.min(b2[0], q.x - q.r), Math.max(b2[1], q.x + q.r), Math.min(b2[2], q.y - q.r), Math.max(b2[3], q.y + q.r)], [Infinity, -Infinity, Infinity, -Infinity]);
  const v = vungRieng ?? vungHinhMau(kieu, w, h);
  const t = vungRieng ? v.tren : kieu === "chieu-bong" ? 0.54 : kieu === "mua-roi" ? v.tren + (v.duoi - v.tren) * 0.2 : v.tren;
  const b = vungRieng ? v.duoi : kieu === "chieu-bong" ? 0.775 : kieu === "mua-roi" ? v.duoi - 0.03 : v.duoi;
  const scale = Math.min((v.phai - v.trai) * w / Math.max(0.1, phai - trai), (b - t) * h / Math.max(0.1, tren - duoi)) * 0.92;
  return (q?: any) => {
    const [x, y] = viTri(q);
    return {
      x: (v.trai + v.phai) * w / 2 + (x - (trai + phai) / 2) * scale,
      y: (t + b) * h / 2 - (y - (tren + duoi) / 2) * scale,
      co: scale * data.mauVat[q.m].thamSo[0] / 50
    };
  };
}
const HOP_PATH = /* @__PURE__ */new Map();
function hopPath(d?: any) {
  if (HOP_PATH.has(d)) return HOP_PATH.get(d);
  const tk = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g) ?? [];
  const SO = {
    M: 2,
    L: 2,
    T: 2,
    H: 1,
    V: 1,
    Q: 4,
    S: 4,
    C: 6,
    A: 7
  };
  const X: any[] = [],
    Y: any[] = [];
  let i = 0,
    x = 0,
    y = 0,
    sx = 0,
    sy = 0,
    lenh = "M";
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) {
      lenh = tk[i++];
      if (lenh.toUpperCase() === "Z") {
        x = sx;
        y = sy;
      }
      continue;
    }
    const L = lenh.toUpperCase(),
      rel = lenh !== L,
      n = SO[L];
    if (!n) {
      i++;
      continue;
    }
    const a = tk.slice(i, i + n).map(Number);
    i += n;
    if (a.length < n || a.some((s?: any) => !Number.isFinite(s))) break;
    const ox = rel ? x : 0,
      oy = rel ? y : 0;
    if (L === "H") {
      x = a[0] + ox;
      X.push(x);
      Y.push(y);
    } else if (L === "V") {
      y = a[0] + oy;
      X.push(x);
      Y.push(y);
    } else if (L === "A") {
      const nx = a[5] + ox,
        ny = a[6] + oy,
        mx = (x + nx) / 2,
        my = (y + ny) / 2;
      X.push(mx - a[0], mx + a[0], nx);
      Y.push(my - a[1], my + a[1], ny);
      x = nx;
      y = ny;
    } else {
      for (let j = 0; j < n; j += 2) {
        X.push(a[j] + ox);
        Y.push(a[j + 1] + oy);
      }
      x = a[n - 2] + ox;
      y = a[n - 1] + oy;
    }
    if (L === "M") {
      sx = x;
      sy = y;
      lenh = rel ? "l" : "L";
    }
  }
  const kq = X.length ? [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)] : void 0;
  HOP_PATH.set(d, kq);
  return kq;
}
const hopManh = (ds?: any) => ds.flatMap((q?: any) => [q.d, q.net ?? ""]).filter(Boolean).map(hopPath).filter((h?: any) => !!h).reduce((b?: any, h?: any) => [Math.min(b[0], h[0]), Math.min(b[1], h[1]), Math.max(b[2], h[2]), Math.max(b[3], h[3])], [Infinity, Infinity, -Infinity, -Infinity]);
function diemManHinh(p?: any, v?: any, tam?: any, q?: any) {
  const a = -v.r[2],
    c = Math.cos(a),
    s = Math.sin(a),
    dx = q[0] - tam[0],
    dy = q[1] - tam[1];
  return [p.x + (tam[0] + dx * c - dy * s - 50) * p.co * v.s[0], p.y + (tam[1] + dx * s + dy * c - 50) * p.co * v.s[1]];
}
function phanCua(data?: any, v?: any) {
  const m = data.mauVat[v.m],
    n = m.nguyenLieu,
    nguon = n && timNguyenLieuPhang(n.ma);
  if (!nguon) throw new Error("H\xECnh c\u1EA7n m\xE3 nguy\xEAn li\u1EC7u ph\u1EB3ng c\xF3 trong kho.");
  const ds = n.phan === "toan-bo" ? nguon.manh : nguon.manh.filter((q?: any) => q.ma === n.phan);
  if (!ds.length) throw new Error("B\u1ED9 ph\u1EADn nguy\xEAn li\u1EC7u kh\xF4ng c\xF3 trong kho.");
  return {
    nguon,
    phan: n.phan,
    bong: n.bong,
    ds,
    tam: n.phan === "toan-bo" ? [50, 50] : ds[0].tam
  };
}
const tron16 = (a?: any) => [1, 3, 5].map((i?: any) => parseInt(a.slice(i, i + 2), 16));
const pha = (a?: any, b?: any, k?: any) => "#" + tron16(a).map((x?: any, i?: any) => Math.round(x * (1 - k) + tron16(b)[i] * k).toString(16).padStart(2, "0")).join("");
const visible = (v?: any) => v.o > 1e-3 && v.s[0] > 0 && v.s[1] > 0;
const timTheoMa = (k?: any, ma?: any) => ma === void 0 ? void 0 : k == null ? void 0 : k.vat.find((x?: any) => x.ma === ma && visible(x));
function HinhThat({
  data,
  v,
  p,
  kieu,
  nenSang
}: any) {
  const m = data.mauVat[v.m],
    {
      ds,
      tam
    }: any = phanCua(data, v),
    goc = -v.r[2] * 180 / Math.PI;
  const transform = `translate(${p.x},${p.y}) scale(${p.co * v.s[0]},${p.co * v.s[1]}) translate(-50,-50) rotate(${goc},${tam[0]},${tam[1]})`;
  const mau = typeof m.vatLieu === "object" ? m.vatLieu.mau : "#f6f7eb",
    nen = kieu === "net-sang" ? "#0d131a" : "#303949";
  const muc = tuongPhanCode(mau, nen) >= 3 ? mau : "#f6f7eb";
  const [tu, den] = v.net ?? [0, 1],
    dai = Math.max(0, den - tu);
  return /* @__PURE__ */React.createElement("g", {
    "data-hinh-that": true,
    transform,
    filter: kieu === "cat-dan" ? "url(#bong-manh-cat)" : void 0,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, ds.map((q?: any) => kieu === "net-sang" ? /* @__PURE__ */React.createElement("g", {
    key: q.ma,
    fill: "none",
    stroke: muc
  }, [q.d, q.net].filter(Boolean).map((d?: any, j?: any) => /* @__PURE__ */React.createElement("g", {
    key: j,
    opacity: dai === 0 ? 0 : 1
  }, /* @__PURE__ */React.createElement("path", {
    d,
    pathLength: "1",
    strokeDasharray: `${dai} 2`,
    strokeDashoffset: -tu,
    strokeWidth: "7",
    opacity: ".13"
  }), /* @__PURE__ */React.createElement("path", {
    "data-net-sang": true,
    d,
    pathLength: "1",
    strokeDasharray: `${dai} 2`,
    strokeDashoffset: -tu,
    strokeWidth: "1.8"
  })))) : kieu === "kinh-lup" || kieu === "kinh-lup-mo" ? /* @__PURE__ */React.createElement("g", {
    key: q.ma,
    "data-in-mo": kieu === "kinh-lup-mo" ? "" : void 0
  }, q.d && /* @__PURE__ */React.createElement("path", {
    d: q.d,
    fill: kieu === "kinh-lup-mo" ? pha(q.mau, nenSang, 0.72) : q.mau,
    stroke: kieu === "kinh-lup-mo" ? "#a2acae" : "#263b43",
    strokeWidth: kieu === "kinh-lup-mo" ? 1.1 : 1.5,
    paintOrder: "stroke"
  }), q.net && /* @__PURE__ */React.createElement("path", {
    d: q.net,
    fill: "none",
    stroke: kieu === "kinh-lup-mo" ? "#a9b2b3" : "#263b43",
    strokeWidth: kieu === "kinh-lup-mo" ? 1.4 : 1.8
  })) : kieu === "truyen-tranh" ? /* @__PURE__ */React.createElement("g", {
    key: q.ma
  }, q.d && /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement("path", {
    "data-tram-truyen": true,
    d: q.d,
    transform: "translate(3.5,3.5)",
    fill: "url(#tram-truyen)"
  }), /* @__PURE__ */React.createElement("path", {
    d: q.d,
    fill: q.mau,
    stroke: "#17171c",
    strokeWidth: "3.4",
    paintOrder: "stroke"
  })), q.net && /* @__PURE__ */React.createElement("path", {
    d: q.net,
    fill: "none",
    stroke: "#17171c",
    strokeWidth: q.d ? 2 : 3.2
  })) : kieu === "mua-roi" ? /* @__PURE__ */React.createElement("g", {
    key: q.ma
  }, q.d && /* @__PURE__ */React.createElement("path", {
    d: q.d,
    fill: q.mau,
    stroke: "#2b1a14",
    strokeWidth: "2.2",
    paintOrder: "stroke"
  }), q.net && /* @__PURE__ */React.createElement("path", {
    d: q.net,
    fill: "none",
    stroke: q.d ? "#2b1a14" : "#e8c37a",
    strokeWidth: q.d ? 1.8 : 2.6
  })) : /* @__PURE__ */React.createElement("g", {
    key: q.ma
  }, q.d && /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement("path", {
    d: q.d,
    fill: kieu === "cat-dan" ? q.mau : muc,
    stroke: kieu === "cat-dan" ? "#fffdf7" : "#dce7ec",
    strokeWidth: kieu === "cat-dan" ? 5 : 1.1,
    paintOrder: "stroke"
  }), kieu === "cat-dan" && /* @__PURE__ */React.createElement("path", {
    d: q.d,
    fill: "url(#hat-ban-in)"
  })), q.net && /* @__PURE__ */React.createElement("path", {
    d: q.net,
    fill: "none",
    stroke: kieu === "cat-dan" ? "#263b43" : q.d ? "#303949" : muc,
    strokeWidth: "1.7"
  }))));
}
function boCucTruyen(v?: any, w?: any, h?: any, coO?: any) {
  if (!coO) return {
    chinh: v,
    o: []
  };
  const X = v.trai * w,
    Y = v.tren * h,
    W = (v.phai - v.trai) * w,
    H = (v.duoi - v.tren) * h,
    g = Math.min(w, h) * 0.02;
  if (w > h) {
    const cw = W * 0.28;
    return {
      chinh: {
        ...v,
        trai: (X + cw + g) / w
      },
      o: [{
        x: X,
        y: Y,
        w: cw,
        h: (H - g) / 2
      }, {
        x: X,
        y: Y + (H + g) / 2,
        w: cw,
        h: (H - g) / 2
      }]
    };
  }
  const ch = H * 0.3;
  return {
    chinh: {
      ...v,
      tren: (Y + ch + g) / h
    },
    o: [{
      x: X,
      y: Y,
      w: (W - g) / 2,
      h: ch
    }, {
      x: X + (W + g) / 2,
      y: Y,
      w: (W - g) / 2,
      h: ch
    }]
  };
}
function CanhNguyenLieu({
  data,
  chiSo,
  f,
  kieu,
  mocCau,
  mocCuoiCau
}: any) {
  var _a;
  const {
      rong: w,
      cao: h
    }: any = useKhungMotion(),
    co = Math.min(w, h);
  const vung = vungHinhMau(kieu, w, h),
    canh = data.canh[chiSo],
    n = canh.khung.length;
  const nenSang = ((_a = data.sanKhau) == null ? void 0 : _a.nen) && /^#[0-9a-f]{6}$/i.test(data.sanKhau.nen) ? data.sanKhau.nen : kieu === "truyen-tranh" ? "#fbf5e6" : "#eef0ea";
  const truyen = (0, react.useMemo)(() => kieu === "truyen-tranh" ? boCucTruyen(vung, w, h, ((mocCau == null ? void 0 : mocCau.length) ?? 1) > 1) : void 0, [kieu, vung.trai, vung.phai, vung.tren, vung.duoi, w, h, mocCau == null ? void 0 : mocCau.length]);
  const dat = (0, react.useMemo)(() => boTriNguyenLieu(data, chiSo, w, h, kieu, truyen == null ? void 0 : truyen.chinh), [data, chiSo, w, h, kieu, truyen]);
  const datO = (0, react.useMemo)(() => (truyen == null ? void 0 : truyen.o.map((o?: any) => {
    const d = Math.min(w, h) * 0.012;
    return boTriNguyenLieu(data, chiSo, w, h, kieu, {
      trai: (o.x + d) / w,
      phai: (o.x + o.w - d) / w,
      tren: (o.y + d) / h,
      duoi: (o.y + o.h - d) / h
    });
  })) ?? [], [data, chiSo, w, h, kieu, truyen]);
  const kinh = (0, react.useMemo)(() => {
    if (kieu !== "kinh-lup") return void 0;
    const dau = /* @__PURE__ */new Map(),
      tam = canh.khung.map((k2?: any, g?: any) => {
        const ds = k2.vat.filter((v?: any) => v.tieuDiem && v.o > 0.3 && visible(v));
        if (!ds.length) return null;
        for (const v of ds) if (v.ma !== void 0 && !dau.has(v.ma)) dau.set(v.ma, g);
        const c = ds.map((v?: any) => {
          const {
              ds: mh,
              tam: tam2
            }: any = phanCua(data, v),
            b = hopManh(mh);
          return diemManHinh(dat(v), v, tam2, [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]);
        });
        return [c.reduce((s?: any, q?: any) => s + q[0], 0) / c.length, c.reduce((s?: any, q?: any) => s + q[1], 0) / c.length];
      });
    const dauTien = tam.find(Boolean),
      nghi = dauTien ?? [(vung.trai + (vung.phai - vung.trai) * 0.8) * w, (vung.tren + (vung.duoi - vung.tren) * 0.72) * h];
    const vt: any[] = [];
    tam.forEach((q?: any, g?: any) => {
      const tr = g ? vt[g - 1] : nghi,
        d = q ?? tr;
      vt.push([tr[0] + (d[0] - tr[0]) * 0.16, tr[1] + (d[1] - tr[1]) * 0.16]);
    });
    return {
      vt,
      dau
    };
  }, [kieu, canh, data, dat, vung.trai, vung.phai, vung.tren, vung.duoi, w, h]);
  const hienDau = (0, react.useMemo)(() => {
    const m = /* @__PURE__ */new Map();
    if (kieu === "truyen-tranh") canh.khung.forEach((k2?: any, g?: any) => k2.vat.forEach((v?: any) => {
      if (v.ma !== void 0 && v.o > 0.3 && visible(v) && !m.has(v.ma)) m.set(v.ma, g);
    }));
    return m;
  }, [kieu, canh]);
  const frame = kieu === "cat-dan" ? Math.floor(Math.floor(f * 12 / 30) * 30 / 12) : f,
    k = canh.khung[frame];
  if (!k) throw new Error("Thi\u1EBFu khung nguy\xEAn li\u1EC7u \u0111\xE3 ki\u1EC3m.");
  const ve = (kk?: any, d?: any, kv?: any, them?: any) => kk.vat.filter(visible).map((v?: any, i?: any) => {
    var _a2, _b;
    const {
        nguon,
        phan,
        bong,
        ds
      }: any = phanCua(data, v),
      p = d(v);
    if (kieu === "chieu-bong") {
      const [lx, ly] = [(((_a2 = v.den) == null ? void 0 : _a2[0]) ?? 0.12) * w, (((_b = v.den) == null ? void 0 : _b[1]) ?? 0.75) * h],
        phong = v.phongBong ?? 1.6,
        hb = bong ? timNguyenLieuPhang(bong).manh : ds;
      const sb = Math.min(p.co * phong, h * 0.29 / 100, w * 0.32 / 100),
        bx = Math.max(50 * sb, Math.min(w - 50 * sb, p.x + (p.x - lx) * 0.35)),
        by = Math.max(h * 0.275 + 50 * sb, Math.min(h * 0.56 - 50 * sb, p.y + (p.y - ly) * 0.9 - co * 0.09));
      return /* @__PURE__ */React.createElement("g", {
        key: v.ma ?? i,
        "data-nguyen-lieu": nguon.ma,
        "data-bo-phan": phan,
        opacity: v.o
      }, /* @__PURE__ */React.createElement("path", {
        "data-chum-sang": true,
        d: `M${lx},${ly}L${bx - 50 * sb},${by - 45 * sb}L${bx + 50 * sb},${by - 45 * sb}Z`,
        fill: "#f4c07a",
        opacity: ".13"
      }), /* @__PURE__ */React.createElement("g", {
        "data-bong-ke-chuyen": bong ?? nguon.ma,
        transform: `translate(${bx},${by}) scale(${sb}) translate(-50,-50)`,
        fill: "#080b12",
        stroke: "#080b12",
        strokeWidth: "2.8",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }, hb.map((q?: any) => /* @__PURE__ */React.createElement("g", {
        key: q.ma
      }, /* @__PURE__ */React.createElement("path", {
        d: q.d
      }), /* @__PURE__ */React.createElement("path", {
        d: q.net,
        fill: "none"
      })))), /* @__PURE__ */React.createElement("circle", {
        "data-nguon-sang": true,
        cx: lx,
        cy: ly,
        r: co * 9e-3,
        fill: "#f4c07a"
      }), /* @__PURE__ */React.createElement("circle", {
        cx: lx,
        cy: ly,
        r: co * 0.02,
        fill: "#f4c07a",
        opacity: ".16"
      }), /* @__PURE__ */React.createElement(HinhThat, {
        data,
        v,
        p,
        kieu: kv,
        nenSang
      }));
    }
    return /* @__PURE__ */React.createElement("g", {
      key: v.ma ?? i,
      "data-nguyen-lieu": nguon.ma,
      "data-bo-phan": phan,
      opacity: v.o
    }, them == null ? void 0 : them(v, p), /* @__PURE__ */React.createElement(HinhThat, {
      data,
      v,
      p,
      kieu: kv,
      nenSang
    }));
  });
  const truoc = (ma?: any, lui?: any) => timTheoMa(canh.khung[Math.max(0, frame - lui)], ma);
  const banKinh = (v?: any, p?: any) => 50 * p.co * Math.max(v.s[0], v.s[1]);
  const hieuUngTruyen = (v?: any, p?: any) => {
    if (v.trangTri) return null;
    const r = banKinh(v, p),
      q = truoc(v.ma, 3),
      pq = q && dat(q),
      dx = pq ? p.x - pq.x : 0,
      dy = pq ? p.y - pq.y : 0,
      d = Math.hypot(dx, dy);
    const tuoi = v.ma !== void 0 && (hienDau.get(v.ma) ?? 0) > 2 ? frame - hienDau.get(v.ma) : -1;
    return /* @__PURE__ */React.createElement(React.Fragment, null, tuoi >= 0 && tuoi < 10 && /* @__PURE__ */React.createElement("polygon", {
      "data-tia-bat": true,
      points: Array.from({
        length: 24
      }, (_?: any, j?: any) => {
        const a = j * Math.PI / 12,
          R = r * (1.05 + tuoi * 0.03) * (j % 2 ? 0.62 : 1);
        return `${p.x + Math.cos(a) * R},${p.y + Math.sin(a) * R}`;
      }).join(" "),
      fill: "#ffd23f",
      stroke: "#17171c",
      strokeWidth: co * 3e-3,
      opacity: 1 - tuoi / 10
    }), d > co * 0.012 && [-1, 0, 1].map((j?: any) => {
      const ux = dx / d,
        uy = dy / d,
        dai = Math.min(co * 0.16, d * 5),
        x0 = p.x - ux * r * 0.9 - uy * j * r * 0.35,
        y0 = p.y - uy * r * 0.9 + ux * j * r * 0.35;
      return /* @__PURE__ */React.createElement("path", {
        key: j,
        "data-duong-toc-do": true,
        d: `M${x0},${y0}L${x0 - ux * dai},${y0 - uy * dai}`,
        stroke: "#17171c",
        strokeWidth: co * 4e-3,
        strokeLinecap: "round",
        opacity: ".75"
      });
    }));
  };
  const dayRoi = (v?: any, p?: any) => {
    if (v.trangTri) return null;
    const {
        ds,
        tam,
        phan
      }: any = phanCua(data, v),
      b = hopManh(ds),
      rong = b[2] - b[0];
    const buoc = phan === "toan-bo" ? [[b[0] + rong * 0.3, b[1] + 2], [b[2] - rong * 0.3, b[1] + 2]] : (() => {
      const goc = [[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]]],
        xa = goc.reduce((m?: any, q2?: any) => Math.hypot(q2[0] - tam[0], q2[1] - tam[1]) > Math.hypot(m[0] - tam[0], m[1] - tam[1]) ? q2 : m);
      return [[xa[0] * 0.75 + (b[0] + b[2]) / 8, xa[1] * 0.75 + (b[1] + b[3]) / 8]];
    })();
    const diem = buoc.map((q2?: any) => diemManHinh(p, v, tam, q2)),
      cx = diem.reduce((s?: any, q2?: any) => s + q2[0], 0) / diem.length;
    const q = truoc(v.ma, 4),
      vx = q ? p.x - dat(q).x : 0,
      nghieng = Math.max(-0.35, Math.min(0.35, vx / (co * 0.03)));
    const yT = vung.tren * h + co * 0.055,
      nua = Math.max(co * 0.035, Math.abs(diem[diem.length - 1][0] - diem[0][0]) / 2 + co * 0.015);
    const dau = diem.length > 1 ? [[cx - Math.cos(nghieng) * nua, yT - Math.sin(nghieng) * nua], [cx + Math.cos(nghieng) * nua, yT + Math.sin(nghieng) * nua]] : [[cx, yT]];
    return /* @__PURE__ */React.createElement("g", {
      "data-day-roi": true
    }, /* @__PURE__ */React.createElement("path", {
      d: `M${cx},${vung.tren * h}V${yT}`,
      stroke: "#8a5a3b",
      strokeWidth: co * 4e-3
    }), diem.map((d?: any, j?: any) => /* @__PURE__ */React.createElement("path", {
      key: j,
      "data-soi-day": true,
      d: `M${dau[Math.min(j, dau.length - 1)][0]},${dau[Math.min(j, dau.length - 1)][1]}L${d[0]},${d[1]}`,
      stroke: "#e9dcc0",
      strokeWidth: co * 18e-4,
      opacity: ".75"
    })), dau.length > 1 ? /* @__PURE__ */React.createElement("path", {
      "data-thanh-dieu-khien": true,
      d: `M${dau[0][0]},${dau[0][1]}L${dau[1][0]},${dau[1][1]}`,
      stroke: "#8a5a3b",
      strokeWidth: co * 7e-3,
      strokeLinecap: "round"
    }) : /* @__PURE__ */React.createElement("path", {
      "data-thanh-dieu-khien": true,
      d: `M${cx - co * 0.018},${yT}H${cx + co * 0.018}`,
      stroke: "#8a5a3b",
      strokeWidth: co * 6e-3,
      strokeLinecap: "round"
    }));
  };
  const defs = /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("filter", {
    id: "bong-manh-cat",
    x: "-60%",
    y: "-60%",
    width: "220%",
    height: "220%"
  }, /* @__PURE__ */React.createElement("feDropShadow", {
    dx: "2",
    dy: "4",
    stdDeviation: "1.5",
    floodOpacity: ".28"
  })), /* @__PURE__ */React.createElement("pattern", {
    id: "hat-ban-in",
    width: "8",
    height: "8",
    patternUnits: "userSpaceOnUse"
  }, /* @__PURE__ */React.createElement("circle", {
    cx: "2",
    cy: "2",
    r: ".8",
    fill: "#fff",
    opacity: ".23"
  })), kieu === "truyen-tranh" && /* @__PURE__ */React.createElement("pattern", {
    id: "tram-truyen",
    width: "5",
    height: "5",
    patternUnits: "userSpaceOnUse"
  }, /* @__PURE__ */React.createElement("circle", {
    cx: "2.5",
    cy: "2.5",
    r: "1.25",
    fill: "#17171c",
    opacity: ".55"
  })));
  if (kieu === "bang-chuyen" || kieu === "vong-xoay" || kieu === "sach-lat") return /* @__PURE__ */React.createElement(CanhBaMauMoi, {
    data,
    chiSo,
    f: frame,
    kieu,
    mocCau,
    mocCuoiCau,
    dat,
    ve: (kk?: any, d?: any) => ve(kk, d, "kinh-lup"),
    nen: nenSang
  });
  if (kieu === "kinh-lup" && kinh) {
    const R = co * (w > h ? 0.16 : 0.19),
      Z = 1.7,
      [tx, ty] = kinh.vt[Math.min(frame, n - 1)],
      kep = (x?: any, a?: any, b?: any) => Math.max(a + R * 1.05, Math.min(b - R * 1.05, x));
    const lx = kep(tx, vung.trai * w, vung.phai * w),
      ly = kep(ty, vung.tren * h, vung.duoi * h),
      id = `kinh-lup-${chiSo}`,
      dangSoi: Set<any> = new Set(k.vat.filter((v?: any) => v.tieuDiem).map((v?: any) => v.ma));
    return /* @__PURE__ */React.createElement("svg", {
      "data-canh-nguyen-lieu": kieu,
      "data-khung-ve": frame,
      width: w,
      height: h,
      style: {
        position: "absolute",
        inset: 0
      }
    }, defs, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("clipPath", {
      id
    }, /* @__PURE__ */React.createElement("circle", {
      cx: lx,
      cy: ly,
      r: R
    }))), ve(k, dat, "kinh-lup-mo", (v?: any, p?: any) => {
      const g = v.ma !== void 0 ? kinh.dau.get(v.ma) : void 0;
      if (g === void 0 || g > frame - 8 || dangSoi.has(v.ma)) return null;
      const {
          ds,
          tam
        }: any = phanCua(data, v),
        b = hopManh(ds),
        c = diemManHinh(p, v, tam, [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]),
        r = Math.max(b[2] - b[0], b[3] - b[1]) / 2 * p.co * Math.max(v.s[0], v.s[1]) * 1.12;
      return /* @__PURE__ */React.createElement("circle", {
        "data-dau-da-soi": true,
        cx: c[0],
        cy: c[1],
        r: Math.max(co * 0.03, r),
        fill: "none",
        stroke: "#c8553d",
        strokeWidth: co * 4e-3,
        strokeDasharray: `${co * 0.014} ${co * 0.01}`,
        opacity: ".85"
      });
    }), /* @__PURE__ */React.createElement("circle", {
      cx: lx + co * 8e-3,
      cy: ly + co * 0.012,
      r: R,
      fill: "#1d2a30",
      opacity: ".16"
    }), /* @__PURE__ */React.createElement("g", {
      "data-trong-kinh": true,
      clipPath: `url(#${id})`
    }, /* @__PURE__ */React.createElement("circle", {
      cx: lx,
      cy: ly,
      r: R,
      fill: nenSang
    }), /* @__PURE__ */React.createElement("g", {
      transform: `translate(${lx},${ly}) scale(${Z}) translate(${-lx},${-ly})`
    }, ve(k, dat, "kinh-lup")), /* @__PURE__ */React.createElement("path", {
      d: `M${lx - R * 0.62},${ly - R * 0.35}A${R * 0.72} ${R * 0.72} 0 0 1 ${lx - R * 0.2},${ly - R * 0.68}`,
      fill: "none",
      stroke: "#fff",
      strokeWidth: co * 8e-3,
      strokeLinecap: "round",
      opacity: ".55"
    })), /* @__PURE__ */React.createElement("path", {
      "data-tay-cam": true,
      d: `M${lx + R * 0.74},${ly + R * 0.74}L${lx + R * 1.42},${ly + R * 1.42}`,
      stroke: "#3b2f2a",
      strokeWidth: co * 0.024,
      strokeLinecap: "round"
    }), /* @__PURE__ */React.createElement("circle", {
      "data-kinh-lup": true,
      cx: lx,
      cy: ly,
      r: R,
      fill: "none",
      stroke: "#263b43",
      strokeWidth: co * 0.011
    }), /* @__PURE__ */React.createElement("circle", {
      cx: lx,
      cy: ly,
      r: R - co * 8e-3,
      fill: "none",
      stroke: "#ffffff",
      strokeWidth: co * 2e-3,
      opacity: ".7"
    }));
  }
  if (kieu === "truyen-tranh" && truyen) {
    const ch = truyen.chinh,
      nv = co * 6e-3;
    const cauNay = (mocCau ?? []).reduce((m?: any, s?: any, j?: any) => frame >= s ? j : m, 0),
      cu = truyen.o.length ? Array.from({
        length: Math.min(2, cauNay)
      }, (_?: any, j?: any) => cauNay - Math.min(2, cauNay) + j) : [];
    return /* @__PURE__ */React.createElement("svg", {
      "data-canh-nguyen-lieu": kieu,
      "data-khung-ve": frame,
      width: w,
      height: h,
      style: {
        position: "absolute",
        inset: 0
      }
    }, defs, /* @__PURE__ */React.createElement("rect", {
      "data-o-chinh": true,
      x: ch.trai * w,
      y: ch.tren * h,
      width: (ch.phai - ch.trai) * w,
      height: (ch.duoi - ch.tren) * h,
      fill: "#fffdf6",
      stroke: "#17171c",
      strokeWidth: nv
    }), cu.map((j?: any, s?: any) => {
      const o = truyen.o[s],
        dong = Math.max(0, Math.min(n - 1, (mocCau[j + 1] ?? n) - 1)),
        tuoi = frame - (mocCau[j + 1] ?? 0),
        hien = j === cauNay - 1 ? Math.max(0, Math.min(1, tuoi / 8)) : 1;
      const cx = o.x + o.w / 2,
        cy = o.y + o.h / 2,
        sc = 0.86 + 0.14 * hien,
        id = `o-truyen-${chiSo}-${s}`;
      return /* @__PURE__ */React.createElement("g", {
        key: j,
        "data-o-truyen-cu": j,
        opacity: hien,
        transform: `translate(${cx},${cy}) scale(${sc}) translate(${-cx},${-cy})`
      }, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("clipPath", {
        id
      }, /* @__PURE__ */React.createElement("rect", {
        x: o.x,
        y: o.y,
        width: o.w,
        height: o.h
      }))), /* @__PURE__ */React.createElement("rect", {
        x: o.x,
        y: o.y,
        width: o.w,
        height: o.h,
        fill: "#fffdf6"
      }), /* @__PURE__ */React.createElement("g", {
        clipPath: `url(#${id})`
      }, ve(canh.khung[dong], datO[s], "truyen-tranh")), /* @__PURE__ */React.createElement("rect", {
        x: o.x,
        y: o.y,
        width: o.w,
        height: o.h,
        fill: "none",
        stroke: "#17171c",
        strokeWidth: nv
      }));
    }), /* @__PURE__ */React.createElement("g", {
      "data-o-hien-tai": true
    }, ve(k, dat, "truyen-tranh", hieuUngTruyen)));
  }
  return /* @__PURE__ */React.createElement("svg", {
    "data-canh-nguyen-lieu": kieu,
    "data-khung-ve": frame,
    width: w,
    height: h,
    style: {
      position: "absolute",
      inset: 0
    }
  }, defs, ve(k, dat, kieu, kieu === "mua-roi" ? dayRoi : void 0));
}
const soNguyenLieuPhang = NGUYEN_LIEU_PHANG.length;
