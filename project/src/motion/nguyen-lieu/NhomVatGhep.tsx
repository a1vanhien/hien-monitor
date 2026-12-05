import { napVatThe3D } from "./nap-vat-the";
import { datDoMo, taoVatTrinhBay } from "./vat-trinh-bay";
import { taoDongTacNguon } from "./dong-tac-nguon";
import { tuTheVat } from "../../shared/motion/chuyen-dong-vat";
import { tuTheVatGhep } from "../../shared/motion/vat-ghep";
import { createElement, useEffect, useRef, useState } from "react";
import { cancelRender, continueRender, delayRender } from "remotion";
import { useThree } from "@react-three/fiber";
export function NhomVatGhep({
  ds,
  url,
  f,
  d,
  fps,
  c,
  chieu
}: any) {
  const [handle]: any = useState(() => delayRender("\u0110ang n\u1EA1p c\u1EA5u tr\xFAc gh\xE9p v\u1EADt"));
  const [daNap, setDaNap]: any = useState();
  const daNha = useRef(false),
    advance = useThree((s?: any) => s.advance);
  useEffect(() => {
    let song = true;
    const dongTac: any[] = [];
    if (!url.startsWith("http://127.0.0.1:")) {
      cancelRender(new Error("Thi\u1EBFu ngu\u1ED3n kho n\u1ED9i b\u1ED9."));
      return;
    }
    Promise.all(ds.map((v?: any) => napVatThe3D(url + v.vat.tep.split("/").map(encodeURIComponent).join("/")))).then((v?: any) => {
      if (song) setDaNap(v.map((x?: any, i?: any) => {
        const vat = taoVatTrinhBay(x.nhom),
          tac = taoDongTacNguon(vat.nhom, x.doan, ds[i].dongTac, ds[i].vat.tep);
        if (tac) {
          dongTac.push(tac);
          tac.datThoiGian(f / fps);
        }
        return {
          ...x,
          ...vat,
          dongTac: tac
        };
      }));
    }).catch(cancelRender);
    return () => {
      song = false;
      dongTac.forEach((d2?: any) => d2.huy());
      if (!daNha.current) {
        daNha.current = true;
        continueRender(handle);
      }
    };
  }, [ds, url, handle]);
  useEffect(() => {
    if (daNap && !daNha.current) {
      advance(0);
      daNha.current = true;
      continueRender(handle);
    }
  }, [daNap, advance, handle]);
  if (!daNap) return null;
  const t = Math.max(0, Math.min(1, f / Math.max(1, d - 1)));
  const tuThe: any[] = [];
  const pose = tuTheVat(f, fps, d, c.xuatHien, c.chuyenDong, chieu);
  ds.forEach((v?: any, i?: any) => {
    var _a;
    let {
      viTri,
      quay,
      tyLe
    }: any = tuTheVatGhep(v, t);
    (_a = daNap[i].dongTac) == null ? void 0 : _a.datThoiGian(f / fps);
    datDoMo(daNap[i], pose.mo);
    if (v.neo !== void 0) {
      const p = tuThe[v.neo],
        kichThuoc = daNap[v.neo].kichThuocGoc;
      const cao = kichThuoc[1] / Math.max(...kichThuoc) * p.tyLe;
      viTri = [p.viTri[0] + viTri[0] * Math.cos(p.quay) + viTri[2] * Math.sin(p.quay), p.viTri[1] + cao + viTri[1], p.viTri[2] - viTri[0] * Math.sin(p.quay) + viTri[2] * Math.cos(p.quay)];
      quay += p.quay;
    }
    tuThe.push({
      viTri,
      quay,
      tyLe
    });
  });
  return /* @__PURE__ */createElement("group", {
    position: pose.viTri,
    rotation: pose.quay,
    scale: pose.tyLe
  }, ds.map((_?: any, i?: any) => /* @__PURE__ */createElement("group", {
    key: i,
    position: tuThe[i].viTri,
    rotation: [0, tuThe[i].quay, 0],
    scale: tuThe[i].tyLe
  }, /* @__PURE__ */createElement("primitive", {
    object: daNap[i].nhom
  }))));
}
