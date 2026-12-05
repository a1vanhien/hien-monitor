import { taoXeGothic } from "./mo-hinh-xe-gothic";
import { MayQuay, MoiTruong } from "./chung3d";
import { useKhungMotion } from "./khung-hinh";
import { docXeGothic } from "../../shared/motion/xe-gothic";
import { docPhanCanh, dongThoiGian } from "../../shared/motion/phan-canh";
import { PhuDe } from "./ChuVideo";
import { bangCho } from "../../shared/motion/khoa";
import { Fragment, useEffect, useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
function CanhXe({
  keHoach,
  so,
  khung,
  doDai,
  t,
  ngang
}: any) {
  const xe = useMemo(() => taoXeGothic(keHoach.mauSon), [keHoach.mauSon]);
  useEffect(() => () => xe.huy(), [xe]);
  const c = keHoach.canh[so],
    u = Math.min(1, Math.max(0, khung / Math.max(1, doDai))),
    nhac = Math.sin(Math.min(1, u * 2) * Math.PI / 2) ** 2;
  xe.capNhat(t, c.hanhDong === "mo-cua" ? nhac : 0, c.hanhDong === "cua-so" ? nhac : 0, c.hanhDong === "banh-xe" ? 1 : 0, c.hanhDong === "tach-lop" ? nhac : 0, c.hanhDong === "den-xe" || c.hanhDong === "mo-cua");
  const a = 0.57 + (c.hanhDong === "toan-canh" ? u * 0.35 : 0),
    r = ngang ? 11.9 : 16.2;
  let pos = [Math.sin(a) * r, 5.6, Math.cos(a) * r],
    tam = [0.2, 2.1, 0];
  if (c.gocMay === "ngang") pos = [0.2, 3.8, r];
  if (c.gocMay === "truoc") pos = [r, 3.6, 3.5];
  if (c.gocMay === "sau") pos = [-r, 3.8, 3.8];
  if (c.gocMay === "can-canh" && ngang) {
    pos = [3.6, 3.6, 7.2];
    tam = [-0.25, 2.5, 0.6];
  }
  if (c.hanhDong === "tach-lop") pos = [6.5, 6.5, ngang ? 12 : 18];
  return /* @__PURE__ */<Fragment> /* @__PURE__ */<MayQuay pos={pos} nhin={tam}></MayQuay> /* @__PURE__ */<MoiTruong></MoiTruong> /* @__PURE__ */<ambientLight intensity={0.5}></ambientLight> /* @__PURE__ */<hemisphereLight args={["#fff9e8", "#695f56", 1.1]}></hemisphereLight> /* @__PURE__ */<directionalLight position={[1, 8, 7]} intensity={3.1} color="#fff2d9" castShadow={true} shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-normalBias={0.025}></directionalLight> /* @__PURE__ */<directionalLight position={[-6, 5, -5]} intensity={2.2} color="#dfedff"></directionalLight> /* @__PURE__ */<primitive object={xe.goc}></primitive> /* @__PURE__ */<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.035, 0]} receiveShadow={true}> /* @__PURE__ */<planeGeometry args={[200, 200]}></planeGeometry> /* @__PURE__ */<meshStandardMaterial color="#ddd3bd" roughness={0.85}></meshStandardMaterial></mesh> /* @__PURE__ */<gridHelper args={[18, 36, "#b6ab97", "#ccc2ad"]} position={[c.hanhDong === "banh-xe" ? -(t * 1.8) % 0.5 : 0, -0.025, 0]}></gridHelper></Fragment>;
}
export function XeGothic({
  raw,
  moc
}: any) {
  const frame = useCurrentFrame(),
    {
      rong: w,
      cao: h,
      ngang
    }: any = useKhungMotion();
  const loi = moc.cau.map((c2?: any) => c2.loi),
    keHoach = useMemo(() => docXeGothic(raw.xeGothic, loi), [raw, moc]);
  const pc = useMemo(() => docPhanCanh(raw, loi).pc, [raw, moc]),
    ds = useMemo(() => dongThoiGian(pc, moc), [pc, moc]);
  const so = Math.max(0, ds.findIndex((c2?: any) => frame >= c2.tu && frame < c2.den)),
    cur = frame >= ds[ds.length - 1].den ? ds.length - 1 : so,
    c = ds[cur];
  return /* @__PURE__ */<AbsoluteFill style={{
    background: "#e8dfcb"
  }}> /* @__PURE__ */<ThreeCanvas width={w} height={h} shadows={true} camera={{
      fov: 40,
      near: 0.1,
      far: 200,
      position: [8, 6, 10]
    }} style={{
      position: "absolute",
      inset: 0
    }}> /* @__PURE__ */<color attach="background" args={["#e8dfcb"]}></color> /* @__PURE__ */<fog attach="fog" args={["#e8dfcb", 18, 48]}></fog> /* @__PURE__ */<CanhXe keHoach={keHoach} so={cur} khung={frame - c.tu} doDai={c.den - c.tu} t={frame / 30} ngang={ngang}></CanhXe></ThreeCanvas> /* @__PURE__ */<div style={{
      position: "absolute",
      left: w * 0.045,
      top: h * 0.045,
      color: "#342f2b",
      borderTop: "2px solid #746955",
      paddingTop: 12
    }}> /* @__PURE__ */<div style={{
        fontFamily: "InterMotion",
        fontSize: ngang ? 16 : 20,
        letterSpacing: 4
      }}>TUNGDV MOTION · BỘ SƯU TẬP</div> /* @__PURE__ */<div style={{
        fontFamily: "Georgia,serif",
        fontSize: ngang ? 45 : 52,
        marginTop: 8
      }}>Cỗ xe Gothic</div> /* @__PURE__ */<div style={{
        fontFamily: "InterMotion",
        fontSize: ngang ? 17 : 21,
        letterSpacing: 2,
        marginTop: 8
      }}>GỖ · KIM LOẠI · THỦ CÔNG</div></div> /* @__PURE__ */<div aria-hidden="true" style={{
      position: "absolute",
      inset: "3%",
      border: "1px solid #95877388",
      pointerEvents: "none"
    }}></div> /* @__PURE__ */<PhuDe pc={pc} moc={moc} bang={bangCho("vang")} netTay={true}></PhuDe></AbsoluteFill>;
}
