import { useKhungMotion } from "./khung-hinh";
import { vungHinhMau } from "../../shared/motion/mau-ke-chuyen";
import { AbsoluteFill, useCurrentFrame } from "remotion";
const canhLuc = (ds?: any, f?: any) => ds.find((c?: any) => f >= c.tu && f < c.den) ?? ds[ds.length - 1];
export function CuonTranh({
  ds,
  ve
}: any) {
  const {
      rong: w,
      cao: h,
      ngang
    }: any = useKhungMotion(),
    f = useCurrentFrame();
  const c = canhLuc(ds, f),
    i = c.chiSo;
  const q = Math.max(0, Math.min(1, (f - c.tu) / Math.min(24, Math.max(1, (c.den - c.tu) * 0.25))));
  const camera = i === 0 ? 0 : i - 1 + q * q * (3 - 2 * q);
  const buoc = ngang ? w : h * 0.54;
  const v = vungHinhMau("cuon-tranh", w, h);
  return /* @__PURE__ */<AbsoluteFill style={{
    clipPath: `inset(${v.tren * 100}% 0 ${(1 - 0.81) * 100}% 0)`
  }}>{ds.map((c2?: any, n?: any) => {
      if (Math.abs(n - camera) >= 1) return null;
      const shift = (n - camera) * buoc,
        frame = Math.max(c2.tu, Math.min(c2.den - 1, f));
      return /* @__PURE__ */<AbsoluteFill key={n} data-tram-tranh={n} data-frame-cuon={frame} style={{
        transform: `translate(${ngang ? shift : 0}px,${ngang ? 0 : shift}px)`,
        clipPath: `inset(${v.tren * 100}% 0 ${(1 - 0.81) * 100}% 0)`
      }}>{ve(c2, frame)} /* @__PURE__ */<svg width={w} height={h} style={{
          position: "absolute",
          inset: 0
        }}> /* @__PURE__ */<path d={ngang ? `M0,${h * 0.785}C${w * 0.3},${h * 0.765} ${w * 0.7},${h * 0.805} ${w},${h * 0.785}` : `M${w * 0.5},${h * 0.27}C${w * 0.96},${h * 0.4} ${w * 0.04},${h * 0.68} ${w * 0.5},${h * 0.81}`} fill="none" stroke="#b66a3d" opacity=".7" strokeWidth={Math.min(w, h) * 3e-3}></path></svg></AbsoluteFill>;
    })}</AbsoluteFill>;
}
