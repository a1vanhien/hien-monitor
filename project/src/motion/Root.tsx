import { MotionVideo } from "./khung/Video";
import { khungMotion, kiemTiLeMotion } from "../shared/motion/ti-le-khung";
import { FPS, H, W } from "../shared/motion/khoa";
import { Composition } from "remotion";
const MAC_DINH = {
  de: "chi-phi-chim",
  phanCanh: {
    tieuDe: "TH\u1EEC",
    canh: [{
      cau: [1],
      mau: "chu-lon",
      thamSo: {
        chu: "TH\u1EEC"
      }
    }]
  },
  moc: {
    tong: 4,
    cau: [{
      loi: "Th\u1EED.",
      batDau: 0.4,
      ketThuc: 2
    }]
  }
};
export const Root = () => /* @__PURE__ */<Composition id="MotionVideo" component={MotionVideo} defaultProps={MAC_DINH} calculateMetadata={({
  props
}: any) => {
  const khung = khungMotion(kiemTiLeMotion(props.tiLeMotion));
  return {
    durationInFrames: Math.ceil(props.moc.tong * FPS),
    width: khung.rong,
    height: khung.cao
  };
}} durationInFrames={120} fps={FPS} width={W} height={H}></Composition>;
