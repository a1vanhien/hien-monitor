import { useKhungMotion } from "./khung-hinh";
import { baoCanhCode, canMayChuTheCode } from "./can-khung-code";
import { vungHinhMau } from "../../shared/motion/mau-ke-chuyen";
import { taoHinh } from "./hinh-hoc-code";
import { tuongPhanCode } from "../../shared/motion/bo-cuc-code";
import { useMemo } from "react";
import { EdgesGeometry, Euler, Matrix4, PerspectiveCamera, Quaternion, Vector3 } from "three";
function noiNet(a?: any) {
  var _a;
  const diem = /* @__PURE__ */new Map(),
    canh = /* @__PURE__ */new Map();
  const khoa = (p?: any) => p.map((n?: any) => n.toFixed(5)).join(",");
  const ds: any[] = [];
  for (let i = 0; i < a.length; i += 6) {
    const p = Array.from(a.slice(i, i + 3)),
      q = Array.from(a.slice(i + 3, i + 6)),
      x = khoa(p),
      y = khoa(q),
      n = ds.length;
    diem.set(x, p);
    diem.set(y, q);
    ds.push([x, y]);
    canh.set(x, [...(canh.get(x) ?? []), n]);
    canh.set(y, [...(canh.get(y) ?? []), n]);
  }
  const daVe: Set<any> = /* @__PURE__ */new Set(),
    net: any[] = [];
  for (let i = 0; i < ds.length; i++) {
    if (daVe.has(i)) continue;
    let x = ds[i][0];
    const duong = [diem.get(x)];
    while (true) {
      const n = (_a = canh.get(x)) == null ? void 0 : _a.find((j?: any) => !daVe.has(j));
      if (n === void 0) break;
      daVe.add(n);
      x = ds[n][0] === x ? ds[n][1] : ds[n][0];
      duong.push(diem.get(x));
    }
    if (duong.length > 1) net.push(duong);
  }
  return net;
}
export function CanhNetVe({
  data,
  chiSo,
  f
}: any) {
  const {
      rong: w,
      cao: h
    }: any = useKhungMotion(),
    c = data.canh[chiSo],
    k = c == null ? void 0 : c.khung[f];
  if (!k) throw new Error("Thi\u1EBFu khung ph\xE1c th\u1EA3o \u0111\xE3 ki\u1EC3m.");
  const canh = useMemo(() => {
    const hop = baoCanhCode(data, chiSo, true, false);
    const may = canMayChuTheCode(hop, c.khung[0].mayQuay, w, h, "chu-tren", vungHinhMau("phac-thao", w, h));
    const camera = new PerspectiveCamera(54, w / h, 0.01, 2e3);
    (camera.position.set as any)(...may.viTri);
    (camera.lookAt as any)(...may.nhin);
    camera.updateMatrixWorld();
    const net = /* @__PURE__ */new Map();
    const xuatHien = /* @__PURE__ */new Map();
    c.khung.forEach((q?: any, frame?: any) => q.vat.forEach((v?: any, n?: any) => {
      const ma = v.ma ?? String(n);
      if (v.o > 0.08 && v.s.every((s?: any) => s > 0) && !xuatHien.has(ma)) xuatHien.set(ma, frame);
    }));
    return {
      camera,
      net,
      xuatHien
    };
  }, [data, chiSo, w, h, c]);
  const co = Math.min(w, h),
    matrix = new Matrix4(),
    p = new Vector3();
  const netVe = k.vat.flatMap((v?: any, i?: any) => {
    if (v.trangTri || v.o <= 0.025 || v.s.some((s?: any) => s <= 0)) return [];
    let net = canh.net.get(v.m);
    if (!net) {
      const m = data.mauVat[v.m];
      if (m.hinh === "sphere") net = [Array.from({
        length: 65
      }, (_?: any, i2?: any) => [Math.cos(i2 * Math.PI / 32) * m.thamSo[0], Math.sin(i2 * Math.PI / 32) * m.thamSo[0], 0])];else {
        const geo = taoHinh(m),
          edges = new EdgesGeometry(geo, 25);
        net = noiNet(new Float32Array(edges.getAttribute("position").array));
        edges.dispose();
        geo.dispose();
      }
      if (!net.length) throw new Error(`H\xECnh ${m.hinh} ch\u01B0a c\xF3 n\xE9t r\xF5 cho Ph\xE1c th\u1EA3o; \u0111\u1ED5i sang extrude m\u1ECFng ho\u1EB7c \u0111\u01B0\u1EDDng tube/segment, kh\xF4ng d\xF9ng kh\u1ED1i tr\u01A1n kh\xF4ng c\xF3 c\u1EA1nh.`);
      canh.net.set(v.m, net);
    }
    matrix.compose(new Vector3(...v.p), new Quaternion().setFromEuler(new Euler(...v.r)), new Vector3(...v.s));
    const duong = net.map((a?: any) => a.map((q?: any, j?: any) => {
      p.set(q[0], q[1], q[2]).applyMatrix4(matrix).project(canh.camera);
      return `${j === 0 ? "M" : "L"}${((p.x + 1) * w / 2).toFixed(2)},${((1 - p.y) * h / 2).toFixed(2)}`;
    }).join(""));
    const chat = data.mauVat[v.m].vatLieu;
    const mau = typeof chat === "object" && tuongPhanCode(chat.mau, "#f7f4eb") >= 3 ? chat.mau : "#263b43";
    const tienDo = Math.max(0, Math.min(1, (f - (canh.xuatHien.get(v.ma ?? String(i)) ?? 0)) / 22));
    return [/* @__PURE__ */<g key={v.ma ?? i} opacity={v.o} data-net-vat={v.m}>{duong.map((d?: any, n?: any) => /* @__PURE__ */<g key={n}> /* @__PURE__ */<path d={d} fill="none" stroke={mau} opacity=".10" strokeWidth={co * 7e-3} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - tienDo}></path> /* @__PURE__ */<path d={d} fill="none" stroke={mau} strokeWidth={co * 24e-4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - tienDo}></path></g>)}</g>];
  });
  return /* @__PURE__ */<svg data-canh-net-ve={true} width={w} height={h} style={{
    position: "absolute",
    inset: 0
  }}> /* @__PURE__ */<defs> /* @__PURE__ */<filter id="net-muc-tu-nhien"> /* @__PURE__ */<feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="2" seed="11" result="hat"></feTurbulence> /* @__PURE__ */<feDisplacementMap in="SourceGraphic" in2="hat" scale="1.25"></feDisplacementMap></filter></defs> /* @__PURE__ */<g filter="url(#net-muc-tu-nhien)">{netVe}</g></svg>;
}
