import { GianDen, MayQuay, San, quayQuanh } from "../khung/chung3d";
import { BO_CUC, PHONG, W } from "../../shared/motion/khoa";
import { useMemo } from "react";
import { interpolate, random, spring } from "remotion";
import { AdditiveBlending, Color, ExtrudeGeometry, IcosahedronGeometry, Shape, Vector3 } from "three";
const KimLoai = ({
  bang,
  tho = 0.22
}: any) => /* @__PURE__ */<meshStandardMaterial color={bang.kimLoai} metalness={1} roughness={tho} emissive={bang.toi} emissiveIntensity={0.3}></meshStandardMaterial>;
const Toi = () => /* @__PURE__ */<meshStandardMaterial color="#121215" metalness={0.6} roughness={0.3}></meshStandardMaterial>;
const Quang = ({
  r,
  mau,
  mo
}: any) => /* @__PURE__ */<mesh> /* @__PURE__ */<sphereGeometry args={[r, 24, 24]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color={mau} transparent={true} opacity={mo} blending={AdditiveBlending} depthWrite={false}></meshBasicMaterial></mesh>;
function DongHo({
  f,
  bang
}: any) {
  return /* @__PURE__ */<group rotation={[Math.PI / 2, 0, 0]}> /* @__PURE__ */<mesh> /* @__PURE__ */<cylinderGeometry args={[1.05, 1.05, 0.22, 96]}></cylinderGeometry> /* @__PURE__ */<KimLoai bang={bang}></KimLoai></mesh> /* @__PURE__ */<mesh position={[0, 0.115, 0]}> /* @__PURE__ */<cylinderGeometry args={[0.93, 0.93, 0.02, 96]}></cylinderGeometry> /* @__PURE__ */<Toi></Toi></mesh>{Array.from({
      length: 12
    }, (_?: any, i?: any) => {
      const a = i / 12 * Math.PI * 2;
      return /* @__PURE__ */<mesh key={i} position={[Math.sin(a) * 0.8, 0.13, Math.cos(a) * 0.8]} rotation={[0, a, 0]}> /* @__PURE__ */<boxGeometry args={[0.04, 0.02, i % 3 ? 0.08 : 0.16]}></boxGeometry> /* @__PURE__ */<meshBasicMaterial color={bang.nhan} toneMapped={false}></meshBasicMaterial></mesh>;
    })}{[{
      dai: 0.7,
      day: 0.035,
      toc: 0.16
    }, {
      dai: 0.45,
      day: 0.06,
      toc: 0.012
    }].map((k?: any, i?: any) => /* @__PURE__ */<group key={i} position={[0, 0.15 + i * 0.02, 0]} rotation={[0, -f * k.toc, 0]}> /* @__PURE__ */<mesh position={[0, 0, k.dai / 2]}> /* @__PURE__ */<boxGeometry args={[k.day, 0.02, k.dai]}></boxGeometry> /* @__PURE__ */<meshBasicMaterial color={i ? "#ffffff" : bang.nhan} toneMapped={false}></meshBasicMaterial></mesh></group>)} /* @__PURE__ */<mesh position={[0, 0.17, 0]}> /* @__PURE__ */<cylinderGeometry args={[0.06, 0.06, 0.04, 24]}></cylinderGeometry> /* @__PURE__ */<KimLoai bang={bang}></KimLoai></mesh></group>;
}
function BongDen({
  f,
  bang,
  d
}: any) {
  const bat = interpolate(f, [d * 0.15, d * 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const nhap = bat * (0.9 + 0.1 * Math.sin(f * 0.6));
  return /* @__PURE__ */<group position={[0, 0.2, 0]}> /* @__PURE__ */<mesh position={[0, 0.45, 0]}> /* @__PURE__ */<sphereGeometry args={[0.85, 48, 48]}></sphereGeometry> /* @__PURE__ */<meshStandardMaterial color="#ffffff" metalness={0} roughness={0.05} transparent={true} opacity={0.18 + 0.12 * nhap} emissive={bang.nhan} emissiveIntensity={0.35 * nhap}></meshStandardMaterial></mesh> /* @__PURE__ */<mesh position={[0, 0.4, 0]}> /* @__PURE__ */<torusKnotGeometry args={[0.16, 0.025, 96, 8, 2, 5]}></torusKnotGeometry> /* @__PURE__ */<meshBasicMaterial color={new Color("#3a2a10").lerp(new Color("#ffffff"), nhap)} toneMapped={false}></meshBasicMaterial></mesh> /* @__PURE__ */<group position={[0, 0.45, 0]}> /* @__PURE__ */<Quang r={1.3} mau={bang.nhan} mo={0.18 * nhap}></Quang> /* @__PURE__ */<Quang r={2} mau={bang.nhan} mo={0.08 * nhap}></Quang></group>{Array.from({
      length: 4
    }, (_?: any, i?: any) => /* @__PURE__ */<mesh key={i} position={[0, -0.45 - i * 0.11, 0]}> /* @__PURE__ */<torusGeometry args={[0.32 - i * 0.02, 0.04, 12, 48]}></torusGeometry> /* @__PURE__ */<KimLoai bang={bang} tho={0.35}></KimLoai></mesh>)} /* @__PURE__ */<pointLight position={[0, 0.45, 0]} intensity={40 * nhap} distance={6} color={bang.den}></pointLight></group>;
}
function OKhoa({
  f,
  d,
  fps,
  bang
}: any) {
  const mo = spring({
    frame: f - Math.round(d * 0.55),
    fps,
    config: {
      damping: 10,
      stiffness: 120
    }
  });
  return /* @__PURE__ */<group position={[0, -0.2, 0]}> /* @__PURE__ */<mesh> /* @__PURE__ */<boxGeometry args={[1.5, 1.15, 0.55]}></boxGeometry> /* @__PURE__ */<KimLoai bang={bang}></KimLoai></mesh> /* @__PURE__ */<mesh position={[0, 0.575 + 0.32 + mo * 0.35, 0]}> /* @__PURE__ */<torusGeometry args={[0.47, 0.11, 24, 64, Math.PI]}></torusGeometry> /* @__PURE__ */<meshStandardMaterial color="#cfcfd6" metalness={1} roughness={0.15}></meshStandardMaterial></mesh>{[-0.47, 0.47].map((x?: any) => /* @__PURE__ */<mesh key={x} position={[x, 0.575 + 0.16 + mo * (x < 0 ? 0.35 : 0.175), 0]}> /* @__PURE__ */<cylinderGeometry args={[0.11, 0.11, x < 0 ? 0.32 : 0.32 + mo * 0.35, 24]}></cylinderGeometry> /* @__PURE__ */<meshStandardMaterial color="#cfcfd6" metalness={1} roughness={0.15}></meshStandardMaterial></mesh>)} /* @__PURE__ */<mesh position={[0, 0.05, 0.28]} rotation={[Math.PI / 2, 0, 0]}> /* @__PURE__ */<cylinderGeometry args={[0.12, 0.12, 0.02, 32]}></cylinderGeometry> /* @__PURE__ */<meshBasicMaterial color="#000"></meshBasicMaterial></mesh> /* @__PURE__ */<mesh position={[0, -0.13, 0.28]}> /* @__PURE__ */<boxGeometry args={[0.08, 0.28, 0.02]}></boxGeometry> /* @__PURE__ */<meshBasicMaterial color="#000"></meshBasicMaterial></mesh></group>;
}
function MucTieu({
  f,
  d,
  bang
}: any) {
  const ban = interpolate(f, [d * 0.2, d * 0.32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const trung = f >= d * 0.32;
  const rung = trung ? Math.sin((f - d * 0.32) * 1.2) * Math.max(0, 1 - (f - d * 0.32) / 20) * 0.08 : 0;
  return /* @__PURE__ */<group rotation={[rung, 0, 0]}>{[1.1, 0.85, 0.6, 0.35, 0.12].map((r?: any, i?: any) => /* @__PURE__ */<mesh key={i} position={[0, 0, i * 0.012]} rotation={[Math.PI / 2, 0, 0]}> /* @__PURE__ */<cylinderGeometry args={[r, r, 0.08, 64]}></cylinderGeometry>{i % 2 ? /* @__PURE__ */<Toi></Toi> : /* @__PURE__ */<meshStandardMaterial color="#1a1a1e" metalness={0.5} roughness={0.3} emissive={bang.nhan} emissiveIntensity={0.6 + (trung && i === 4 ? 1.2 : 0)}></meshStandardMaterial>}</mesh>)} /* @__PURE__ */<group position={[0, 0, interpolate(ban, [0, 1], [7, 0.6])]}> /* @__PURE__ */<mesh rotation={[Math.PI / 2, 0, 0]}> /* @__PURE__ */<cylinderGeometry args={[0.025, 0.025, 1.4, 12]}></cylinderGeometry> /* @__PURE__ */<meshStandardMaterial color="#d8d8de" metalness={1} roughness={0.2}></meshStandardMaterial></mesh> /* @__PURE__ */<mesh position={[0, 0, -0.75]} rotation={[-Math.PI / 2, 0, 0]}> /* @__PURE__ */<coneGeometry args={[0.07, 0.2, 16]}></coneGeometry> /* @__PURE__ */<KimLoai bang={bang}></KimLoai></mesh></group></group>;
}
function KimCuong({
  bang
}: any) {
  return /* @__PURE__ */<group position={[0, 0.1, 0]}> /* @__PURE__ */<mesh position={[0, 0.18, 0]}> /* @__PURE__ */<cylinderGeometry args={[0.62, 1, 0.36, 10]}></cylinderGeometry> /* @__PURE__ */<meshStandardMaterial color={new Color("#ffffff").lerp(new Color(bang.nhan), 0.25)} metalness={1} roughness={0.04} flatShading={true}></meshStandardMaterial></mesh> /* @__PURE__ */<mesh position={[0, -0.6, 0]} rotation={[Math.PI, 0, 0]}> /* @__PURE__ */<coneGeometry args={[1, 1.2, 10]}></coneGeometry> /* @__PURE__ */<meshStandardMaterial color={new Color("#ffffff").lerp(new Color(bang.nhan), 0.25)} metalness={1} roughness={0.04} flatShading={true}></meshStandardMaterial></mesh> /* @__PURE__ */<Quang r={1.5} mau={bang.nhan} mo={0.1}></Quang></group>;
}
function TraiTim({
  f,
  bang
}: any) {
  const geo = useMemo(() => {
    const s = new Shape();
    s.moveTo(0, -0.5);
    s.bezierCurveTo(0.1, -0.35, 0.9, 0.05, 0.62, 0.48);
    s.bezierCurveTo(0.42, 0.78, 0.08, 0.7, 0, 0.42);
    s.bezierCurveTo(-0.08, 0.7, -0.42, 0.78, -0.62, 0.48);
    s.bezierCurveTo(-0.9, 0.05, -0.1, -0.35, 0, -0.5);
    const g = new ExtrudeGeometry(s, {
      depth: 0.35,
      bevelEnabled: true,
      bevelThickness: 0.15,
      bevelSize: 0.12,
      bevelSegments: 8,
      curveSegments: 32
    });
    g.center();
    return g;
  }, []);
  const dap = 1 + 0.07 * Math.max(0, Math.sin(f * 0.25)) ** 8;
  return /* @__PURE__ */<group scale={1.35 * dap}> /* @__PURE__ */<mesh geometry={geo}> /* @__PURE__ */<meshStandardMaterial color={bang.canhBao} metalness={0.7} roughness={0.2} emissive={bang.canhBao} emissiveIntensity={0.25}></meshStandardMaterial></mesh></group>;
}
function DiaCau({
  f,
  bang
}: any) {
  return /* @__PURE__ */<group> /* @__PURE__ */<mesh> /* @__PURE__ */<sphereGeometry args={[0.95, 48, 48]}></sphereGeometry> /* @__PURE__ */<Toi></Toi></mesh> /* @__PURE__ */<mesh rotation={[0, f * 0.01, 0]}> /* @__PURE__ */<icosahedronGeometry args={[1, 3]}></icosahedronGeometry> /* @__PURE__ */<meshBasicMaterial color={bang.nhan} wireframe={true} transparent={true} opacity={0.55} toneMapped={false}></meshBasicMaterial></mesh> /* @__PURE__ */<group rotation={[0.45, 0, 0.25]}> /* @__PURE__ */<mesh rotation={[Math.PI / 2, 0, 0]}> /* @__PURE__ */<torusGeometry args={[1.45, 0.012, 8, 160]}></torusGeometry> /* @__PURE__ */<meshBasicMaterial color="#ffffff" transparent={true} opacity={0.6}></meshBasicMaterial></mesh> /* @__PURE__ */<mesh position={[Math.cos(f * 0.05) * 1.45, 0, Math.sin(f * 0.05) * 1.45]}> /* @__PURE__ */<sphereGeometry args={[0.07, 16, 16]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color="#ffffff" toneMapped={false}></meshBasicMaterial></mesh></group> /* @__PURE__ */<Quang r={1.35} mau={bang.nhan} mo={0.08}></Quang></group>;
}
function DongXu({
  f,
  bang
}: any) {
  return /* @__PURE__ */<group rotation={[Math.PI / 2, 0, f * 0.03]}> /* @__PURE__ */<mesh> /* @__PURE__ */<cylinderGeometry args={[1.05, 1.05, 0.17, 96]}></cylinderGeometry> /* @__PURE__ */<KimLoai bang={bang}></KimLoai></mesh>{[0.09, -0.09].map((y?: any) => /* @__PURE__ */<group key={y}> /* @__PURE__ */<mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}> /* @__PURE__ */<torusGeometry args={[0.9, 0.03, 12, 96]}></torusGeometry> /* @__PURE__ */<KimLoai bang={bang} tho={0.12}></KimLoai></mesh> /* @__PURE__ */<mesh position={[0, y, 0]}> /* @__PURE__ */<cylinderGeometry args={[0.35, 0.35, 0.03, 6]}></cylinderGeometry> /* @__PURE__ */<KimLoai bang={bang} tho={0.12}></KimLoai></mesh></group>)}</group>;
}
function DienThoai({
  f,
  d,
  fps,
  bang
}: any) {
  const the = [0, 1, 2, 3].map((i?: any) => spring({
    frame: f - d * 0.15 - i * 10,
    fps,
    config: {
      damping: 13,
      stiffness: 170
    }
  }));
  return /* @__PURE__ */<group rotation={[0, 0, 0]}> /* @__PURE__ */<mesh> /* @__PURE__ */<boxGeometry args={[1.15, 2.25, 0.1]}></boxGeometry> /* @__PURE__ */<meshStandardMaterial color="#0e0e11" metalness={0.9} roughness={0.2}></meshStandardMaterial></mesh> /* @__PURE__ */<mesh position={[0, 0, 0.052]}> /* @__PURE__ */<planeGeometry args={[1.03, 2.1]}></planeGeometry> /* @__PURE__ */<meshStandardMaterial color="#08080a" emissive={bang.nhan} emissiveIntensity={0.08}></meshStandardMaterial></mesh>{the.map((s?: any, i?: any) => /* @__PURE__ */<mesh key={i} position={[0, 0.72 - i * 0.42, 0.06 + s * 0.04]} scale={[s, s, 1]}> /* @__PURE__ */<boxGeometry args={[0.88, 0.32, 0.02]}></boxGeometry> /* @__PURE__ */<meshStandardMaterial color="#1c1c22" emissive={bang.nhan} emissiveIntensity={0.25 + 0.5 * s * (i === 0 ? 1 : 0.6)}></meshStandardMaterial></mesh>)}{Array.from({
      length: 10
    }, (_?: any, i?: any) => {
      const t = (f + i * 9) % 70 / 70;
      if (f < d * 0.2) return null;
      return /* @__PURE__ */<mesh key={i} position={[(random(`dt${i}`) - 0.5) * 1.6 + (random(`dv${i}`) > 0.5 ? 0.9 : -0.9), -0.6 + t * 2.6, 0.3]}> /* @__PURE__ */<sphereGeometry args={[0.06 + random(`dr${i}`) * 0.05, 12, 12]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color={i % 3 ? bang.nhan : "#ff4d6d"} transparent={true} opacity={Math.sin(t * Math.PI)} toneMapped={false}></meshBasicMaterial></mesh>;
    })}</group>;
}
function Nao({
  f,
  bang
}: any) {
  const geo = useMemo(() => {
    const g = new IcosahedronGeometry(1, 5);
    const p = g.attributes.position;
    const v = new Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const nep = 0.07 * Math.sin(v.x * 9 + Math.sin(v.y * 7)) * Math.sin(v.y * 8 + v.z * 6) + 0.04 * Math.sin(v.z * 15 + v.x * 4);
      const ranh = 1 - 0.12 * Math.exp(-((v.x * 9) ** 2));
      v.multiplyScalar((1 + nep) * ranh);
      p.setXYZ(i, v.x * 1.18, v.y * 0.9, v.z * 1);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return /* @__PURE__ */<group position={[0, 0.1, 0]}> /* @__PURE__ */<mesh geometry={geo}> /* @__PURE__ */<meshStandardMaterial color="#2a2030" metalness={0.4} roughness={0.35} emissive={bang.nhan} emissiveIntensity={0.18 + 0.12 * Math.sin(f * 0.2)}></meshStandardMaterial></mesh> /* @__PURE__ */<mesh geometry={geo} scale={1.01}> /* @__PURE__ */<meshBasicMaterial color={bang.nhan} wireframe={true} transparent={true} opacity={0.12} toneMapped={false}></meshBasicMaterial></mesh>{Array.from({
      length: 6
    }, (_?: any, i?: any) => {
      const a = f * 0.06 + i;
      return /* @__PURE__ */<mesh key={i} position={[Math.cos(a * (1 + i * 0.1)) * 1.05, Math.sin(a * 1.3 + i) * 0.7, Math.sin(a) * 0.95]}> /* @__PURE__ */<sphereGeometry args={[0.04, 10, 10]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color="#ffffff" toneMapped={false}></meshBasicMaterial></mesh>;
    })} /* @__PURE__ */<Quang r={1.6} mau={bang.nhan} mo={0.07}></Quang></group>;
}
const bieu_tuong_VAT = {
  "dong-ho": DongHo,
  "bong-den": BongDen,
  "o-khoa": OKhoa,
  "muc-tieu": MucTieu,
  "kim-cuong": KimCuong,
  "trai-tim": TraiTim,
  "dia-cau": DiaCau,
  "dong-xu": DongXu,
  "dien-thoai": DienThoai,
  nao: Nao
};
const PHANG = ["dong-ho", "muc-tieu", "dien-thoai", "o-khoa"];
export const bieuTuong = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    chieu
  }: any) => {
    const Vat = bieu_tuong_VAT[p.hinh];
    const len = spring({
      frame: f,
      fps,
      config: {
        damping: 14,
        stiffness: 90
      }
    });
    const xoay = PHANG.includes(p.hinh) ? Math.sin(f * 0.03) * 0.35 : f * 0.015;
    return /* @__PURE__ */<group> /* @__PURE__ */<MayQuay pos={quayQuanh(f / d, {
        r: 5.6,
        cao: [2.3, 2],
        goc: [-0.2, 0.15],
        chieu
      })} nhin={[0, 1.55, 0]}></MayQuay> /* @__PURE__ */<San></San> /* @__PURE__ */<mesh position={[0, 0.17, 0]} castShadow={true} receiveShadow={true}> /* @__PURE__ */<cylinderGeometry args={[1.25, 1.4, 0.34, 96]}></cylinderGeometry> /* @__PURE__ */<meshStandardMaterial color="#141417" metalness={0.85} roughness={0.22}></meshStandardMaterial></mesh> /* @__PURE__ */<mesh position={[0, 0.345, 0]} rotation={[-Math.PI / 2, 0, 0]}> /* @__PURE__ */<torusGeometry args={[1.25, 0.02, 8, 128]}></torusGeometry> /* @__PURE__ */<meshBasicMaterial color={bang.nhan} toneMapped={false}></meshBasicMaterial></mesh> /* @__PURE__ */<group position={[0, 1.65 + Math.sin(f * 0.05) * 0.06 - (1 - len) * 0.6, 0]} rotation={[0, xoay, 0]} scale={0.6 + 0.4 * len}> /* @__PURE__ */<Vat f={f} d={d} fps={fps} bang={bang}></Vat></group> /* @__PURE__ */<GianDen bang={bang} nhan={0.6} tam={[0, 1.6, 0]}></GianDen></group>;
  },
  Chu2D: ({
    p,
    f,
    fps,
    bang
  }: any) => {
    if (!p.nhan) return null;
    const s = spring({
      frame: f - 8,
      fps,
      config: {
        damping: 14,
        stiffness: 110
      }
    });
    return /* @__PURE__ */<div style={{
      position: "absolute",
      top: BO_CUC.chuSanKhauTop + 10,
      width: W,
      textAlign: "center",
      opacity: s,
      transform: `translateY(${(1 - s) * -24}px)`
    }}> /* @__PURE__ */<div style={{
        fontFamily: PHONG.dam,
        fontSize: 70,
        color: "white",
        letterSpacing: 2,
        textShadow: `0 0 36px rgba(${bang.quang},0.6), 0 4px 0 #000`
      }}>{p.nhan.toUpperCase()}</div></div>;
  }
};
