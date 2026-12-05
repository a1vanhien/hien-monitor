async function napVatThe3D(url?: any) {
  const gltf = await new GLTFLoader().loadAsync(url);
  return {
    ...chuanHoaVat3D(gltf.scene, decodeURIComponent(new URL(url).pathname)),
    doan: gltf.animations
  };
}
