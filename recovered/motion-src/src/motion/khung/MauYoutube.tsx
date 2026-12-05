const veNet = at.generator();
function hatGiong(s?: any) {
  let n = 7;
  for (const c of s) n = n * 31 + c.charCodeAt(0) >>> 0;
  return n % 2147483646 + 1;
}
function MauYoutube({
  data,
  pc,
  moc,
  mau
}: any) {
  const f = (0, esm.useCurrentFrame)(),
    {
      rong: w,
      cao: h
    }: any = useKhungMotion();
  const ds = (0, react.useMemo)(() => dongThoiGian(pc, moc), [pc, moc]);
  (0, react.useMemo)(() => kiemDuLieuMauYoutube(data, mau), [data, mau]);
  let so = ds.findIndex((c?: any) => f >= c.tu && f < c.den);
  if (so < 0) so = f >= ds[ds.length - 1].den ? ds.length - 1 : 0;
  const cf = Math.max(0, Math.min(data.canh[so].khung.length - 1, f - ds[so].tu));
  return /* @__PURE__ */React.createElement(esm.AbsoluteFill, {
    "data-mau-youtube": mau.id,
    style: {
      background: mau.nen,
      overflow: "hidden"
    }
  }, laMauYoutube3D(mau) ? /* @__PURE__ */React.createElement(HinhKhoi, {
    data,
    so,
    f: cf,
    w,
    h,
    mau
  }) : /* @__PURE__ */React.createElement(HinhPhang, {
    data,
    so,
    f: cf,
    w,
    h,
    mau
  }), /* @__PURE__ */React.createElement(PhuDe, {
    pc,
    moc,
    bang: bangCho("luc"),
    phongCach: {
      nen: mau.nen,
      chu: mau.muc,
      nhan: ["#142c44", "#102a43", "#142b3d", "#11263e", "#171e37", "#1e2843"].includes(mau.nen) ? "#f2c77e" : "#9c542f"
    }
  }));
}
function HinhKhoi({
  data,
  so,
  f,
  w,
  h,
  mau
}: any) {
  const iso = mau.kieuVe === "dang-cu";
  return /* @__PURE__ */React.createElement(ThreeCanvas, {
    width: w,
    height: h,
    shadows: true,
    camera: {
      position: [0, 3, 12],
      fov: 54
    },
    style: {
      position: "absolute",
      inset: 0
    }
  }, /* @__PURE__ */React.createElement("color", {
    attach: "background",
    args: [mau.nen]
  }), /* @__PURE__ */React.createElement("ambientLight", {
    intensity: 0.85
  }), /* @__PURE__ */React.createElement("directionalLight", {
    position: [-4, 8, 6],
    intensity: 2.3,
    castShadow: true
  }), iso && /* @__PURE__ */React.createElement(MayDangCu, {
    data,
    so,
    w,
    h
  }), /* @__PURE__ */React.createElement(CanhCode, {
    data,
    chiSo: so,
    f,
    bang: bangCho("luc"),
    hoatHinh: "hoat-hinh",
    giuMay: iso
  }));
}
function MayDangCu({
  data,
  so,
  w,
  h
}: any) {
  const set = useThree((s?: any) => s.set),
    cameraCu = useThree((s?: any) => s.camera);
  const camera = (0, react.useMemo)(() => {
    const bao = baoCanhCode(data, so).getBoundingSphere(new Sphere()),
      c = new OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 1e4);
    c.zoom = Math.min(w, h) * 0.72 / Math.max(1, bao.radius * 2);
    c.position.copy(bao.center).addScalar(Math.max(9, bao.radius * 3));
    c.lookAt(bao.center);
    c.updateProjectionMatrix();
    return c;
  }, [data, so, w, h]);
  (0, react.useLayoutEffect)(() => {
    const cu = cameraCu;
    set({
      camera
    });
    return () => set({
      camera: cu
    });
  }, [set, camera]);
  return null;
}
function HinhPhang({
  data,
  so,
  f,
  w,
  h,
  mau
}: any) {
  const bien = (0, react.useMemo)(() => data.mauVat.map(bienGiay), [data]);
  const hop = (0, react.useMemo)(() => hopCacCanhGiay(data, bien), [data, bien]);
  const fit = khungCanhGiay(hop[so], w, h * 0.93),
    khung = data.canh[so].khung[f];
  const camera = canKhungDienAnh(fit, hop[so], w, h, khung.mayQuay);
  const phongKhoaHoc = mau.kieuVe === "khoa-hoc",
    zoom = Math.max(0.7, Math.min(3, 12 / Math.max(4, Math.abs(khung.mayQuay.viTri[2] - khung.mayQuay.nhin[2]))));
  const tiLe = phongKhoaHoc ? fit.tiLe * zoom : ["cam-xuc", "cau-do"].includes(mau.kieuVe) ? camera.tiLe : fit.tiLe;
  const tamX = phongKhoaHoc ? khung.mayQuay.nhin[0] : ["cam-xuc", "cau-do"].includes(mau.kieuVe) ? camera.tamX : fit.tamX;
  const tamY = phongKhoaHoc ? khung.mayQuay.nhin[1] : ["cam-xuc", "cau-do"].includes(mau.kieuVe) ? camera.tamY : fit.tamY;
  const px = (x?: any) => w / 2 + (x - tamX) * tiLe,
    py = (y?: any) => h * 0.44 - (y - tamY) * tiLe;
  const netTay = mau.kieuVe === "paint" || mau.kieuVe === "nhat-ky";
  const lop = (0, react.useMemo)(() => {
    const duong = (v?: any) => {
      const m = data.mauVat[v.m],
        p = chieuGiay(bien[v.m], v, m);
      const noi = (ps?: any) => ps.map((q?: any, i?: any) => `${i ? "L" : "M"}${px(q[0]).toFixed(2)},${py(q[1]).toFixed(2)}`).join(" ") + (m.hinh === "tube" ? "" : "Z");
      let d = noi(p);
      if (m.hinh === "torus") {
        const r = Math.max(0, m.thamSo[0] - m.thamSo[1]);
        d += " " + noi(chieuGiay(vongGiay(r, r), v, m));
      }
      return {
        d,
        net: m.hinh === "tube" ? Math.max(0.65, m.thamSo[0] * 2 * tiLe * v.s[1]) : Math.max(0.65, tiLe * 0.012),
        mau: typeof m.vatLieu === "object" ? m.vatLieu.mau : mau.muc,
        tube: m.hinh === "tube"
      };
    };
    const ve = (v?: any, j?: any, vet2: any = false) => {
      if (v.o <= 1e-3 || v.ma === "ms-vung-soi") return null;
      const p = duong(v),
        key = (v.ma ?? j) + (vet2 ? "-vet" : "");
      if (netTay && !vet2) {
        const paths = veNet.toPaths(veNet.path(p.d, {
          seed: hatGiong(String(key)),
          roughness: mau.kieuVe === "nhat-ky" ? 0.75 : 0.45,
          bowing: 0.4,
          stroke: p.tube ? p.mau : mau.muc,
          strokeWidth: p.net,
          fill: p.tube ? void 0 : p.mau,
          fillStyle: mau.kieuVe === "nhat-ky" ? "hachure" : "solid",
          hachureGap: Math.max(3, tiLe * 0.06),
          fillWeight: 1.1
        }));
        return /* @__PURE__ */React.createElement("g", {
          key,
          opacity: v.o
        }, paths.map((q?: any, i?: any) => /* @__PURE__ */React.createElement("path", {
          key: i,
          d: q.d,
          stroke: q.stroke,
          strokeWidth: q.strokeWidth,
          fill: q.fill,
          fillRule: "evenodd"
        })));
      }
      return /* @__PURE__ */React.createElement("path", {
        key,
        d: p.d,
        opacity: v.o,
        fill: p.tube ? "none" : p.mau,
        fillRule: "evenodd",
        stroke: p.tube ? p.mau : mau.muc,
        strokeWidth: p.net,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      });
    };
    const ordered = khung.vat.map((v?: any) => ({
      v,
      z: doSauGiay(chieuGiay(bien[v.m], v, data.mauVat[v.m], false))
    })).sort((a?: any, b?: any) => a.z - b.z);
    const vet = mau.kieuVe === "hanh-dong" ? [8, 4].filter((n?: any) => f >= n).map((n?: any) => /* @__PURE__ */React.createElement("g", {
      key: n,
      opacity: n === 8 ? 0.1 : 0.2
    }, data.canh[so].khung[f - n].vat.filter((v?: any) => {
      var _a;
      return ((_a = v.ma) == null ? void 0 : _a.startsWith("dv-")) && !v.trangTri;
    }).map((v?: any, j?: any) => ve(v, j, true)))) : null;
    return {
      vet,
      hinh: ordered.map(({
        v
      }: any, j?: any) => ve(v, j)),
      bong: ordered.filter(({
        v
      }: any) => !v.trangTri).map(({
        v
      }: any, j?: any) => {
        const p = duong(v);
        return /* @__PURE__ */React.createElement("path", {
          key: j,
          d: p.d,
          fill: p.tube ? "none" : "#0e1525",
          stroke: "#0e1525",
          strokeWidth: p.net,
          fillRule: "evenodd"
        });
      })
    };
  }, [data, bien, khung, so, f, tiLe, tamX, tamY, w, h, mau, netTay]);
  const soi = khung.vat.find((v?: any) => v.ma === "ms-vung-soi");
  return /* @__PURE__ */React.createElement("svg", {
    width: w,
    height: h,
    viewBox: `0 0 ${w} ${h}`,
    style: {
      position: "absolute",
      inset: 0
    }
  }, /* @__PURE__ */React.createElement("defs", null, /* @__PURE__ */React.createElement("pattern", {
    id: "yt-dong-so",
    width: w,
    height: Math.max(26, h * 0.038),
    patternUnits: "userSpaceOnUse"
  }, /* @__PURE__ */React.createElement("path", {
    d: `M0 1H${w}`,
    stroke: "#a9c4cb",
    strokeWidth: "1",
    opacity: ".35"
  })), soi && /* @__PURE__ */React.createElement("mask", {
    id: "yt-vung-soi"
  }, /* @__PURE__ */React.createElement("rect", {
    width: w,
    height: h,
    fill: "white"
  }), /* @__PURE__ */React.createElement("circle", {
    cx: px(soi.p[0]),
    cy: py(soi.p[1]),
    r: soi.s[0] * tiLe,
    fill: "black"
  }))), mau.kieuVe === "nhat-ky" && /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement("rect", {
    width: w,
    height: h,
    fill: "url(#yt-dong-so)"
  }), /* @__PURE__ */React.createElement("path", {
    d: `M${w * 0.08} 0V${h}`,
    stroke: "#dfaaa1",
    strokeWidth: "2"
  })), mau.kieuVe === "muc" && /* @__PURE__ */React.createElement("g", {
    opacity: ".23",
    transform: `translate(${w * 0.22} ${h * 0.6}) skewX(-38) scale(1 .35) translate(0 ${-h * 0.6})`
  }, lop.bong), lop.vet, lop.hinh, mau.kieuVe === "cau-do" && soi && /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement("rect", {
    width: w,
    height: h,
    fill: "#050c21",
    opacity: ".65",
    mask: "url(#yt-vung-soi)"
  }), /* @__PURE__ */React.createElement("circle", {
    cx: px(soi.p[0]),
    cy: py(soi.p[1]),
    r: soi.s[0] * tiLe,
    fill: "none",
    stroke: "#e8c98b",
    strokeWidth: "2"
  })));
}
