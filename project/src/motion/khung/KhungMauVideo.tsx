import { useKhungMotion } from "./khung-hinh";
import { docDauMauVideo } from "../../shared/motion/bo-mau-video";
import { timMauMotion } from "../../shared/mau-motion";
import { laMauKeChuyen } from "../../shared/motion/mau-ke-chuyen";
import { useCurrentFrame } from "remotion";
export function KhungMauVideo({
  dau,
  ds,
  mau
}: any) {
  const frame = useCurrentFrame(),
    {
      rong: w,
      cao: h
    }: any = useKhungMotion();
  const d = docDauMauVideo(dau);
  if (!d) return null;
  const kieu = timMauMotion(d.id).kieu;
  if (kieu === "giai-thich" || laMauKeChuyen(kieu)) return null;
  const ne = Math.max(2, w / 600);
  return /* @__PURE__ */<svg data-mau-video={d.id} width={w} height={h} style={{
    position: "absolute",
    inset: 0,
    pointerEvents: "none"
  }}>{kieu === "du-lieu" ? /* @__PURE__ */<g fill="none" stroke={mau} strokeWidth={ne} strokeOpacity={0.3}> /* @__PURE__ */<rect x={w * 0.045} y={h * 0.245} width={w * 0.425} height={h * 0.54} rx={w * 0.018}></rect> /* @__PURE__ */<rect x={w * 0.53} y={h * 0.245} width={w * 0.425} height={h * 0.54} rx={w * 0.018}></rect> /* @__PURE__ */<path d={`M${w / 2},${h * 0.28}V${h * 0.75}`} strokeDasharray={`${ne * 3} ${ne * 4}`}></path></g> : /* @__PURE__ */<g stroke={mau} strokeWidth={ne}> /* @__PURE__ */<path d={`M${w * 0.12},${h * 0.805}H${w * 0.88}`} opacity={0.3}></path>{ds.map((c?: any, i?: any) => /* @__PURE__ */<circle key={c.tu} cx={w * (0.12 + 0.76 * (ds.length > 1 ? i / (ds.length - 1) : 0.5))} cy={h * 0.805} r={w * 7e-3} fill={frame >= c.tu ? mau : "transparent"} opacity={frame >= c.tu ? 1 : 0.35}></circle>)}</g>}</svg>;
}
