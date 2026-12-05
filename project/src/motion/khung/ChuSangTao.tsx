import { useKhungMotion } from "./khung-hinh";
import { VeChuTheoMau } from "./VeChuTheoMau";
import { Fragment } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
export function ChuSangTao({
  pc,
  moc,
  mau,
  myThuat,
  canLeTheoCo = false
}: any) {
  var _a;
  const {
      rong: W,
      cao: H,
      ngang
    }: any = useKhungMotion(),
    f = useCurrentFrame(),
    {
      fps
    }: any = useVideoConfig(),
    t = f / fps;
  const ben = ngang && !!myThuat && myThuat.boCuc !== "chu-tren",
    rong = ben ? W * 0.235 : W * 0.9,
    left = ben ? W * ((myThuat == null ? void 0 : myThuat.boCuc) === "chu-phai" ? 0.745 : 0.025) : W * 0.05;
  const i = moc.cau.findIndex((c?: any) => t >= c.batDau && t < c.ketThuc);
  let cum;
  if (i >= 0) {
    const c = moc.cau[i],
      soTu = (_a = mau.phuDe.trinhBay) == null ? void 0 : _a.soTu,
      ds = pc.cumPhuDe[i].flatMap((s?: any) => {
        if (!soTu) return [s];
        const tu2 = s.trim().split(/\s+/),
          cum2: any[] = [];
        for (let j = 0; j < tu2.length; j += soTu) cum2.push(tu2.slice(j, j + soTu).join(" "));
        return cum2;
      }),
      tong = ds.reduce((n?: any, s?: any) => n + s.length, 0);
    let tu = c.batDau;
    for (const loi of ds) {
      const den = tu + (c.ketThuc - c.batDau) * loi.length / tong;
      if (t >= tu && t < den) {
        cum = {
          loi,
          tu,
          den
        };
        break;
      }
      tu = den;
    }
  }
  return /* @__PURE__ */<Fragment> /* @__PURE__ */<div style={{
      position: "absolute",
      left,
      top: H * (ben ? 0.2 : 0.035),
      width: rong,
      display: "flex",
      flexDirection: "column",
      gap: H * 8e-3
    }}> /* @__PURE__ */<VeChuTheoMau W={W} H={H} text={pc.nhanChuDe} k={mau.nhan} giay={t} dai={moc.tong} rong={rong} cao={H * (ben ? 0.065 : 0.035)} canh={ben ? "trai" : "giua"} canLeTheoCo={canLeTheoCo}></VeChuTheoMau> /* @__PURE__ */<VeChuTheoMau W={W} H={H} text={pc.tieuDe} k={mau.tieuDe} giay={t} dai={moc.tong} rong={rong} cao={H * (ben ? 0.25 : 0.09)} canh={ben ? "trai" : "giua"} canLeTheoCo={canLeTheoCo}></VeChuTheoMau>{pc.dongPhu && /* @__PURE__ */<VeChuTheoMau W={W} H={H} text={pc.dongPhu} k={mau.dongPhu} giay={t} dai={moc.tong} rong={rong} cao={H * (ben ? 0.07 : 0.045)} canh={ben ? "trai" : "giua"} canLeTheoCo={canLeTheoCo}></VeChuTheoMau>}</div>{cum && /* @__PURE__ */<div style={{
      position: "absolute",
      left: W * 0.05,
      top: H * 0.84,
      width: W * 0.9
    }}> /* @__PURE__ */<VeChuTheoMau W={W} H={H} text={cum.loi} k={mau.phuDe} giay={t - cum.tu} dai={cum.den - cum.tu} rong={W * 0.9} cao={H * 0.105} canLeTheoCo={canLeTheoCo}></VeChuTheoMau></div>}</Fragment>;
}
