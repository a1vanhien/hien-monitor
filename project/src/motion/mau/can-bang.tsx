import { DAY_VAT, GianDen, MayQuay, NhanChu3D, San, quayQuanh, useVat } from "../khung/chung3d";
import { interpolate, random, spring } from "remotion";
const TRU = 3.3;
const DON = 2.3;
const DAY = 1.25;
export const canBang = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    chieu
  }: any) => {
    const {
      geo,
      mat
    }: any = useVat("xu", bang);
    const dich = p.nghieng === "trai" ? 0.3 : p.nghieng === "phai" ? -0.3 : 0;
    const s = spring({
      frame: f - Math.round(d * 0.2),
      fps,
      config: {
        damping: 7,
        stiffness: 40,
        mass: 1.4
      }
    });
    const lacDau = 0.07 * Math.sin(f * 0.18) * Math.max(0, 1 - f / (d * 0.25));
    const g = dich * s + lacDau;
    const kimLoai = /* @__PURE__ */<meshStandardMaterial color={bang.kimLoai} metalness={1} roughness={0.2} emissive={bang.toi} emissiveIntensity={0.3}></meshStandardMaterial>;
    const soXu = (ben?: any) => p.nghieng === "can" ? 4 : p.nghieng === ben ? 7 : 2;
    return /* @__PURE__ */<group> /* @__PURE__ */<MayQuay pos={quayQuanh(f / d, {
        r: 8.6,
        cao: [3, 2.6],
        goc: [-0.22, 0.12],
        chieu
      })} nhin={[0, 2, 0]}></MayQuay> /* @__PURE__ */<San></San> /* @__PURE__ */<mesh position={[0, 0.12, 0]} receiveShadow={true} castShadow={true}> /* @__PURE__ */<cylinderGeometry args={[0.9, 1.05, 0.24, 64]}></cylinderGeometry>{kimLoai}</mesh> /* @__PURE__ */<mesh position={[0, TRU / 2, 0]} castShadow={true}> /* @__PURE__ */<cylinderGeometry args={[0.06, 0.09, TRU, 24]}></cylinderGeometry>{kimLoai}</mesh> /* @__PURE__ */<mesh position={[0, TRU, 0]}> /* @__PURE__ */<sphereGeometry args={[0.16, 32, 32]}></sphereGeometry>{kimLoai}</mesh> /* @__PURE__ */<group position={[0, TRU, 0]} rotation={[0, 0, g]}> /* @__PURE__ */<mesh castShadow={true}> /* @__PURE__ */<boxGeometry args={[DON * 2, 0.07, 0.09]}></boxGeometry>{kimLoai}</mesh></group>{["trai", "phai"].map((ben?: any) => {
        const sx = ben === "trai" ? -1 : 1;
        const x = sx * DON * Math.cos(g);
        const y = TRU + sx * DON * Math.sin(g);
        const n = soXu(ben);
        return /* @__PURE__ */<group key={ben} position={[x, y, 0]}> /* @__PURE__ */<mesh position={[0, -DAY / 2, 0]}> /* @__PURE__ */<cylinderGeometry args={[0.012, 0.012, DAY, 6]}></cylinderGeometry> /* @__PURE__ */<meshBasicMaterial color="#8a8a8a"></meshBasicMaterial></mesh> /* @__PURE__ */<mesh position={[0, -DAY, 0]} castShadow={true} receiveShadow={true}> /* @__PURE__ */<cylinderGeometry args={[0.72, 0.6, 0.07, 64]}></cylinderGeometry>{kimLoai}</mesh>{Array.from({
            length: n
          }, (_?: any, i?: any) => /* @__PURE__ */<mesh key={i} geometry={geo} material={mat} castShadow={true} position={[(random(`cb${ben}${i}`) - 0.5) * 0.08, -DAY + 0.04 + DAY_VAT.xu / 2 + i * DAY_VAT.xu, (random(`cz${ben}${i}`) - 0.5) * 0.08]} scale={[0.7, 1, 0.7]}></mesh>)} /* @__PURE__ */<NhanChu3D chu={ben === "trai" ? p.trai : p.phai} vt={[0, -DAY - 0.55, 0.6]} cao={0.3} mau={p.nghieng === ben ? "#ffffff" : "#bdbdbd"} quang={p.nghieng === ben ? bang.quang : null} mo={interpolate(f, [8, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          })}></NhanChu3D></group>;
      })} /* @__PURE__ */<GianDen bang={bang} nhan={0.5} tam={[0, 2, 0]}></GianDen></group>;
  }
};
