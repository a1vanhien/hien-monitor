const CanhBaMauMoi_kep = (v?: any) => Math.max(0, Math.min(1, v));
const CanhBaMauMoi_mem = (v?: any) => {
  const k = CanhBaMauMoi_kep(v);
  return k * k * (3 - 2 * k);
};
const maVat = (v?: any) => v.ma ?? String(v.m);
function CanhBaMauMoi({
  data,
  chiSo,
  f,
  kieu,
  mocCau,
  mocCuoiCau,
  dat,
  ve,
  nen
}: any) {
  const {
      rong: w,
      cao: h
    }: any = useKhungMotion(),
    co = Math.min(w, h),
    v = vungHinhMau(kieu, w, h);
  const x = v.trai * w,
    y = v.tren * h,
    W = (v.phai - v.trai) * w,
    H = (v.duoi - v.tren) * h,
    cx = x + W / 2,
    cy = y + H / 2;
  const canh = data.canh[chiSo],
    k = canh.khung[f],
    moc = (mocCau == null ? void 0 : mocCau.length) ? mocCau : [0];
  const cau = moc.reduce((j?: any, s?: any, i?: any) => f >= s ? i : j, 0),
    dau = moc[cau],
    doDai = (moc[cau + 1] ?? canh.khung.length) - dau;
  const chuyen = CanhBaMauMoi_mem((f - dau) / Math.max(1, Math.min(16, doDai * 0.35)));
  const khungTruoc = Math.max(0, Math.min(canh.khung.length - 1, (mocCuoiCau == null ? void 0 : mocCuoiCau[cau - 1]) ?? dau - 1));
  const truoc = canh.khung[khungTruoc],
    id = "mau-moi-" + kieu + "-" + chiSo;
  const thu = (d2?: any, s?: any) => (q?: any) => {
    const p = d2(q);
    return {
      x: cx + (p.x - cx) * s,
      y: cy + (p.y - cy) * s,
      co: p.co * s
    };
  };
  const vong = (0, react.useMemo)(() => {
    if (kieu !== "vong-xoay") return void 0;
    const vat = /* @__PURE__ */new Map();
    for (const kh of canh.khung) for (const q of kh.vat) if (!q.trangTri && !vat.has(maVat(q))) vat.set(maVat(q), q);
    const ds = [...vat.keys()],
      goc: any[] = [],
      tieu: any[] = [];
    let a = 0,
      gan = 0;
    canh.khung.forEach((kh?: any, frame?: any) => {
      const q = kh.vat.find((q2?: any) => q2.tieuDiem && q2.o > 0.3 && !q2.trangTri);
      if (q) gan = Math.max(0, ds.indexOf(maVat(q)));else if (!kh.vat.some((q2?: any) => maVat(q2) === ds[gan] && q2.o > 0.3)) {
        const ro = kh.vat.find((q2?: any) => !q2.trangTri && q2.o > 0.3);
        if (ro) gan = Math.max(0, ds.indexOf(maVat(ro)));
      }
      const den = Math.PI / 2 - gan * 2 * Math.PI / Math.max(1, ds.length);
      const lech = Math.atan2(Math.sin(den - a), Math.cos(den - a));
      a += lech * 0.16;
      goc[frame] = a;
      tieu[frame] = ds[gan];
    });
    return {
      ds,
      vat,
      goc,
      tieu
    };
  }, [data, chiSo, kieu]);
  if (kieu === "vong-xoay" && vong) {
    const a = vong.goc[f],
      rx = W * 0.32,
      ry = H * 0.2,
      tamY = y + H * 0.43;
    const ds = k.vat.filter((q?: any) => !q.trangTri).map((q?: any) => {
      const i = vong.ds.indexOf(maVat(q)),
        g = a + i * 2 * Math.PI / Math.max(1, vong.ds.length),
        z = (1 + Math.sin(g)) / 2;
      const p = dat(q),
        p0 = dat(vong.vat.get(maVat(q))),
        s = (0.62 + 0.38 * z) * Math.min(W * 0.3, H * 0.58) / 100;
      return {
        q,
        z,
        p: {
          x: cx + Math.cos(g) * rx + (p.x - p0.x) * 0.25,
          y: tamY + Math.sin(g) * ry + (p.y - p0.y) * 0.25,
          co: s
        }
      };
    }).sort((a2?: any, b?: any) => a2.z - b.z);
    return /* @__PURE__ */React.createElement("svg", {
      "data-canh-nguyen-lieu": kieu,
      "data-khung-ve": f,
      width: w,
      height: h,
      style: {
        position: "absolute",
        inset: 0
      }
    }, /* @__PURE__ */React.createElement("g", {
      "data-dao-cu-vong": true
    }, ve({
      vat: k.vat.filter((q?: any) => q.trangTri)
    }, thu(dat, 0.75))), /* @__PURE__ */React.createElement("ellipse", {
      "data-duong-vong": true,
      cx,
      cy: tamY + H * 0.14,
      rx: rx + co * 0.035,
      ry,
      fill: "#d9e7df",
      stroke: "#8aab9c",
      strokeWidth: co * 3e-3
    }), /* @__PURE__ */React.createElement("ellipse", {
      cx,
      cy: tamY + H * 0.14,
      rx: rx * 0.76,
      ry: ry * 0.72,
      fill: nen
    }), ds.map(({
      q,
      z,
      p
    }: any) => /* @__PURE__ */React.createElement("g", {
      key: maVat(q),
      "data-vi-tri-vong": maVat(q),
      "data-do-sau": z,
      "data-dang-chon": maVat(q) === vong.tieu[f] ? "true" : "false",
      opacity: 0.48 + 0.52 * z
    }, /* @__PURE__ */React.createElement("ellipse", {
      cx: p.x,
      cy: p.y + p.co * 48 * q.s[1],
      rx: p.co * 37,
      ry: co * 7e-3,
      fill: "#325b50",
      opacity: ".12"
    }), ve({
      vat: [q]
    }, () => p))), /* @__PURE__ */React.createElement("path", {
      d: `M${cx - co * 0.018},${y + H * 0.94}l${co * 0.018},${-co * 0.025} ${co * 0.018},${co * 0.025}`,
      fill: "#367563"
    }));
  }
  if (kieu === "bang-chuyen") {
    const d2 = thu(dat, 0.82),
      Y = y + H * 0.91,
      R = co * 0.028,
      soConLan = Math.max(2, Math.floor(W / (R * 2)));
    return /* @__PURE__ */React.createElement("svg", {
      "data-canh-nguyen-lieu": kieu,
      "data-khung-ve": f,
      width: w,
      height: h,
      style: {
        position: "absolute",
        inset: 0
      }
    }, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("clipPath", {
      id
    }, /* @__PURE__ */React.createElement("rect", {
      x,
      y,
      width: W,
      height: H * 0.89
    }))), /* @__PURE__ */React.createElement("rect", {
      "data-than-bang": true,
      x,
      y: Y - R,
      width: W,
      height: R * 2,
      rx: R,
      fill: "#3b5361"
    }), Array.from({
      length: soConLan
    }, (_?: any, i?: any) => /* @__PURE__ */React.createElement("circle", {
      key: i,
      "data-con-lan": true,
      cx: x + R + i * (W - 2 * R) / (soConLan - 1),
      cy: Y,
      r: R * 0.62,
      fill: "#8aabb7"
    })), /* @__PURE__ */React.createElement("path", {
      "data-van-bang": true,
      d: `M${x + R},${Y - R}H${x + W - R}`,
      stroke: "#e5c879",
      strokeWidth: co * 7e-3,
      strokeDasharray: `${co * 0.012} ${co * 0.025}`,
      strokeDashoffset: -f * co * 3e-3
    }), /* @__PURE__ */React.createElement("path", {
      d: `M${x + W * 0.1},${Y + R}v${co * 0.025}M${x + W * 0.9},${Y + R}v${co * 0.025}`,
      stroke: "#3b5361",
      strokeWidth: co * 0.012
    }), /* @__PURE__ */React.createElement("g", {
      clipPath: `url(#${id})`
    }, cau > 0 && chuyen < 1 && /* @__PURE__ */React.createElement("g", {
      "data-y-roi-tram": true,
      "data-khung-truoc": khungTruoc,
      transform: `translate(${-chuyen * W},0)`
    }, ve(truoc, d2)), /* @__PURE__ */React.createElement("g", {
      "data-y-o-tram": true,
      transform: `translate(${cau > 0 ? (1 - chuyen) * W : 0},0)`
    }, ve(k, d2))), /* @__PURE__ */React.createElement("path", {
      d: `M${cx - W * 0.34},${y + co * 0.012}v${H * 0.82}M${cx + W * 0.34},${y + co * 0.012}v${H * 0.82}`,
      stroke: "#708995",
      strokeWidth: co * 2e-3,
      strokeDasharray: `${co * 8e-3} ${co * 0.012}`,
      opacity: ".4"
    }));
  }
  const l = x - co * 0.012,
    t = y - co * 0.012,
    bw = W + co * 0.024,
    bh = H + co * 0.024;
  const d = thu(dat, 0.82),
    lat = cau > 0 && chuyen < 1,
    rongTo = W * (1 - chuyen);
  return /* @__PURE__ */React.createElement("svg", {
    "data-canh-nguyen-lieu": kieu,
    "data-khung-ve": f,
    width: w,
    height: h,
    style: {
      position: "absolute",
      inset: 0
    }
  }, /* @__PURE__ */React.createElement("rect", {
    "data-bia-sach": true,
    x: l - co * 0.014,
    y: t + co * 8e-3,
    width: bw + co * 0.028,
    height: bh + co * 0.014,
    rx: co * 0.014,
    fill: "#596e88"
  }), [3, 2, 1].map((i?: any) => /* @__PURE__ */React.createElement("rect", {
    key: i,
    x: l,
    y: t + i * co * 4e-3,
    width: bw,
    height: bh,
    rx: co * 6e-3,
    fill: "#e0d5c0",
    stroke: "#c4b99f",
    strokeWidth: co * 1e-3
  })), /* @__PURE__ */React.createElement("rect", {
    "data-trang-hien-tai": true,
    x: l,
    y: t,
    width: bw,
    height: bh,
    rx: co * 6e-3,
    fill: nen
  }), /* @__PURE__ */React.createElement("path", {
    d: `M${l + co * 0.022},${t}V${t + bh}`,
    stroke: "#c5baa4",
    strokeWidth: co * 3e-3
  }), ve(k, d), lat && /* @__PURE__ */React.createElement("g", {
    "data-to-dang-lat": true,
    "data-trang-cu": cau - 1,
    "data-khung-truoc": khungTruoc
  }, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("clipPath", {
    id
  }, /* @__PURE__ */React.createElement("rect", {
    x,
    y,
    width: rongTo,
    height: H
  }))), /* @__PURE__ */React.createElement("g", {
    clipPath: `url(#${id})`
  }, /* @__PURE__ */React.createElement("rect", {
    x,
    y,
    width: W,
    height: H,
    fill: nen
  }), ve(truoc, d)), /* @__PURE__ */React.createElement("path", {
    d: `M${x + rongTo},${y}Q${x + rongTo + co * 0.07 * Math.sin(chuyen * Math.PI)},${cy} ${x + rongTo},${y + H}`,
    stroke: "#8f805e",
    strokeWidth: co * 0.012 * Math.sin(chuyen * Math.PI) + 1,
    fill: "none",
    opacity: ".25"
  }), /* @__PURE__ */React.createElement("path", {
    "data-nep-lat": true,
    d: `M${x + rongTo},${y}Q${x + rongTo - co * 0.1 * Math.sin(chuyen * Math.PI)},${cy} ${x + rongTo},${y + H}Z`,
    fill: "#e1d7c5"
  })), /* @__PURE__ */React.createElement("path", {
    d: `M${l + bw - co * 0.028},${t}v${co * 0.065}l${-co * 0.012},${-co * 0.012} ${-co * 0.012},${co * 0.012}V${t}`,
    fill: "#b96350"
  }));
}
