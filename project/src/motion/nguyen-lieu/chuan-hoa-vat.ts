import { Box3, Group, Vector3 } from "three";
const XE_Z_UP = ["Cop", "NormalCar1", "NormalCar2", "SportsCar", "SportsCar2", "SUV", "Taxi"];
export function chuanHoaVat3D(scene?: any, tep?: any) {
  const nhom = new Group(),
    truc = new Group();
  if (XE_Z_UP.some((ten?: any) => tep.endsWith(`quaternius-cars/${ten}.glb`))) {
    truc.rotation.order = "YXZ";
    truc.rotation.set(-Math.PI / 2, Math.PI, 0);
  }
  truc.add(scene);
  nhom.add(truc);
  nhom.updateMatrixWorld(true);
  const hop = new Box3().setFromObject(nhom),
    kichThuoc = hop.getSize(new Vector3()),
    tam = hop.getCenter(new Vector3());
  const canh = Math.max(kichThuoc.x, kichThuoc.y, kichThuoc.z);
  if (!Number.isFinite(canh) || canh <= 0) throw new Error("V\u1EADt th\u1EC33D kh\xF4ng c\xF3 k\xEDch th\u01B0\u1EDBc h\u1EE3p l\u1EC7.");
  let soMesh = 0;
  nhom.traverse((vat?: any) => {
    if ("isMesh" in vat && vat.isMesh) {
      soMesh++;
      vat.castShadow = true;
      vat.receiveShadow = true;
    }
  });
  nhom.scale.multiplyScalar(1 / canh);
  nhom.position.set(-tam.x / canh, -hop.min.y / canh, -tam.z / canh);
  nhom.updateMatrixWorld(true);
  return {
    nhom,
    kichThuocGoc: [kichThuoc.x, kichThuoc.y, kichThuoc.z],
    soMesh
  };
}
