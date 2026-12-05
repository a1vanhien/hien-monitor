import { napVatThe3D } from "./nap-vat-the";
import { DanCanhToHop } from "./DanCanhToHop";
import { GianDen, MayQuay, San } from "../khung/chung3d";
import { Fragment, useEffect, useRef, useState } from "react";
import { cancelRender, continueRender, delayRender, spring } from "remotion";
import { useThree } from "@react-three/fiber";
export function CanhVatKho({
  vat,
  url,
  f,
  fps,
  bang,
  chieu,
  danCanh,
  d = 90,
  khungNen
}: any) {
  const [handle]: any = useState(() => delayRender("\u0110ang n\u1EA1p v\u1EADt t\u1EEB kho"));
  const [daNap, setDaNap]: any = useState(null);
  const daNha = useRef(false);
  const advance = useThree((s?: any) => s.advance);
  useEffect(() => {
    let song = true;
    if (!url.startsWith("http://127.0.0.1:")) {
      cancelRender(new Error("Thi\u1EBFu ngu\u1ED3n kho n\u1ED9i b\u1ED9."));
      return;
    }
    void napVatThe3D(url + vat.tep.split("/").map(encodeURIComponent).join("/")).then((v?: any) => {
      if (song) setDaNap(v);
    }).catch((e?: any) => {
      if (song) cancelRender(e);
    });
    return () => {
      song = false;
      if (!daNha.current) {
        daNha.current = true;
        continueRender(handle);
      }
    };
  }, [vat.tep, url, handle]);
  useEffect(() => {
    if (daNap && !daNha.current) {
      advance(0);
      daNha.current = true;
      continueRender(handle);
    }
  }, [daNap, handle, advance]);
  const len = spring({
    frame: f,
    fps,
    config: {
      damping: 18,
      stiffness: 90
    }
  });
  if (danCanh) return /* @__PURE__ */<DanCanhToHop nhom={(daNap == null ? void 0 : daNap.nhom) ?? null} c={danCanh} url={url} f={f} khungNen={khungNen} d={d} fps={fps} bang={bang} chieu={chieu}></DanCanhToHop>;
  return /* @__PURE__ */<Fragment> /* @__PURE__ */<MayQuay pos={[Math.sin(f * 4e-3) * 0.4 * chieu, 3.6, 9]} nhin={[0, 1.4, 0]}></MayQuay> /* @__PURE__ */<GianDen bang={bang} nhan={0.8} tam={[0, 1.4, 0]}></GianDen> /* @__PURE__ */<San></San> /* @__PURE__ */<mesh position={[0, 0.12, 0]} receiveShadow={true}> /* @__PURE__ */<cylinderGeometry args={[1.8, 1.9, 0.24, 64]}></cylinderGeometry> /* @__PURE__ */<meshStandardMaterial color="#263040" metalness={0.25} roughness={0.5}></meshStandardMaterial></mesh>{daNap && /* @__PURE__ */<group position={[0, 0.25, 0]} rotation={[0, Math.sin(f * 8e-3) * 0.25 * chieu, 0]} scale={2.6 * len}> /* @__PURE__ */<primitive object={daNap.nhom}></primitive></group>}</Fragment>;
}
