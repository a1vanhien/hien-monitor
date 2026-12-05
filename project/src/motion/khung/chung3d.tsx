import { LANH, PHONG } from "../../shared/motion/khoa";
import { khoaNgauNhienA } from "../../shared/motion/bo-mau-a";
import { useMemo } from "react";
import { random } from "remotion";
import { BoxGeometry, CanvasTexture, Color, CylinderGeometry, ExtrudeGeometry, MeshStandardMaterial, PMREMGenerator, SRGBColorSpace, Shape } from "three";
import { useThree } from "@react-three/fiber";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
export function MoiTruong() {
  const {
    gl,
    scene
  }: any = useThree();
  useMemo(() => {
    const pm = new PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.55;
    pm.dispose();
  }, [gl, scene]);
  return null;
}
export function MayQuay({
  pos,
  nhin
}: any) {
  const {
    camera
  }: any = useThree();
  camera.position.set(...pos);
  camera.lookAt(...nhin);
  camera.updateProjectionMatrix();
  return null;
}
export function quayQuanh(k?: any, o?: any) {
  const c = o.chieu ?? 1;
  const g = (o.goc[0] + (o.goc[1] - o.goc[0]) * k) * c;
  const t = o.tam ?? [0, 0, 0];
  return [t[0] + Math.sin(g) * o.r, o.cao[0] + (o.cao[1] - o.cao[0]) * k, t[2] + Math.cos(g) * o.r];
}
export function San({
  lo
}: any) {
  return /* @__PURE__ */<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, lo ?? 0, 0]} receiveShadow={true}> /* @__PURE__ */<planeGeometry args={[80, 80]}></planeGeometry> /* @__PURE__ */<meshStandardMaterial color="#0d0d0f" metalness={0.55} roughness={0.32}></meshStandardMaterial></mesh>;
}
export function GianDen({
  bang,
  nhan = 0.5,
  tam = [0, 1, 0],
  canhBao = 0
}: any) {
  const mauNhan = useMemo(() => new Color().lerpColors(new Color(bang.nhan), new Color(bang.canhBao), canhBao), [bang, canhBao]);
  return /* @__PURE__ */<group> /* @__PURE__ */<ambientLight intensity={0.12}></ambientLight> /* @__PURE__ */<spotLight position={[tam[0] + 2.5, tam[1] + 8, tam[2] + 5]} angle={0.5} penumbra={0.75} intensity={260} color={bang.den} castShadow={true} shadow-mapSize-width={1024} shadow-mapSize-height={1024}></spotLight> /* @__PURE__ */<pointLight position={[tam[0] - 4.5, tam[1] + 0.8, tam[2] + 2]} intensity={7} color={LANH}></pointLight> /* @__PURE__ */<pointLight position={[tam[0], tam[1] + 2.2, tam[2] - 4]} intensity={20 + 50 * nhan} color={mauNhan}></pointLight></group>;
}
export function Bui({
  f,
  bang,
  so = 90,
  rong = 14,
  hatGiong
}: any) {
  const ngauNhien = (khoa?: any) => random(khoaNgauNhienA(hatGiong, khoa));
  return /* @__PURE__ */<group>{Array.from({
      length: so
    }, (_?: any, i?: any) => {
      const x = (ngauNhien(`bx${i}`) - 0.5) * rong;
      const z = (ngauNhien(`bz${i}`) - 0.5) * rong - 2;
      const y0 = ngauNhien(`by${i}`) * 7;
      const y = (y0 + f * (4e-3 + ngauNhien(`bv${i}`) * 0.01)) % 7 - 0.5;
      const r = 0.012 + ngauNhien(`br${i}`) * 0.025;
      const nhay = 0.5 + 0.5 * Math.sin(f * 0.08 + i);
      return /* @__PURE__ */<mesh key={i} position={[x + Math.sin(f * 0.01 + i) * 0.2, y, z]}> /* @__PURE__ */<sphereGeometry args={[r, 8, 8]}></sphereGeometry> /* @__PURE__ */<meshBasicMaterial color={bang.den} transparent={true} opacity={0.2 + 0.6 * nhay}></meshBasicMaterial></mesh>;
    })}</group>;
}
const khoTexture = /* @__PURE__ */new Map();
function textureChu(chu?: any, mau?: any, quang?: any) {
  const khoa = `${chu}|${mau}|${quang}`;
  const co = khoTexture.get(khoa);
  if (co) return co;
  const PX = 120;
  const dong = chu.split("\n");
  const c = document.createElement("canvas");
  const g = c.getContext("2d");
  g.font = `900 ${PX}px ${PHONG.dam}`;
  const rong = Math.max(...dong.map((d?: any) => g.measureText(d).width));
  c.width = Math.ceil(rong + PX * 0.8);
  c.height = Math.ceil(PX * 1.25 * dong.length + PX * 0.5);
  g.font = `900 ${PX}px ${PHONG.dam}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  if (quang) {
    g.shadowColor = `rgba(${quang},0.85)`;
    g.shadowBlur = PX * 0.35;
  }
  g.fillStyle = mau;
  dong.forEach((d?: any, i?: any) => g.fillText(d, c.width / 2, PX * 0.25 + PX * 1.25 * (i + 0.5)));
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  const kq = {
    tex,
    tiLe: c.width / c.height
  };
  khoTexture.set(khoa, kq);
  return kq;
}
export function NhanChu3D({
  chu,
  vt,
  cao,
  mau,
  quang = null,
  mo = 1
}: any) {
  const {
    tex,
    tiLe
  }: any = useMemo(() => textureChu(chu.toUpperCase(), mau, quang), [chu, mau, quang]);
  if (!chu || mo <= 1e-3) return null;
  const dong = chu.split("\n").length;
  const h = cao * (dong * 1.25 + 0.5) / 1.25;
  return /* @__PURE__ */<sprite position={vt} scale={[h * tiLe, h, 1]} renderOrder={10}> /* @__PURE__ */<spriteMaterial map={tex} transparent={true} opacity={mo} depthWrite={false} fog={false} toneMapped={false}></spriteMaterial></sprite>;
}
function hinhThoi() {
  const s = new Shape();
  s.moveTo(-0.62, 0);
  s.lineTo(0.62, 0);
  s.lineTo(0.48, 0.34);
  s.lineTo(-0.48, 0.34);
  s.closePath();
  const g = new ExtrudeGeometry(s, {
    depth: 0.5,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 2
  });
  g.translate(0, -0.17, -0.25);
  return g;
}
export const DAY_VAT = {
  xu: 0.135,
  khoi: 0.36,
  thoi: 0.37
};
export function useVat(vat?: any, bang?: any, canhBao: any = 0) {
  return useMemo(() => {
    const mau = new Color().lerpColors(new Color(bang.kimLoai), new Color(bang.canhBao), canhBao);
    const geo = vat === "xu" ? new CylinderGeometry(0.62, 0.62, 0.13, 64) : vat === "khoi" ? new BoxGeometry(0.62, 0.34, 0.62) : hinhThoi();
    const mat = vat === "khoi" ? new MeshStandardMaterial({
      color: "#1b1b20",
      metalness: 0.6,
      roughness: 0.25,
      emissive: mau,
      emissiveIntensity: 0.35
    }) : new MeshStandardMaterial({
      color: mau,
      metalness: 1,
      roughness: 0.22,
      emissive: new Color(bang.toi),
      emissiveIntensity: 0.25
    });
    return {
      geo,
      mat
    };
  }, [vat, bang, canhBao]);
}
