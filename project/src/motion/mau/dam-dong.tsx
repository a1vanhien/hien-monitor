import { khoaNgauNhienA } from "../../shared/motion/bo-mau-a";
import { GianDen, MayQuay, San, quayQuanh } from "../khung/chung3d";
import { BO_CUC, PHONG, W } from "../../shared/motion/khoa";
import { useMemo } from "react";
import { interpolate, random, spring } from "remotion";
import { AdditiveBlending, CapsuleGeometry, Color, MeshStandardMaterial, SphereGeometry } from "three";
const CACH = 0.58;
export const damDong = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    chieu,
    hatGiong
  }: any) => {
    const cot = Math.ceil(Math.sqrt(p.tong * 1.7));
    const hang = Math.ceil(p.tong / cot);
    const {
      than,
      dau,
      sang
    }: any = useMemo(() => {
      const thuTu = Array.from({
        length: p.tong
      }, (_?: any, i?: any) => i).sort((a?: any, b?: any) => random(khoaNgauNhienA(hatGiong, `dd${a}`)) - random(khoaNgauNhienA(hatGiong, `dd${b}`)));
      return {
        than: new CapsuleGeometry(0.12, 0.28, 6, 16),
        dau: new SphereGeometry(0.11, 20, 20),
        sang: new Set(thuTu.slice(0, p.noiBat))
      };
    }, [p.tong, p.noiBat, hatGiong]);
    const tach = interpolate(f, [d * 0.35, d * 0.55], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    });
    const matThuong = useMemo(() => new MeshStandardMaterial({
      color: "#2a2a30",
      metalness: 0.5,
      roughness: 0.35
    }), []);
    matThuong.color = new Color("#3a3a42").lerp(new Color("#141417"), tach);
    const matSang = useMemo(() => new MeshStandardMaterial({
      color: "#1a1a1e",
      metalness: 0.6,
      roughness: 0.25,
      emissive: new Color(bang.nhan)
    }), [bang]);
    matSang.emissiveIntensity = 0.12 + 1.1 * tach;
    const rongX = (cot - 1) * CACH;
    const k = f / d;
    return /* @__PURE__ */<group> /* @__PURE__ */<MayQuay pos={quayQuanh(k, {
        r: 4.8 + cot * 0.32,
        cao: [5.2, 3.4],
        goc: [-0.25, 0.1],
        chieu
      })} nhin={[0, 0.2, -0.3]}></MayQuay> /* @__PURE__ */<San></San>{Array.from({
        length: p.tong
      }, (_?: any, i?: any) => {
        const c = i % cot;
        const h = Math.floor(i / cot);
        const x = c * CACH - rongX / 2;
        const z = h * CACH - (hang - 1) * CACH / 2;
        const xa = Math.hypot(x, z);
        const hien = spring({
          frame: f - 4 - xa * 6,
          fps,
          config: {
            damping: 12,
            stiffness: 160
          }
        });
        const laSang = sang.has(i);
        const nho = laSang ? tach * 0.28 : 0;
        return /* @__PURE__ */<group key={i} position={[x, nho, z]} scale={hien}> /* @__PURE__ */<mesh geometry={than} material={laSang ? matSang : matThuong} position={[0, 0.26, 0]} castShadow={true}></mesh> /* @__PURE__ */<mesh geometry={dau} material={laSang ? matSang : matThuong} position={[0, 0.56, 0]} castShadow={true}></mesh>{laSang && tach > 0 && /* @__PURE__ */<mesh position={[0, 0.4, 0]}> /* @__PURE__ */<sphereGeometry args={[0.38, 16, 16]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color={bang.nhan} transparent={true} opacity={0.22 * tach} blending={AdditiveBlending} depthWrite={false}></meshBasicMaterial></mesh>}</group>;
      })} /* @__PURE__ */<GianDen bang={bang} nhan={0.3 + 0.4 * tach} tam={[0, 0.5, 0]}></GianDen></group>;
  },
  Chu2D: ({
    p,
    f,
    d,
    fps,
    bang
  }: any) => {
    if (!p.nhan) return null;
    const s = spring({
      frame: f - Math.round(d * 0.4),
      fps,
      config: {
        damping: 14,
        stiffness: 120
      }
    });
    return /* @__PURE__ */<div style={{
      position: "absolute",
      top: BO_CUC.chuSanKhauTop + 10,
      width: W,
      textAlign: "center",
      opacity: s,
      transform: `translateY(${(1 - s) * 30}px)`
    }}> /* @__PURE__ */<div style={{
        fontFamily: PHONG.dam,
        fontSize: 64,
        lineHeight: 1.15,
        color: "white",
        padding: "0 80px",
        textWrap: "balance",
        textShadow: `0 0 36px rgba(${bang.quang},0.55), 0 4px 0 #000`
      }}>{p.nhan.toUpperCase()}</div></div>;
  }
};
