import { GianDen, MayQuay, San } from "../khung/chung3d";
import { BO_CUC, PHONG, W } from "../../shared/motion/khoa";
import { interpolate, random, spring } from "remotion";
import { AdditiveBlending, DoubleSide } from "three";
const DAP = 4;
export const chuLon = {
  San3D: ({
    f,
    d,
    bang,
    chieu
  }: any) => {
    const sau = f - DAP;
    const rung = sau >= 0 && sau < 14 ? (1 - sau / 14) * 0.08 : 0;
    const k = f / d;
    return /* @__PURE__ */<group> /* @__PURE__ */<MayQuay pos={[Math.sin(k * 0.3 * chieu) * 6.5 + (random(`ru${f}`) - 0.5) * rung, interpolate(k, [0, 1], [1.5, 1.9]) + (random(`rv${f}`) - 0.5) * rung, interpolate(k, [0, 1], [6.8, 5.6])]} nhin={[0, 1.4, 0]}></MayQuay> /* @__PURE__ */<San></San>{[0, 7, 15].map((tre?: any, i?: any) => {
        const t = sau - tre;
        if (t < 0) return null;
        const r = 0.3 + t * 0.22;
        const mo = Math.max(0, 1 - t / 40);
        return /* @__PURE__ */<mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}> /* @__PURE__ */<ringGeometry args={[r, r + 0.08 + t * 4e-3, 128]}></ringGeometry> /* @__PURE__ */<meshBasicMaterial color={bang.nhan} transparent={true} opacity={mo * 0.9} blending={AdditiveBlending} depthWrite={false} side={DoubleSide} toneMapped={false}></meshBasicMaterial></mesh>;
      })}{sau >= 0 && Array.from({
        length: 70
      }, (_?: any, i?: any) => {
        const t = sau / 30;
        const a = random(`ca${i}`) * Math.PI * 2;
        const v = 1.5 + random(`cv${i}`) * 3.5;
        const vy = 1 + random(`cy${i}`) * 3;
        const y = 1.2 + vy * t - 2.2 * t * t;
        if (y < 0) return null;
        return /* @__PURE__ */<mesh key={i} position={[Math.cos(a) * v * t, y, Math.sin(a) * v * t * 0.6]}> /* @__PURE__ */<sphereGeometry args={[0.025 + random(`cr${i}`) * 0.03, 8, 8]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color={i % 4 ? bang.den : bang.nhan} transparent={true} opacity={Math.max(0, 1 - t * 0.7)} toneMapped={false}></meshBasicMaterial></mesh>;
      })} /* @__PURE__ */<GianDen bang={bang} nhan={interpolate(sau, [0, 4, 30], [0, 1, 0.35], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      })} tam={[0, 1, 0]}></GianDen></group>;
  },
  Chu2D: ({
    p,
    f,
    fps,
    bang
  }: any) => {
    const s = spring({
      frame: f - DAP,
      fps,
      config: {
        damping: 9,
        stiffness: 160
      }
    });
    const dong = p.chu.split("\n");
    const dai = Math.max(...dong.map((x?: any) => x.length));
    const co = Math.min(150, 920 / (dai * 0.62));
    const mau = p.mau === "nhan" ? bang.nhan : p.mau === "canh-bao" ? bang.canhBao : "#ffffff";
    const quang = p.mau === "trang" ? bang.quang : p.mau === "nhan" ? bang.quang : "255,59,31";
    return /* @__PURE__ */<div style={{
      position: "absolute",
      top: BO_CUC.sanKhauTop + 380 - dong.length * co * 1.1 / 2,
      width: W,
      textAlign: "center"
    }}> /* @__PURE__ */<div style={{
        fontFamily: PHONG.dam,
        fontSize: co,
        lineHeight: 1.1,
        color: mau,
        transform: `scale(${0.6 + 0.4 * s})`,
        opacity: Math.min(1, s * 1.5),
        textShadow: `0 0 40px rgba(${quang},0.75), 0 0 90px rgba(${quang},0.45)`
      }}>{dong.map((x?: any, i?: any) => /* @__PURE__ */<div key={i}>{x.toUpperCase()}</div>)}</div></div>;
  }
};
