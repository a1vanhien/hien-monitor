import { MayQuay, NhanChu3D, San } from "../khung/chung3d";
import { BO_CUC, PHONG, W } from "../../shared/motion/khoa";
import { Easing, interpolate, spring } from "remotion";
import { AdditiveBlending, Color } from "three";
const O = 1.5;
const GOC = 0.42;
function Den({
  vt,
  mau,
  mo,
  lon = 1
}: any) {
  return /* @__PURE__ */<group position={vt} scale={lon}> /* @__PURE__ */<mesh> /* @__PURE__ */<sphereGeometry args={[1.2, 48, 48]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color={new Color().lerpColors(new Color("#2a2a2e"), new Color("#fffaf0"), mo)} fog={false}></meshBasicMaterial></mesh>{[2.2, 3.8].map((r?: any, i?: any) => /* @__PURE__ */<mesh key={r}> /* @__PURE__ */<sphereGeometry args={[r, 32, 32]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color={mau} fog={false} transparent={true} opacity={(0.22 - i * 0.1) * mo} blending={AdditiveBlending} depthWrite={false}></meshBasicMaterial></mesh>)}</group>;
}
function Oo({
  vt,
  quay,
  sang,
  mau
}: any) {
  return /* @__PURE__ */<mesh position={vt} rotation={[0, quay, 0]} receiveShadow={true}> /* @__PURE__ */<boxGeometry args={[1.3, 0.06, 1.1]}></boxGeometry> /* @__PURE__ */<meshStandardMaterial color="#1a1408" emissive={new Color(mau)} emissiveIntensity={0.05 + sang * 1.4} metalness={0.4} roughness={0.4}></meshStandardMaterial></mesh>;
}
export const conDuong = {
  San3D: ({
    p,
    f,
    d,
    bang
  }: any) => {
    const mo = interpolate(f, [0, 40], [0, 1], {
      extrapolateRight: "clamp"
    });
    const sangO = (i?: any) => interpolate(f, [i * 4, i * 4 + 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    });
    const k = interpolate(f, [0, d], [0, 1], {
      easing: Easing.inOut(Easing.cubic)
    });
    if (!p.nhanh) {
      return /* @__PURE__ */<group> /* @__PURE__ */<MayQuay pos={[interpolate(k, [0, 1], [0.6, 0]), interpolate(k, [0, 1], [2.4, 1.3]), interpolate(k, [0, 1], [5, -3])]} nhin={[0, 1.3, -26]}></MayQuay> /* @__PURE__ */<San></San>{Array.from({
          length: 16
        }, (_?: any, i?: any) => /* @__PURE__ */<Oo key={i} vt={[0, 0.03, 1.5 - i * O]} quay={0} sang={sangO(i)} mau={bang.nhan}></Oo>)} /* @__PURE__ */<Den vt={[0, 1.6, -26]} mau={bang.nhan} mo={mo}></Den> /* @__PURE__ */<pointLight position={[0, 2, -22]} intensity={300 * mo} distance={40} color={bang.den}></pointLight> /* @__PURE__ */<spotLight position={[0, 7, 4]} angle={0.5} penumbra={0.9} intensity={80} color={bang.den}></spotLight> /* @__PURE__ */<ambientLight intensity={0.1}></ambientLight></group>;
    }
    const re = [0, 0.03, 1.5 - 4 * O];
    const huong = (b?: any) => [Math.sin(GOC * b), 0, -Math.cos(GOC * b)];
    const tren = (b?: any, s?: any) => {
      const h = huong(b);
      return [re[0] + h[0] * s, re[1], re[2] + h[2] * s];
    };
    const daChon = p.chon === 0 ? -1 : 1;
    const chonSang = interpolate(f, [d * 0.35, d * 0.6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    });
    const o: any[] = [];
    for (let i = 0; i < 5; i++) o.push(/* @__PURE__ */<Oo key={`t${i}`} vt={[0, 0.03, 1.5 - i * O]} quay={0} sang={sangO(i)} mau={bang.nhan}></Oo>);
    for (const b of [-1, 1]) {
      for (let j = 1; j <= 12; j++) {
        const s0 = sangO(5 + j);
        const sang = b === daChon ? Math.max(s0 * (1 - chonSang * 0.4), interpolate(f, [d * 0.35 + j * 2, d * 0.35 + j * 2 + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        })) : s0 * (1 - chonSang * 0.85);
        o.push(/* @__PURE__ */<Oo key={`${b}${j}`} vt={tren(b, j * O)} quay={-GOC * b} sang={sang} mau={b === daChon ? bang.nhan : "#8a8a8a"}></Oo>);
      }
    }
    const dich = tren(daChon, 21);
    const cam = [interpolate(k, [0, 1], [0.4, dich[0] * 0.18]), interpolate(k, [0, 1], [3.2, 2.2]), interpolate(k, [0, 1], [5.5, 0.5])];
    return /* @__PURE__ */<group> /* @__PURE__ */<MayQuay pos={cam} nhin={[interpolate(chonSang, [0, 1], [0, dich[0] * 0.6]), 1.2, -18]}></MayQuay> /* @__PURE__ */<San></San>{o}{[-1, 1].map((b?: any) => /* @__PURE__ */<group key={b}> /* @__PURE__ */<Den vt={[tren(b, 21)[0], 1.6, tren(b, 21)[2]]} mau={b === daChon ? bang.nhan : "#9a9a9a"} mo={b === daChon ? mo : mo * (1 - chonSang * 0.8)} lon={0.7}></Den> /* @__PURE__ */<NhanChu3D chu={b === -1 ? p.nhanh[0] : p.nhanh[1]} vt={[tren(b, 8)[0], 0.75, tren(b, 8)[2]]} cao={0.5} mau={b === daChon ? "#ffffff" : "#9a9a9a"} quang={b === daChon ? bang.quang : null} mo={interpolate(f, [8, 24], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        }) * (b === daChon ? 1 : 1 - chonSang * 0.6)}></NhanChu3D></group>)} /* @__PURE__ */<pointLight position={[dich[0], 2, dich[2] + 3]} intensity={300 * mo} distance={40} color={bang.den}></pointLight> /* @__PURE__ */<spotLight position={[0, 7, 4]} angle={0.5} penumbra={0.9} intensity={80} color={bang.den}></spotLight> /* @__PURE__ */<ambientLight intensity={0.1}></ambientLight></group>;
  },
  Chu2D: ({
    p,
    f,
    d,
    fps,
    bang
  }: any) => {
    if (!p.chuCuoi) return null;
    const s = spring({
      frame: f - Math.round(d * 0.5),
      fps,
      config: {
        damping: 15,
        stiffness: 80
      }
    });
    if (s <= 1e-3) return null;
    return /* @__PURE__ */<div style={{
      position: "absolute",
      top: BO_CUC.sanKhauTop + 120,
      width: W,
      textAlign: "center",
      opacity: s,
      transform: `translateY(${(1 - s) * 40}px)`
    }}> /* @__PURE__ */<div style={{
        fontFamily: PHONG.dam,
        fontSize: 78,
        color: "white",
        lineHeight: 1.15,
        padding: "0 80px",
        textWrap: "balance",
        textShadow: `0 0 40px rgba(${bang.quang},0.6)`
      }}>{p.chuCuoi.toUpperCase()}</div></div>;
  }
};
