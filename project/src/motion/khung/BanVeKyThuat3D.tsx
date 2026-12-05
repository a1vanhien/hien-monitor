import { useKhungMotion } from "./khung-hinh";
import { dongThoiGian } from "../../shared/motion/phan-canh";
import { duLieuBanVe3D } from "../../shared/motion/ban-ve-ky-thuat-3d";
import { MoiTruong } from "./chung3d";
import { CanhCode } from "./CanhCode";
import { bangCho } from "../../shared/motion/khoa";
import { PhuDe } from "./ChuVideo";
import { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
export function BanVeKyThuat3D({
  data,
  pc,
  moc
}: any) {
  const f = useCurrentFrame(),
    {
      rong: w,
      cao: h,
      ngang
    }: any = useKhungMotion(),
    ds = useMemo(() => dongThoiGian(pc, moc), [pc, moc]),
    hinh = useMemo(() => duLieuBanVe3D(data), [data]);
  const cur = Math.max(0, ds.findIndex((c?: any) => f >= c.tu && f < c.den)),
    i = f >= ds[ds.length - 1].den ? ds.length - 1 : cur;
  return /* @__PURE__ */<AbsoluteFill style={{
    background: "#e8dfcb"
  }}> /* @__PURE__ */<ThreeCanvas width={w} height={h} shadows={true} camera={{
      fov: 54,
      near: 0.1,
      far: 200,
      position: [8, 6, 10]
    }} style={{
      position: "absolute",
      inset: 0
    }}> /* @__PURE__ */<MoiTruong></MoiTruong> /* @__PURE__ */<CanhCode data={hinh} chiSo={i} f={Math.max(0, Math.min(hinh.canh[i].khung.length - 1, f - ds[i].tu))} bang={bangCho("vang")} banVeKyThuat={true}></CanhCode></ThreeCanvas> /* @__PURE__ */<div style={{
      position: "absolute",
      left: w * 0.045,
      top: h * 0.045,
      color: "#342f2b",
      borderTop: "2px solid #746955",
      paddingTop: 12
    }}> /* @__PURE__ */<div style={{
        fontFamily: "InterMotion",
        fontSize: ngang ? 16 : 20,
        letterSpacing: 4
      }}>TUNGDV MOTION · BỘ SƯU TẬP</div> /* @__PURE__ */<div style={{
        fontFamily: "Georgia,serif",
        fontSize: ngang ? 45 : 52,
        marginTop: 8
      }}>{pc.tieuDe}</div> /* @__PURE__ */<div style={{
        fontFamily: "InterMotion",
        fontSize: ngang ? 17 : 21,
        letterSpacing: 2,
        marginTop: 8
      }}>BẢN VẼ KỸ THUẬT · MÔ HÌNH 3D</div></div> /* @__PURE__ */<div aria-hidden="true" style={{
      position: "absolute",
      inset: "3%",
      border: "1px solid #95877388",
      pointerEvents: "none"
    }}></div> /* @__PURE__ */<PhuDe pc={pc} moc={moc} bang={bangCho("vang")} netTay={true}></PhuDe></AbsoluteFill>;
}
