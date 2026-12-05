import { useKhungMotion } from "./khung-hinh";
import { dongThoiGian } from "../../shared/motion/phan-canh";
import { duLieuPhongCachDacBiet } from "../../shared/motion/phong-cach-dac-biet";
import { MoiTruong } from "./chung3d";
import { CanhCode } from "./CanhCode";
import { bangCho } from "../../shared/motion/khoa";
import { HauKyPhongCachDotHai, laHauKyDotHai } from "./HauKyPhongCachDotHai";
import { PhuDe } from "./ChuVideo";
import { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
export function PhongCachDacBiet({
  data,
  pc,
  moc,
  mau,
  tieuDeDayDu
}: any) {
  const f = useCurrentFrame(),
    {
      rong: w,
      cao: h,
      ngang
    }: any = useKhungMotion(),
    ds = useMemo(() => dongThoiGian(pc, moc), [pc, moc]),
    hinh = useMemo(() => duLieuPhongCachDacBiet(data, mau), [data, mau]);
  const i = ds.findIndex((c?: any) => f >= c.tu && f < c.den),
    chiSo = i < 0 ? ds.length - 1 : i,
    pixel = mau.kieu === "diem-anh",
    toi = ["hologram", "hat", "diem-anh", "ascii", "crt", "led", "may"].includes(mau.kieu);
  const chu = typeof tieuDeDayDu === "string" && tieuDeDayDu.trim() ? tieuDeDayDu.replace(/\s+/g, " ").trim().slice(0, 120) : pc.tieuDe,
    font = ngang ? Math.max(38, Math.min(64, 2e3 / Math.max(22, chu.length))) : Math.max(50, Math.min(68, 2200 / Math.max(22, chu.length)));
  return /* @__PURE__ */<AbsoluteFill style={{
    background: mau.nen
  }}> /* @__PURE__ */<ThreeCanvas width={w} height={h} dpr={pixel ? 0.2 : 1} shadows={true} camera={{
      fov: 54,
      near: 0.1,
      far: 200,
      position: [7, 5, 12]
    }} style={{
      position: "absolute",
      inset: 0,
      width: w,
      height: h,
      imageRendering: pixel ? "pixelated" : void 0
    }}> /* @__PURE__ */<MoiTruong></MoiTruong> /* @__PURE__ */<CanhCode data={hinh} chiSo={chiSo} f={Math.max(0, Math.min(hinh.canh[chiSo].khung.length - 1, f - ds[chiSo].tu))} bang={bangCho("luc")} phongCachDacBiet={mau}></CanhCode>{laHauKyDotHai(mau.kieu) && /* @__PURE__ */<HauKyPhongCachDotHai kieu={mau.kieu} frame={f} tong={Math.ceil(moc.tong * 30)} nen={mau.nen}></HauKyPhongCachDotHai>}</ThreeCanvas>{mau.kieu === "sa-ban" && /* @__PURE__ */<AbsoluteFill aria-hidden={true} style={{
      backdropFilter: "blur(2px)",
      maskImage: "linear-gradient(black,transparent 28%,transparent 76%,black)",
      pointerEvents: "none"
    }}></AbsoluteFill>}{["mau-nuoc", "in-luoi", "phu-dieu"].includes(mau.kieu) && /* @__PURE__ */<AbsoluteFill aria-hidden={true} style={{
      opacity: 0.09,
      mixBlendMode: "multiply",
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")`,
      pointerEvents: "none"
    }}></AbsoluteFill>} /* @__PURE__ */<div style={{
      position: "absolute",
      left: w * 0.05,
      right: w * 0.05,
      top: h * 0.045,
      color: mau.muc,
      fontFamily: "InterMotion",
      borderTop: `${mau.kieu === "diem-anh" ? 5 : 2}px solid ${mau.nhanMau}`,
      paddingTop: ngang ? 14 : 20
    }}> /* @__PURE__ */<div style={{
        fontSize: ngang ? 15 : 20,
        letterSpacing: 3,
        textTransform: "uppercase",
        color: mau.nhanMau
      }}>{mau.ten}</div> /* @__PURE__ */<div style={{
        fontFamily: ["mau-nuoc", "phu-dieu", "in-luoi"].includes(mau.kieu) ? "Georgia,serif" : "InterMotion",
        fontSize: font,
        lineHeight: 1.18,
        fontWeight: 600,
        marginTop: 9,
        maxWidth: ngang ? "80%" : "100%",
        overflowWrap: "break-word"
      }}>{chu}</div></div> /* @__PURE__ */<div aria-hidden={true} style={{
      position: "absolute",
      left: w * 0.05,
      bottom: h * 0.045,
      color: mau.muc,
      opacity: 0.65,
      fontSize: ngang ? 13 : 17,
      fontFamily: "InterMotion",
      letterSpacing: 2
    }}>{mau.nhan.toLocaleUpperCase("vi")}</div> /* @__PURE__ */<PhuDe pc={pc} moc={moc} bang={{
      ...bangCho("luc"),
      nhan: mau.muc,
      toi: mau.nhanMau
    }} nenCode={toi ? mau.nen : void 0} phongCach={{
      nen: mau.nen,
      chu: mau.muc,
      nhan: mau.nhanMau
    }}></PhuDe></AbsoluteFill>;
}
