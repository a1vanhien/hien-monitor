import { useKhungMotion } from "./khung-hinh";
import { MUC_NGUOI_QUE, NEN_NGUOI_QUE, NHAN_NGUOI_QUE, kiemDuLieuNguoiQue } from "../../shared/motion/nguoi-que";
import { NEN_NET_TAY, kiemDuLieuNetTay } from "../../shared/motion/minh-hoa-net-tay";
import { dongThoiGian } from "../../shared/motion/phan-canh";
import { bienGiay, chieuGiay, doSauGiay, hopCacCanhGiay, khungCanhGiay, vongGiay } from "./hinh-minh-hoa-phang";
import { PhuDe } from "./ChuVideo";
import { bangCho } from "../../shared/motion/khoa";
import { Fragment, useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
export function MinhHoaNetTay({
  data,
  pc,
  moc,
  nguoiQue = false
}: any) {
  const f = useCurrentFrame(),
    {
      rong: w,
      cao: h,
      ngang
    }: any = useKhungMotion();
  const nen = nguoiQue ? NEN_NGUOI_QUE : NEN_NET_TAY;
  const muc = nguoiQue ? MUC_NGUOI_QUE : "#403d32";
  const ds = useMemo(() => dongThoiGian(pc, moc), [pc, moc]);
  const bien = useMemo(() => {
    (nguoiQue ? kiemDuLieuNguoiQue : kiemDuLieuNetTay)(data);
    return data.mauVat.map(bienGiay);
  }, [data, nguoiQue]);
  const hop = useMemo(() => hopCacCanhGiay(data, bien), [data, bien]);
  const i = Math.max(0, ds.findIndex((c?: any) => f >= c.tu && f < c.den));
  const so = f >= ds[ds.length - 1].den ? ds.length - 1 : i;
  const ve = (n?: any, khung?: any) => {
    const {
      tiLe,
      tamX,
      tamY
    }: any = khungCanhGiay(hop[n], w * 0.96, h * 0.96);
    const px = (x?: any) => w / 2 + (x - tamX) * tiLe;
    const py = (y?: any) => h * 0.44 - (y - tamY) * tiLe;
    const c = data.canh[n],
      k = c.khung[Math.max(0, Math.min(c.khung.length - 1, khung))];
    const net = nguoiQue ? Math.max(3, tiLe * 0.026) : ngang ? 2.4 : 2.8;
    const lop = k.vat.map((v?: any) => {
      const m = data.mauVat[v.m],
        p = chieuGiay(bien[v.m], v, m);
      return {
        v,
        m,
        p
      };
    }).sort((a?: any, b?: any) => doSauGiay(a.p) - doSauGiay(b.p));
    return /* @__PURE__ */<g>{lop.map(({
        v,
        m,
        p
      }: any, j?: any) => {
        const mau = typeof m.vatLieu === "object" ? m.vatLieu.mau : muc;
        const duong = (diem?: any, lech: any = false) => diem.map((p2?: any, a?: any) => {
          const dx = lech ? Math.sin(a * 1.71 + v.m * 2.3) * net * 0.38 : 0;
          const dy = lech ? Math.cos(a * 2.13 + v.m) * net * 0.38 : 0;
          return `${a ? "L" : "M"}${(px(p2[0]) + dx).toFixed(2)},${(py(p2[1]) + dy).toFixed(2)}`;
        }).join(" ") + (m.hinh === "tube" ? "" : "Z");
        let d = duong(p),
          phu = nguoiQue ? "" : duong(p, true);
        if (m.hinh === "torus") {
          const r = Math.max(0, m.thamSo[0] - m.thamSo[1]),
            lo = chieuGiay(vongGiay(r, r), v, m);
          d += " " + duong(lo);
          if (!nguoiQue) phu += " " + duong(lo, true);
        }
        const tube = m.hinh === "tube";
        return /* @__PURE__ */<g key={v.ma ?? j} opacity={v.o} strokeLinecap="round" strokeLinejoin="round"> /* @__PURE__ */<path d={d} fill={tube ? "none" : mau} fillRule="evenodd" stroke={tube ? mau : muc} strokeWidth={tube ? Math.max(net * 0.7, m.thamSo[0] * 2 * tiLe * (nguoiQue ? v.s[1] : Math.max(v.s[0], v.s[1]))) : net}></path>{!tube && !nguoiQue && /* @__PURE__ */<path d={phu} fill="none" stroke="#514736" opacity={0.3} strokeWidth={net * 0.48}></path>}</g>;
      })}</g>;
  };
  const lt = f - ds[so].tu,
    q = nguoiQue ? 1 : Math.min(1, Math.max(0, lt / 9));
  return /* @__PURE__ */<AbsoluteFill data-mau-net-tay={nguoiQue ? void 0 : "1"} data-mau-nguoi-que={nguoiQue ? "1" : void 0} style={{
    background: nen,
    overflow: "hidden"
  }}> /* @__PURE__ */<svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{
      position: "absolute",
      inset: 0
    }}>{!nguoiQue && /* @__PURE__ */<defs> /* @__PURE__ */<filter id="net-tay-hat"> /* @__PURE__ */<feTurbulence type="fractalNoise" baseFrequency=".48" numOctaves={3} seed={31}></feTurbulence> /* @__PURE__ */<feColorMatrix type="saturate" values="0"></feColorMatrix></filter> /* @__PURE__ */<radialGradient id="net-tay-giay"> /* @__PURE__ */<stop stopColor="#fffcf0" stopOpacity=".25"></stop> /* @__PURE__ */<stop offset="1" stopColor="#bba275" stopOpacity=".15"></stop></radialGradient></defs>}{so > 0 && q < 1 && /* @__PURE__ */<g opacity={1 - q}>{ve(so - 1, data.canh[so - 1].khung.length - 1)}</g>} /* @__PURE__ */<g opacity={so ? q : 1}>{ve(so, f - ds[so].tu)}</g>{!nguoiQue && /* @__PURE__ */<Fragment> /* @__PURE__ */<rect width={w} height={h} fill="url(#net-tay-giay)"></rect> /* @__PURE__ */<rect width={w} height={h} filter="url(#net-tay-hat)" opacity=".095" style={{
          mixBlendMode: "multiply"
        }}></rect></Fragment>}</svg> /* @__PURE__ */<PhuDe pc={pc} moc={moc} bang={bangCho("luc")} netTay={!nguoiQue} phongCach={nguoiQue ? {
      nen,
      chu: muc,
      nhan: NHAN_NGUOI_QUE
    } : void 0}></PhuDe></AbsoluteFill>;
}
