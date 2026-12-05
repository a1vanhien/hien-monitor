import { useKhungMotion } from "./khung-hinh";
import { dongThoiGian } from "../../shared/motion/phan-canh";
import { CAT_GIAY_API, kiemDuLieuCatGiay, mauNenCatGiay } from "../../shared/motion/cat-giay-minh-hoa";
import { bienGiay, chieuGiay, doSauGiay, hopCacCanhGiay, khungCanhGiay, vongGiay } from "./hinh-minh-hoa-phang";
import { PhuDe } from "./ChuVideo";
import { bangCho } from "../../shared/motion/khoa";
import { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
export function CatGiayMinhHoa({
  data,
  pc,
  moc
}: any) {
  const f = useCurrentFrame(),
    {
      rong: w,
      cao: h,
      ngang
    }: any = useKhungMotion();
  const ds = useMemo(() => dongThoiGian(pc, moc), [pc, moc]);
  const cacBien = useMemo(() => {
    kiemDuLieuCatGiay(data);
    return data.mauVat.map(bienGiay);
  }, [data]);
  const cacHop = useMemo(() => hopCacCanhGiay(data, cacBien), [data, cacBien]);
  const nen = mauNenCatGiay(data.sanKhau.nen);
  const cur = Math.max(0, ds.findIndex((c?: any) => f >= c.tu && f < c.den)),
    i = f >= ds[ds.length - 1].den ? ds.length - 1 : cur;
  const ve = (so?: any, khung?: any) => {
    const {
      tiLe,
      tamX,
      tamY
    }: any = khungCanhGiay(cacHop[so], w, h);
    const px = (x?: any) => w / 2 + (x - tamX) * tiLe;
    const py = (y2?: any) => h * 0.44 - (y2 - tamY) * tiLe;
    const c = data.canh[so],
      k = c.khung[Math.max(0, Math.min(c.khung.length - 1, khung))];
    return /* @__PURE__ */<g>{k.vat.map((v?: any) => ({
        v,
        p: chieuGiay(cacBien[v.m], v, data.mauVat[v.m])
      })).sort((a?: any, b?: any) => doSauGiay(a.p) - doSauGiay(b.p)).map(({
        v,
        p
      }: any, j?: any) => {
        const m = data.mauVat[v.m],
          mau = typeof m.vatLieu === "object" ? m.vatLieu.mau : "#263d53";
        let d = p.map((p2?: any, i2?: any) => `${i2 ? "L" : "M"}${px(p2[0]).toFixed(2)},${py(p2[1]).toFixed(2)}`).join(" ") + (m.hinh === "tube" ? "" : "Z");
        if (m.hinh === "torus") d += " " + chieuGiay(vongGiay(Math.max(0, m.thamSo[0] - m.thamSo[1]), Math.max(0, m.thamSo[0] - m.thamSo[1])), v, m).map((p2?: any, i2?: any) => `${i2 ? "L" : "M"}${px(p2[0]).toFixed(2)},${py(p2[1]).toFixed(2)}`).join(" ") + "Z";
        const rong = m.hinh === "tube" ? m.thamSo[0] * 2 * tiLe * Math.max(v.s[0], v.s[1]) : ngang ? 1.3 : 1.7;
        return /* @__PURE__ */<g key={v.ma ?? j} opacity={v.o} filter={m.hinh === "tube" ? void 0 : "url(#giay-mep)"}>{m.hinh === "tube" ? /* @__PURE__ */<path d={d} fill="none" stroke={mau} strokeWidth={rong} strokeLinejoin="round" strokeLinecap="round"></path> : /* @__PURE__ */<path d={d} fill={mau} fillRule="evenodd" stroke="#f5e9d0" strokeWidth={rong} strokeLinejoin="round"></path>}</g>;
      })}</g>;
  };
  const lt = f - ds[i].tu,
    noi = 12,
    q = Math.min(1, Math.max(0, lt / noi)),
    y = h * (1 - (1 - (1 - q) ** 3));
  return /* @__PURE__ */<AbsoluteFill data-mau-cat-giay={CAT_GIAY_API} style={{
    background: nen,
    overflow: "hidden"
  }}> /* @__PURE__ */<svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{
      position: "absolute",
      inset: 0
    }}> /* @__PURE__ */<defs> /* @__PURE__ */<filter id="giay-mep" x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB"> /* @__PURE__ */<feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves={2} seed={19} result="hat-mep"></feTurbulence> /* @__PURE__ */<feDisplacementMap in="SourceGraphic" in2="hat-mep" scale={ngang ? 2.5 : 3.5} xChannelSelector="R" yChannelSelector="G"></feDisplacementMap> /* @__PURE__ */<feDropShadow dx="1.1" dy="2.5" stdDeviation="1.4" floodColor="#493f32" floodOpacity=".15"></feDropShadow></filter> /* @__PURE__ */<filter id="giay-hat"> /* @__PURE__ */<feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves={3} seed={7}></feTurbulence> /* @__PURE__ */<feColorMatrix type="saturate" values="0"></feColorMatrix></filter> /* @__PURE__ */<clipPath id="giay-noi"> /* @__PURE__ */<path d={`M0 ${y} ${Array.from({
            length: 31
          }, (_?: any, j?: any) => `L${w * j / 30} ${y + Math.sin(j * 2.7) * 3}`).join(" ")} L${w} ${h}L0 ${h}Z`}></path></clipPath></defs>{i > 0 && q < 1 && ve(i - 1, data.canh[i - 1].khung.length - 1)} /* @__PURE__ */<g clipPath={i > 0 && q < 1 ? "url(#giay-noi)" : void 0}> /* @__PURE__ */<rect width={w} height={h} fill={nen}></rect>{ve(i, f - ds[i].tu)}</g> /* @__PURE__ */<rect width={w} height={h} filter="url(#giay-hat)" opacity=".11" style={{
        mixBlendMode: "multiply"
      }}></rect></svg> /* @__PURE__ */<PhuDe pc={pc} moc={moc} bang={bangCho("tim")} giay={true}></PhuDe></AbsoluteFill>;
}
