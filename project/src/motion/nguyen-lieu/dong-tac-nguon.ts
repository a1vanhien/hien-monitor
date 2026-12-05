import { DOAN_DONG_TAC, docDongTacNguon } from "../../shared/motion/dong-tac-nguon";
import { AnimationMixer, Box3, LoopRepeat, Matrix4 } from "three";
export function taoDongTacNguon(nhom?: any, doan?: any, dongTac?: any, tep?: any) {
  if (docDongTacNguon(dongTac, tep) === void 0) return void 0;
  const clip = doan.find((c?: any) => c.name === DOAN_DONG_TAC[dongTac]);
  if (!clip || !clip.tracks.length || !Number.isFinite(clip.duration) || clip.duration <= 0) throw new Error("Thi\u1EBFu \u0111o\u1EA1n \u0111\u1ED9ng t\xE1c trong v\u1EADt \u0111\xE3 n\u1EA1p.");
  const may = new AnimationMixer(nhom),
    hanhDong = may.clipAction(clip);
  hanhDong.setLoop(LoopRepeat, Infinity).play();
  const hop = new Box3(),
    hopMesh = new Box3(),
    nghich = new Matrix4(),
    tuongDoi = new Matrix4();
  return {
    datThoiGian: (giay?: any) => {
      var _a;
      may.setTime(Math.max(0, giay) % clip.duration);
      (_a = nhom.parent) == null ? void 0 : _a.updateWorldMatrix(true, false);
      nhom.updateMatrixWorld(true);
      nghich.copy(nhom.matrixWorld).invert();
      hop.makeEmpty();
      nhom.traverse((v?: any) => {
        const mesh = v;
        if (!mesh.isMesh) return;
        if (mesh.isSkinnedMesh) mesh.computeBoundingBox();else if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
        const box = mesh.isSkinnedMesh ? mesh.boundingBox : mesh.geometry.boundingBox;
        if (box) hop.union(hopMesh.copy(box).applyMatrix4(tuongDoi.multiplyMatrices(nghich, mesh.matrixWorld)));
      });
      if (!hop.isEmpty()) nhom.position.y = -hop.min.y * nhom.scale.y;
      nhom.updateMatrixWorld(true);
    },
    huy: () => {
      may.stopAllAction();
      may.uncacheRoot(nhom);
    }
  };
}
