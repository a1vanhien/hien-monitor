function SanKhauGuong({
  data,
  chiSo
}: any) {
  const bo = (0, react.useMemo)(() => {
    const hop = baoCanhCode(data, chiSo),
      hinh = new PlaneGeometry(Math.max(12, hop.max.x - hop.min.x + 8), Math.max(12, hop.max.z - hop.min.z + 8));
    const guong = new Reflector(hinh, {
      textureWidth: 1024,
      textureHeight: 1024,
      color: "#a5b8be",
      clipBias: 3e-3
    });
    return {
      guong,
      hinh,
      tam: [(hop.min.x + hop.max.x) / 2, hop.min.y - 0.025, (hop.min.z + hop.max.z) / 2]
    };
  }, [data, chiSo]);
  (0, react.useEffect)(() => () => {
    bo.guong.getRenderTarget().dispose();
    for (const m of Array.isArray(bo.guong.material) ? bo.guong.material : [bo.guong.material]) m.dispose();
    bo.hinh.dispose();
  }, [bo]);
  return /* @__PURE__ */React.createElement("primitive", {
    object: bo.guong,
    position: bo.tam,
    rotation: [-Math.PI / 2, 0, 0]
  });
}
