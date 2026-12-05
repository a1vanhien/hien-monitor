import { GianDen, MayQuay, NhanChu3D, San, quayQuanh } from "../khung/chung3d";
import { spring } from "remotion";
import { AdditiveBlending, Color } from "three";
const R = 2.3;
const Y = 0.55;
export const vongLap = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    chieu
  }: any) => {
    const n = p.buoc.length;
    const goc = (i?: any) => Math.PI / 2 - i * 2 * Math.PI / n;
    const vt = (a?: any, r: any = R) => [Math.cos(a) * r, Y, Math.sin(a) * r];
    const batDau = 16;
    const vong = Math.max(1, (d - batDau) / fps / 3.2);
    const t = Math.max(0, (f - batDau) / (d - batDau)) * vong;
    const aSang = Math.PI / 2 - t * 2 * Math.PI;
    const qua = Array.from({
      length: n
    }, (_?: any, i?: any) => {
      const daQua = t * n - i;
      const lan = daQua < 0 ? 0 : daQua % n / n;
      const sang = daQua < 0 ? 0 : Math.exp(-lan * 5);
      return {
        a: goc(i),
        sang,
        hien: spring({
          frame: f - i * 5,
          fps,
          config: {
            damping: 12,
            stiffness: 150
          }
        }),
        daSang: daQua >= 0
      };
    });
    const nhip = Math.max(...qua.map((q?: any) => q.sang));
    return /* @__PURE__ */<group> /* @__PURE__ */<MayQuay pos={quayQuanh(f / d, {
        r: 8.4,
        cao: [5.4, 4.8],
        goc: [-0.3, 0.3],
        chieu
      })} nhin={[0, 0.2, 0]}></MayQuay> /* @__PURE__ */<San></San> /* @__PURE__ */<mesh position={[0, Y, 0]} rotation={[-Math.PI / 2, 0, 0]}> /* @__PURE__ */<torusGeometry args={[R, 0.03, 12, 200]}></torusGeometry> /* @__PURE__ */<meshBasicMaterial color={new Color(bang.nhan).multiplyScalar(0.55)} toneMapped={false}></meshBasicMaterial></mesh>{f >= batDau && Array.from({
        length: 10
      }, (_?: any, j?: any) => /* @__PURE__ */<mesh key={j} position={vt(aSang + j * 0.07) as any}> /* @__PURE__ */<sphereGeometry args={[0.11 * (1 - j / 12), 16, 16]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color={j === 0 ? "#ffffff" : bang.nhan} transparent={true} opacity={1 - j / 10} toneMapped={false}></meshBasicMaterial></mesh>)}{f >= batDau && /* @__PURE__ */<pointLight position={vt(aSang) as any} intensity={14} distance={5} color={bang.nhan}></pointLight>}{qua.map((q?: any, i?: any) => /* @__PURE__ */<group key={i}> /* @__PURE__ */<mesh position={vt(q.a) as any} scale={q.hien * (1 + 0.25 * q.sang)} castShadow={true}> /* @__PURE__ */<sphereGeometry args={[0.3, 32, 32]}></sphereGeometry> /* @__PURE__ */<meshStandardMaterial color="#18181c" metalness={0.7} roughness={0.2} emissive={bang.nhan} emissiveIntensity={(q.daSang ? 0.35 : 0.08) + 1.6 * q.sang}></meshStandardMaterial></mesh> /* @__PURE__ */<mesh position={vt(q.a) as any} scale={q.hien}> /* @__PURE__ */<sphereGeometry args={[0.55 + 0.4 * q.sang, 24, 24]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color={bang.nhan} transparent={true} opacity={0.08 + 0.25 * q.sang} blending={AdditiveBlending} depthWrite={false}></meshBasicMaterial></mesh> /* @__PURE__ */<NhanChu3D chu={p.buoc[i]} vt={[Math.cos(q.a) * (R + 0.15), Y + 0.75, Math.sin(q.a) * (R + 0.15)]} cao={0.24} mau={q.sang > 0.4 ? "#ffffff" : "#c9c9c9"} quang={q.sang > 0.4 ? bang.quang : null} mo={q.hien}></NhanChu3D></group>)} /* @__PURE__ */<mesh position={[0, Y + 0.2, 0]} rotation={[f * 0.01, f * 0.015, 0]}> /* @__PURE__ */<icosahedronGeometry args={[0.55, 0]}></icosahedronGeometry> /* @__PURE__ */<meshStandardMaterial color="#141418" metalness={0.9} roughness={0.15} emissive={bang.nhan} emissiveIntensity={0.15 + 0.5 * nhip} flatShading={true}></meshStandardMaterial></mesh> /* @__PURE__ */<mesh position={[0, Y + 0.2, 0]}> /* @__PURE__ */<sphereGeometry args={[1 + 0.2 * nhip, 24, 24]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color={bang.nhan} transparent={true} opacity={0.06 + 0.08 * nhip} blending={AdditiveBlending} depthWrite={false}></meshBasicMaterial></mesh> /* @__PURE__ */<GianDen bang={bang} nhan={0.3 + 0.5 * nhip} tam={[0, 0.5, 0]}></GianDen></group>;
  }
};
