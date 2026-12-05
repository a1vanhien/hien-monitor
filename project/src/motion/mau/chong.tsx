import { DAY_VAT, GianDen, MayQuay, NhanChu3D, San, quayQuanh, useVat } from "../khung/chung3d";
import { khoaNgauNhienA } from "../../shared/motion/bo-mau-a";
import { interpolate, random, spring } from "remotion";
const TOI_DA = {
  xu: 20,
  khoi: 9,
  thoi: 9
};
export const chong = {
  San3D: ({
    p,
    f,
    d,
    fps,
    bang,
    chieu,
    hatGiong
  }: any) => {
    const {
      geo,
      mat
    }: any = useVat(p.vat, bang);
    const n = p.cot.length;
    const cach = n <= 3 ? 1.7 : 1.45;
    const lon = Math.max(...p.cot.map((c?: any) => c.cao), 1e-9);
    const so = p.cot.map((c?: any) => Math.max(1, Math.round(c.cao / lon * TOI_DA[p.vat])));
    const tongVat = so.reduce((a?: any, b?: any) => a + b, 0);
    const nhip = Math.min(3, d * 0.6 / tongVat);
    const day = DAY_VAT[p.vat];
    const vat: any[] = [];
    let thuTu = 0;
    p.cot.forEach((_?: any, c?: any) => {
      const x = (c - (n - 1) / 2) * cach;
      for (let k2 = 0; k2 < so[c]; k2++) {
        const vao = thuTu * nhip;
        thuTu++;
        if (f < vao) continue;
        const s = spring({
          frame: f - vao,
          fps,
          config: {
            damping: 13,
            stiffness: 140,
            mass: 0.6
          }
        });
        const yDich = day / 2 + k2 * day;
        const lech = (random(khoaNgauNhienA(hatGiong, `l${c}-${k2}`)) - 0.5) * 0.08;
        vat.push(/* @__PURE__ */<mesh key={`${c}-${k2}`} geometry={geo} material={mat} castShadow={true} receiveShadow={true} position={[x + lech, interpolate(s, [0, 1], [yDich + 6, yDich]), lech]} rotation={[0, random(khoaNgauNhienA(hatGiong, `r${c}${k2}`)) * (p.vat === "xu" ? 6 : 0.25), 0]}></mesh>);
      }
    });
    const k = f / d;
    const caoNhat = Math.max(...so) * day;
    return /* @__PURE__ */<group> /* @__PURE__ */<MayQuay pos={quayQuanh(k, {
        r: 6.4 + n * 0.5,
        cao: [2, 2.4 + caoNhat * 0.25],
        goc: [-0.55, 0.2],
        chieu
      })} nhin={[0, Math.min(1.2, caoNhat * 0.45), 0]}></MayQuay> /* @__PURE__ */<San></San>{vat}{p.cot.map((c?: any, i?: any) => /* @__PURE__ */<NhanChu3D key={i} chu={c.nhan} vt={[(i - (n - 1) / 2) * cach, 0.22, 1.05]} cao={0.24} mau="#ffffff" mo={interpolate(f, [10 + i * 6, 25 + i * 6], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      })}></NhanChu3D>)} /* @__PURE__ */<GianDen bang={bang} nhan={0.6} tam={[0, 1, 0]}></GianDen></group>;
  }
};
