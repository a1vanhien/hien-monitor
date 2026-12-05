export function loXoBienTap(t?: any, doCung: any = 320, can: any = 30) {
  if (t <= 0) return 0;
  const w = Math.sqrt(doCung),
    z = can / (2 * w);
  if (z >= 1) return 1 - Math.exp(-w * t) * (1 + w * t);
  const a = Math.sqrt(1 - z * z),
    wd = w * a;
  return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + z / a * Math.sin(wd * t));
}
export const kepBienTap = (n?: any) => Math.max(0, Math.min(1, n));
export function mayBienTap(t?: any, dai?: any) {
  const k = kepBienTap(t / Math.max(0.1, dai)),
    muot = k * k * (3 - 2 * k);
  return Math.exp(Math.log(1.025) * muot) * (1 + 0.012 * Math.exp(-Math.max(0, t) * 5));
}
