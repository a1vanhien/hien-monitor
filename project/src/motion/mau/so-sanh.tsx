import { GianDen, MayQuay, NhanChu3D, San, quayQuanh } from "../khung/chung3d";
import { interpolate, spring } from "remotion";
import { Color } from "three";
const so_sanh_X = 1.55;
const CAO_MAX = 2.5;
export const soSanh = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    chieu
  }: any) => {
    const lon = Math.max(p.trai.giaTri, p.phai.giaTri, 1e-9);
    const thang = p.phai.giaTri >= p.trai.giaTri ? 1 : 0;
    const bang2 = p.trai.giaTri === p.phai.giaTri;
    const lo = spring({
      frame: f - 6,
      fps,
      config: {
        damping: 20,
        stiffness: 50
      },
      durationInFrames: Math.round(d * 0.45)
    });
    const phan = interpolate(f, [d * 0.5, d * 0.7], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    });
    const ben = [p.trai, p.phai].map((b?: any, i?: any) => {
      const cao = Math.max(0.15, b.giaTri / lon * CAO_MAX) * lo;
      const laThang = bang2 || i === thang;
      const mau = new Color().lerpColors(new Color(bang.nhan), laThang ? new Color(bang.nhan) : new Color("#3a3a40"), phan);
      return {
        b,
        x: i === 0 ? -so_sanh_X : so_sanh_X,
        cao,
        laThang,
        mau
      };
    });
    return /* @__PURE__ */<group> /* @__PURE__ */<MayQuay pos={quayQuanh(f / d, {
        r: 10.2,
        cao: [3, 2.6],
        goc: [-0.14, 0.14],
        chieu
      })} nhin={[0, 1.55, 0]}></MayQuay> /* @__PURE__ */<San></San>{ben.map(({
        b,
        x,
        cao,
        laThang,
        mau
      }: any, i?: any) => /* @__PURE__ */<group key={i} position={[x, 0, 0]}> /* @__PURE__ */<mesh position={[0, 0.15, 0]} castShadow={true} receiveShadow={true}> /* @__PURE__ */<cylinderGeometry args={[0.95, 1.05, 0.3, 64]}></cylinderGeometry> /* @__PURE__ */<meshStandardMaterial color="#17171b" metalness={0.8} roughness={0.25}></meshStandardMaterial></mesh> /* @__PURE__ */<mesh position={[0, 0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}> /* @__PURE__ */<torusGeometry args={[0.95, 0.018, 8, 96]}></torusGeometry> /* @__PURE__ */<meshBasicMaterial color={mau} toneMapped={false}></meshBasicMaterial></mesh> /* @__PURE__ */<mesh position={[0, 0.3 + cao / 2, 0]} castShadow={true}> /* @__PURE__ */<boxGeometry args={[0.95, cao, 0.95]}></boxGeometry> /* @__PURE__ */<meshStandardMaterial color="#121216" metalness={0.5} roughness={0.2} emissive={mau} emissiveIntensity={laThang ? 0.55 + 0.5 * phan : 0.55 * (1 - phan) + 0.08}></meshStandardMaterial></mesh> /* @__PURE__ */<NhanChu3D chu={b.chu} vt={[0, 0.3 + cao + 0.42, 0]} cao={0.36} mau={laThang ? "#ffffff" : "#9a9a9a"} quang={laThang ? bang.quang : null} mo={interpolate(lo, [0.85, 1], [0, 1], {
          extrapolateLeft: "clamp"
        })}></NhanChu3D> /* @__PURE__ */<NhanChu3D chu={b.nhan} vt={[0, 0.2, 1.45]} cao={0.25} mau={laThang ? "#ffffff" : "#8a8a8a"} mo={interpolate(f, [6 + i * 6, 20 + i * 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        })}></NhanChu3D></group>)} /* @__PURE__ */<NhanChu3D chu="VS" vt={[0, 1.3, 0.4]} cao={0.5} mau="#d0d0d0" mo={interpolate(f, [12, 26], [0, 0.85], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      }) * (1 - phan * 0.6)}></NhanChu3D> /* @__PURE__ */<GianDen bang={bang} nhan={0.4 + 0.4 * phan} tam={[0, 1.2, 0]}></GianDen></group>;
  }
};
