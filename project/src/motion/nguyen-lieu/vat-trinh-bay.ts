import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
export function taoVatTrinhBay(nhom?: any) {
  const ban = clone(nhom),
    vatLieu: any[] = [];
  const sao = (m?: any) => {
    const v = m.clone();
    vatLieu.push({
      m: v,
      mo: m.opacity,
      trong: m.transparent,
      ghiSau: m.depthWrite
    });
    return v;
  };
  ban.traverse((o?: any) => {
    const mesh = o;
    if (mesh.isMesh) mesh.material = Array.isArray(mesh.material) ? mesh.material.map(sao) : sao(mesh.material);
  });
  return {
    nhom: ban,
    vatLieu
  };
}
export function datDoMo(vat?: any, mo?: any) {
  for (const m of vat.vatLieu) {
    const trong = m.trong || mo < 0.999;
    if (m.m.transparent !== trong) {
      m.m.transparent = trong;
      m.m.needsUpdate = true;
    }
    m.m.opacity = m.mo * mo;
    m.m.depthWrite = m.ghiSau && mo > 0.98;
  }
}
