const kep = (v?: any) => Math.max(0, Math.min(1, v));
const mem = (v?: any) => {
  const k = kep(v);
  return k * k * (3 - 2 * k);
};
export function trangThaiKhiCau(p?: any, f?: any, d?: any, fps?: any) {
  const t = kep(f / Math.max(1, d - 1)),
    so = Math.max(1, Math.min(4, p.tai));
  const lucTha = (i?: any) => 0.28 + i * 0.34 / Math.max(1, so - 1);
  const caoTai = (k?: any) => p.buong ? Array.from({
    length: so
  }, (_?: any, i?: any) => mem((k - lucTha(i)) / 0.22) * 0.34).reduce((a?: any, b?: any) => a + b, 0) : 0;
  const lac = (k?: any) => Math.sin(k * Math.max(1, d - 1) / fps * 1.1) * 0.025;
  const cao = caoTai(t) + lac(t);
  const tui = Array.from({
    length: so
  }, (_?: any, i?: any) => {
    const tha = p.buong && t >= lucTha(i),
      giay = Math.max(0, t - lucTha(i)) * Math.max(1, d - 1) / fps;
    const caoLucTha = caoTai(lucTha(i)) + lac(lucTha(i));
    return {
      i,
      daTha: tha,
      x: (i - (so - 1) / 2) * 0.53 + (tha ? Math.sin(i * 2.3) * Math.min(0.15, giay * 0.07) : 0),
      y: tha ? Math.max(0.055, 1.02 + caoLucTha - 2.8 * giay * giay) : 1.02 + cao,
      quay: tha ? Math.min(0.18, giay * 0.25) * (i % 2 ? 1 : -1) : 0
    };
  });
  return {
    t,
    cao,
    tui,
    taiCon: tui.filter((x?: any) => !x.daTha).length,
    dangTha: tui.some((x?: any) => x.daTha && x.y > 0.06)
  };
}
