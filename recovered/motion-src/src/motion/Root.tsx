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
const Root = () => /* @__PURE__ */React.createElement(esm.Composition, {
  id: "MotionVideo",
  component: MotionVideo,
  defaultProps: MAC_DINH,
  calculateMetadata: ({
    props
  }: any) => {
    const khung = khungMotion(kiemTiLeMotion(props.tiLeMotion));
    return {
      durationInFrames: Math.ceil(props.moc.tong * FPS),
      width: khung.rong,
      height: khung.cao
    };
  },
  durationInFrames: 120,
  fps: FPS,
  width: W,
  height: H
});
