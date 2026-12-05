import { GianDen, MayQuay, NhanChu3D, San, quayQuanh } from "../khung/chung3d";
import { BO_CUC, PHONG } from "../../shared/motion/khoa";
import { interpolate, spring } from "remotion";
import { AdditiveBlending } from "three";
const BUOC_CAO = 0.55;
const RONG_TONG = 5.2;
const luc = (i?: any, n?: any, d?: any) => 6 + i * d * 0.75 / n;
export const bacThang = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    chieu
  }: any) => {
    const n = p.muc.length;
    const rong = RONG_TONG / n;
    const x = (i?: any) => -RONG_TONG / 2 + rong * (i + 0.5);
    const len = p.muc.map((_?: any, i?: any) => spring({
      frame: f - luc(i, n, d),
      fps,
      config: {
        damping: 14,
        stiffness: 120
      }
    }));
    let bac = -1;
    for (let i = 0; i < n; i++) if (f >= luc(i, n, d) + 6) bac = i;
    const tuLuc = bac >= 0 ? luc(bac, n, d) + 6 : 0;
    const nhay = Math.min(1, (f - tuLuc) / 12);
    const tu = Math.max(0, bac - 1);
    const bx = bac < 0 ? x(0) - rong : interpolate(nhay, [0, 1], [bac === 0 ? x(0) - rong : x(tu), x(bac)]);
    const dinhTu = bac <= 0 ? 0 : (tu + 1) * BUOC_CAO;
    const dinhDen = bac < 0 ? 0 : (bac + 1) * BUOC_CAO;
    const by = interpolate(nhay, [0, 1], [dinhTu, dinhDen]) + Math.sin(nhay * Math.PI) * 0.7 + 0.22;
    return /* @__PURE__ */<group> /* @__PURE__ */<MayQuay pos={quayQuanh(f / d, {
        r: 8,
        cao: [3.4, 2.8],
        goc: [0.42, 0.18],
        chieu
      })} nhin={[0, 1.2, 0]}></MayQuay> /* @__PURE__ */<San></San>{p.muc.map((_?: any, i?: any) => {
        const cao = (i + 1) * BUOC_CAO * len[i];
        const dangSang = i === bac;
        return /* @__PURE__ */<group key={i}> /* @__PURE__ */<mesh position={[x(i), Math.max(1e-3, cao / 2), 0]} castShadow={true} receiveShadow={true} scale={[1, Math.max(1e-3, len[i]), 1]}> /* @__PURE__ */<boxGeometry args={[rong * 0.94, (i + 1) * BUOC_CAO, 1.6]}></boxGeometry> /* @__PURE__ */<meshStandardMaterial color="#141418" metalness={0.65} roughness={0.25} emissive={bang.nhan} emissiveIntensity={dangSang ? 0.5 : 0.12}></meshStandardMaterial></mesh> /* @__PURE__ */<mesh position={[x(i), cao + 6e-3, 0]} rotation={[-Math.PI / 2, 0, 0]}> /* @__PURE__ */<planeGeometry args={[rong * 0.94, 1.6]}></planeGeometry> /* @__PURE__ */<meshBasicMaterial color={bang.nhan} transparent={true} opacity={(dangSang ? 0.5 : 0.15) * len[i]} toneMapped={false}></meshBasicMaterial></mesh> /* @__PURE__ */<NhanChu3D chu={String(i + 1)} vt={[x(i), cao / 2, 0.85]} cao={Math.min(0.5, (i + 1) * BUOC_CAO * 0.6)} mau="#ffffff" mo={len[i]}></NhanChu3D></group>;
      })} /* @__PURE__ */<mesh position={[bx, by, 0]}> /* @__PURE__ */<sphereGeometry args={[0.22, 32, 32]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color="#ffffff" toneMapped={false}></meshBasicMaterial></mesh> /* @__PURE__ */<mesh position={[bx, by, 0]}> /* @__PURE__ */<sphereGeometry args={[0.55, 24, 24]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color={bang.nhan} transparent={true} opacity={0.3} blending={AdditiveBlending} depthWrite={false}></meshBasicMaterial></mesh> /* @__PURE__ */<pointLight position={[bx, by + 0.3, 0.3]} intensity={12} distance={5} color={bang.nhan}></pointLight> /* @__PURE__ */<GianDen bang={bang} nhan={0.4} tam={[0, 1, 0]}></GianDen></group>;
  },
  // Nhãn từng bậc đọc ở dạng danh sách 2D phía trên sân khấu — nhãn dài đặt trên bậc hẹp sẽ đè nhau.
  Chu2D: ({
    p,
    f,
    d,
    fps,
    bang
  }: any) => {
    const n = p.muc.length;
    return /* @__PURE__ */<div style={{
      position: "absolute",
      top: BO_CUC.chuSanKhauTop - 10,
      left: 110,
      right: 110
    }}>{p.muc.map((m?: any, i?: any) => {
        const s = spring({
          frame: f - luc(i, n, d),
          fps,
          config: {
            damping: 14,
            stiffness: 140
          }
        });
        const laMoi = f >= luc(i, n, d) && (i === n - 1 || f < luc(i + 1, n, d));
        return /* @__PURE__ */<div key={i} style={{
          display: "flex",
          alignItems: "baseline",
          gap: 22,
          opacity: s * (laMoi ? 1 : 0.55),
          transform: `translateX(${(1 - s) * -40}px)`,
          marginBottom: 6
        }}> /* @__PURE__ */<span style={{
            fontFamily: PHONG.so,
            fontSize: 52,
            color: bang.nhan,
            minWidth: 40,
            textShadow: `0 0 20px rgba(${bang.quang},0.6)`
          }}>{i + 1}</span> /* @__PURE__ */<span style={{
            fontFamily: PHONG.dam,
            fontSize: 44,
            color: "white",
            textShadow: "0 3px 0 #000"
          }}>{m.toUpperCase()}</span></div>;
      })}</div>;
  }
};
