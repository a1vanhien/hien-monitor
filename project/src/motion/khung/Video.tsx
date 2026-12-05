import { KhungHinhMotion, useKhungMotion } from "./khung-hinh";
import { ANH_SANG, laBoiCanh } from "../../shared/motion/boi-canh";
import { MAU_KHONG_GIAN, docDanCanhThu } from "../../shared/motion/dan-canh-thu";
import { BO_CUC, FPS, H, MAY_QUAY, NEN, SUONG, W, bangCho } from "../../shared/motion/khoa";
import { KHO_MAU } from "../mau/index";
import { CanhNetVe } from "./CanhNetVe";
import { CanhNguyenLieu, laKieuNguyenLieu } from "./CanhNguyenLieu";
import { KHO_NET_2D } from "../mau/net-2d";
import { Bui, MoiTruong } from "./chung3d";
import { CanhVatKho } from "../nguyen-lieu/CanhVatKho";
import { CanhCode } from "./CanhCode";
import { laMauKeChuyen, vungHinhMau } from "../../shared/motion/mau-ke-chuyen";
import { laKieuHoatHinh } from "../../shared/motion/hoat-hinh";
import { docPhanCanh, dongThoiGian, lichTieng } from "../../shared/motion/phan-canh";
import { dangChuyenCanh, khungNoiCanh } from "../../shared/motion/chuyen-canh-thu";
import { PhuDe, TieuDe, usePhong } from "./ChuVideo";
import { docMauChu } from "../../shared/motion/chu";
import { docMauRiengDaChot } from "../../shared/motion/mau-rieng";
import { docDauMauVideo } from "../../shared/motion/bo-mau-video";
import { timMauMotion } from "../../shared/mau-motion";
import { laKieuBienTap } from "../../shared/motion/mau-bien-tap";
import { CanhBienTap } from "./CanhBienTap";
import { KhungKeChuyen } from "./KhungKeChuyen";
import { timMauMaNgoai } from "../../shared/motion/ma-mau-ngoai";
import { MaMauNgoai } from "./MaMauNgoai";
import { MAU_THU_VIEN_HOAT_HINH } from "../../shared/motion/thu-vien-hoat-hinh";
import { ThuVienHoatHinh } from "./ThuVienHoatHinh";
import { timMauYoutube } from "../../shared/motion/mau-youtube";
import { MauYoutube } from "./MauYoutube";
import { timPhongCachDacBiet } from "../../shared/motion/phong-cach-dac-biet";
import { PhongCachDacBiet } from "./PhongCachDacBiet";
import { MAU_XE_GOTHIC } from "../../shared/motion/xe-gothic";
import { XeGothic } from "./XeGothic";
import { BanVeKyThuat3D } from "./BanVeKyThuat3D";
import { MAU_BIEN_TAP_DAC_BIET } from "../../shared/motion/bien-tap-dac-biet";
import { BienTapDacBiet } from "./BienTapDacBiet";
import { MAU_NET_TAY } from "../../shared/motion/minh-hoa-net-tay";
import { MAU_NGUOI_QUE } from "../../shared/motion/nguoi-que";
import { MinhHoaNetTay } from "./MinhHoaNetTay";
import { MAU_NGUOI_QUE_DIEN_ANH } from "../../shared/motion/nguoi-que-dien-anh";
import { NguoiQueDienAnh } from "./NguoiQueDienAnh";
import { MAU_CAT_GIAY } from "../../shared/motion/cat-giay-minh-hoa";
import { CatGiayMinhHoa } from "./CatGiayMinhHoa";
import { CuonTranh } from "./CuonTranh";
import { KhungMauVideo } from "./KhungMauVideo";
import { ChuSangTao } from "./ChuSangTao";
import { mauNenCode } from "../../shared/motion/bo-cuc-code";
import { Fragment, useMemo } from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
const Video_canhLuc = (ds?: any, f?: any) => ds.find((c?: any) => f >= c.tu && f < c.den) ?? ds[ds.length - 1];
function SanKhau({
  ds,
  bang,
  duLieuCode,
  la2D,
  khoVatUrl,
  canh,
  khung,
  danCanh,
  mauKeChuyen,
  moc
}: any) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const {
    rong: W2,
    cao: H2,
    boCuc: BO_CUC2
  }: any = useKhungMotion();
  const hienTai = useCurrentFrame();
  const frame = khung ?? hienTai;
  const {
    fps
  }: any = useVideoConfig();
  const c = canh ?? Video_canhLuc(ds, frame);
  const moiTruong = danCanh && laBoiCanh(danCanh.khongGian);
  const nen = danCanh ? moiTruong && danCanh.khongGian !== "vu-tru" ? ANH_SANG[danCanh.anhSang ?? "ban-ngay"].troi : MAU_KHONG_GIAN[danCanh.khongGian].nen : NEN;
  const M = c.mau === "ai-code" || c.mau === "ai-cau-truc" ? null : KHO_MAU[c.mau];
  if (mauKeChuyen === "phac-thao" && duLieuCode) return /* @__PURE__ */<CanhNetVe data={duLieuCode} chiSo={c.chiSo} f={frame - c.tu}></CanhNetVe>;
  if (duLieuCode && laKieuNguyenLieu(mauKeChuyen)) return /* @__PURE__ */<CanhNguyenLieu data={duLieuCode} chiSo={c.chiSo} f={frame - c.tu} kieu={mauKeChuyen} mocCau={["truyen-tranh", "bang-chuyen", "vong-xoay", "sach-lat"].includes(mauKeChuyen) ? moc == null ? void 0 : moc.cau.slice(c.tuCau, c.denCau + 1).map((x?: any) => Math.round(x.batDau * FPS) - c.tu) : void 0} mocCuoiCau={["bang-chuyen", "sach-lat"].includes(mauKeChuyen) ? moc == null ? void 0 : moc.cau.slice(c.tuCau, c.denCau + 1).map((x?: any) => Math.ceil(x.ketThuc * FPS) - 1 - c.tu) : void 0}></CanhNguyenLieu>;
  if (la2D) {
    if (c.mau === "ai-code" || c.mau === "ai-cau-truc") throw new Error("Phong c\xE1ch 2D ch\u1EC9 d\xF9ng c\u1EA3nh trong kho \u0111\xE3 duy\u1EC7t.");
    const Ve = KHO_NET_2D[c.mau];
    return /* @__PURE__ */<Ve key={c.chiSo} p={c.thamSo} f={frame - c.tu} d={c.den - c.tu} fps={fps} bang={bang} chieu={((_a = c.bienTheA) == null ? void 0 : _a.chieu) ?? 1} hatGiong={(_b = c.bienTheA) == null ? void 0 : _b.hatGiong}></Ve>;
  }
  if (!M && !duLieuCode) throw new Error("Ch\u01B0a c\xF3 h\xECnh cho c\u1EA3nh AI thi\u1EBFt k\u1EBF.");
  const fov = (duLieuCode == null ? void 0 : duLieuCode.sanKhau) && c.mau === "ai-code" ? 54 : danCanh || c.vatKho ? MAY_QUAY.fov : 2 * Math.atan(Math.tan(MAY_QUAY.fov * Math.PI / 360) * H2 / BO_CUC2.sanKhauCao) * 180 / Math.PI;
  return /* @__PURE__ */<ThreeCanvas width={W2} height={H2} shadows={true} style={{
    position: "absolute",
    top: 0,
    left: 0
  }} camera={{
    ...MAY_QUAY,
    fov
  }}> /* @__PURE__ */<color attach="background" args={[nen]}></color> /* @__PURE__ */<fog attach="fog" args={[nen, ...(moiTruong ? danCanh.thoiTiet === "suong-nhe" ? [7, 28] : [24, 70] : SUONG)] as any}></fog> /* @__PURE__ */<MoiTruong></MoiTruong>{c.vatKho ? /* @__PURE__ */<CanhVatKho key={c.chiSo} vat={c.vatKho} url={khoVatUrl ?? ""} f={frame - c.tu} khungNen={frame} fps={fps} bang={bang} chieu={((_c = c.bienTheA) == null ? void 0 : _c.chieu) ?? 1} d={c.den - c.tu} danCanh={danCanh}></CanhVatKho> : M ? /* @__PURE__ */<M.San3D key={c.chiSo} p={c.thamSo} f={frame - c.tu} d={c.den - c.tu} fps={fps} bang={bang} chieu={((_d = c.bienTheA) == null ? void 0 : _d.chieu) ?? (c.chiSo % 2 ? -1 : 1)} hatGiong={(_e = c.bienTheA) == null ? void 0 : _e.hatGiong} phienBanVe={((_f = c.bienTheA) == null ? void 0 : _f.phienBan) ?? 1}></M.San3D> : /* @__PURE__ */<CanhCode data={duLieuCode} chiSo={c.chiSo} f={frame - c.tu} bang={bang} vung={mauKeChuyen ? vungHinhMau(mauKeChuyen, W2, H2) : void 0} giay={mauKeChuyen === "giay-cat"} hoatHinh={laKieuHoatHinh(mauKeChuyen) ? mauKeChuyen : void 0}></CanhCode>}{!moiTruong && !(duLieuCode == null ? void 0 : duLieuCode.sanKhau) && !(c.mau === "khinh-khi-cau" && (((_g = c.bienTheA) == null ? void 0 : _g.phienBan) ?? 1) >= 2) && /* @__PURE__ */<Bui f={frame} bang={bang} hatGiong={(_h = c.bienTheA) == null ? void 0 : _h.hatGiong}></Bui>}</ThreeCanvas>;
}
function ChuSanKhau({
  ds,
  bang,
  keHoach
}: any) {
  var _a, _b, _c, _d, _e;
  const khung = useKhungMotion();
  const frame = useCurrentFrame();
  const {
    fps
  }: any = useVideoConfig();
  const c = Video_canhLuc(ds, frame);
  if (((_a = keHoach == null ? void 0 : keHoach.canh[c.chiSo]) == null ? void 0 : _a.nhanCanh) === "an") return null;
  if (c.mau === "ai-code" || c.mau === "ai-cau-truc") return null;
  const M = KHO_MAU[c.mau];
  if (!M.Chu2D) return null;
  const chu = /* @__PURE__ */<M.Chu2D key={c.chiSo} p={c.thamSo} f={frame - c.tu} d={c.den - c.tu} fps={fps} bang={bang} chieu={((_b = c.bienTheA) == null ? void 0 : _b.chieu) ?? (c.chiSo % 2 ? -1 : 1)} hatGiong={(_c = c.bienTheA) == null ? void 0 : _c.hatGiong} phienBanVe={((_d = c.bienTheA) == null ? void 0 : _d.phienBan) ?? 1}></M.Chu2D>;
  if (!khung.ngang || c.mau === "khinh-khi-cau" && (((_e = c.bienTheA) == null ? void 0 : _e.phienBan) ?? 1) >= 2) return chu;
  const tyLe = khung.boCuc.sanKhauCao / BO_CUC.sanKhauCao;
  return /* @__PURE__ */<div style={{
    position: "absolute",
    left: (khung.rong - W * tyLe) / 2,
    top: khung.boCuc.sanKhauTop - BO_CUC.sanKhauTop * tyLe,
    width: W,
    height: H,
    transform: `scale(${tyLe})`,
    transformOrigin: "top left"
  }}>{chu}</div>;
}
function LopPhu({
  ds,
  muot = false
}: any) {
  const {
    rong: W2,
    cao: H2,
    boCuc: BO_CUC2,
    ngang
  }: any = useKhungMotion();
  const frame = useCurrentFrame();
  const den = Math.max(0, ...ds.slice(1).map((c?: any) => interpolate(Math.abs(frame - c.tu), [0, 6], [1, 0], {
    extrapolateRight: "clamp"
  })));
  return /* @__PURE__ */<Fragment> /* @__PURE__ */<AbsoluteFill style={{
      background: "#000",
      opacity: muot ? 0 : den * 0.92
    }}></AbsoluteFill> /* @__PURE__ */<AbsoluteFill style={{
      opacity: 0.09,
      mixBlendMode: "screen"
    }}> /* @__PURE__ */<svg width={W2} height={H2}> /* @__PURE__ */<filter id="hat"> /* @__PURE__ */<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 12}></feTurbulence></filter> /* @__PURE__ */<rect width="100%" height="100%" filter="url(#hat)"></rect></svg></AbsoluteFill></Fragment>;
}
function TiengThu({
  de,
  ds
}: any) {
  const lich = lichTieng(ds);
  return /* @__PURE__ */<Fragment> /* @__PURE__ */<Audio src={staticFile(`de/${de}/giong.wav`)}></Audio> /* @__PURE__ */<Audio src={staticFile(`de/${de}/nhac.wav`)} volume={0.32}></Audio>{lich.gio.map((t?: any) => /* @__PURE__ */<Sequence key={`w${t}`} from={Math.round(t * FPS)} durationInFrames={FPS}> /* @__PURE__ */<Audio src={staticFile("whoosh.wav")} volume={0.35}></Audio></Sequence>)}{lich.boom.map((t?: any) => /* @__PURE__ */<Sequence key={`b${t}`} from={Math.round(t * FPS)} durationInFrames={2 * FPS}> /* @__PURE__ */<Audio src={staticFile("boom.wav")} volume={0.85}></Audio></Sequence>)}</Fragment>;
}
function SanKhauToHop({
  ds,
  bang,
  khoVatUrl,
  keHoach
}: any) {
  const {
    rong: W2,
    cao: H2,
    boCuc: BO_CUC2
  }: any = useKhungMotion();
  const khungNoi = {
    rong: W2,
    top: 0,
    cao: H2
  };
  const f = useCurrentFrame();
  const soKhung = (i?: any) => khungNoiCanh(keHoach.khungChuyen, ds[Math.max(0, i - 1)].den - ds[Math.max(0, i - 1)].tu, ds[i].den - ds[i].tu);
  const bienDoi = (v?: any) => [v.x || v.y ? `translate(${v.x}px,${v.y}px)` : "", v.tyLe !== 1 ? `scale(${v.tyLe})` : "", v.quayY ? `perspective(1400px) rotateY(${v.quayY}deg)` : "", v.quayZ ? `rotate(${v.quayZ}deg)` : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */<AbsoluteFill>{ds.map((c?: any, i?: any) => {
      var _a;
      const sau = i + 1 < ds.length ? soKhung(i + 1) : 0;
      if (f < c.tu || f >= c.den + sau) return null;
      const lua = keHoach.canh[i];
      const vao = dangChuyenCanh(lua.chuyenCanh, i === 0 ? 1 : (f - c.tu) / soKhung(i), true, khungNoi);
      const ra = dangChuyenCanh(((_a = keHoach.canh[i + 1]) == null ? void 0 : _a.chuyenCanh) ?? "hoa-tan", sau ? (f - c.den) / sau : 0, false, khungNoi);
      const transform = [bienDoi(vao), bienDoi(ra)].filter(Boolean).join(" ");
      return /* @__PURE__ */<AbsoluteFill key={i} style={{
        opacity: vao.mo * ra.mo,
        transform: transform || void 0,
        transformOrigin: "50% 50%",
        clipPath: vao.matNa,
        filter: vao.nhoe + ra.nhoe ? `blur(${vao.nhoe + ra.nhoe}px)` : void 0
      }}> /* @__PURE__ */<SanKhau ds={ds} bang={bang} khoVatUrl={khoVatUrl} la2D={false} canh={c} khung={f} danCanh={lua}></SanKhau></AbsoluteFill>;
    })}</AbsoluteFill>;
}
function NoiHinhMauRieng({
  ds,
  kieu,
  ve
}: any) {
  const {
      rong,
      cao
    }: any = useKhungMotion(),
    f = useCurrentFrame();
  const soKhung = (i?: any) => khungNoiCanh(12, ds[Math.max(0, i - 1)].den - ds[Math.max(0, i - 1)].tu, ds[i].den - ds[i].tu);
  return /* @__PURE__ */<AbsoluteFill>{ds.map((c?: any, i?: any) => {
      const sau = i + 1 < ds.length ? soKhung(i + 1) : 0;
      if (f < c.tu || f >= c.den + sau) return null;
      const vao = dangChuyenCanh(kieu, i ? (f - c.tu) / soKhung(i) : 1, true, {
        rong,
        top: 0,
        cao
      });
      const ra = dangChuyenCanh(kieu, sau ? (f - c.den) / sau : 0, false, {
        rong,
        top: 0,
        cao
      });
      return /* @__PURE__ */<AbsoluteFill key={i} data-noi-mau-rieng={kieu} style={{
        opacity: vao.mo * ra.mo,
        transform: `translate(${vao.x + ra.x}px,${vao.y + ra.y}px)`,
        clipPath: vao.matNa
      }}>{ve(c, Math.min(f, c.den - 1))}</AbsoluteFill>;
    })}</AbsoluteFill>;
}
function NoiDungMotion({
  de,
  phanCanh,
  moc,
  coTieng = true,
  duLieuCode,
  khoVatUrl,
  thuVienUrl,
  xemTruocThuVien,
  danCanhThu
}: any) {
  var _a, _b, _c;
  const {
    rong: W2,
    boCuc: BO_CUC2,
    ngang
  }: any = useKhungMotion();
  const xong = usePhong();
  const {
    pc
  }: any = useMemo(() => docPhanCanh(phanCanh, moc.cau.map((c?: any) => c.loi)), [phanCanh, moc]);
  const anTieuDeMotion = (phanCanh == null ? void 0 : phanCanh.anTieuDeMotion) === true;
  const ds = useMemo(() => dongThoiGian(pc, moc), [pc, moc]);
  const bang = bangCho(pc.mauNhan);
  const chu = useMemo(() => {
    const v = phanCanh == null ? void 0 : phanCanh.chuMotion;
    return v === void 0 ? void 0 : docMauChu(v);
  }, [phanCanh]);
  const frame = useCurrentFrame();
  const banRieng = phanCanh == null ? void 0 : phanCanh.mauRiengMotion;
  const rieng = useMemo(() => banRieng === void 0 ? void 0 : docMauRiengDaChot(banRieng), [banRieng]);
  const dauMau = docDauMauVideo(phanCanh == null ? void 0 : phanCanh.mauVideo);
  const kieuMau = dauMau ? timMauMotion(dauMau.id).kieu : void 0;
  const mauKeChuyen = kieuMau && laMauKeChuyen(kieuMau) ? kieuMau : void 0;
  const sanCodeMoi = (duLieuCode == null ? void 0 : duLieuCode.phienBanTrinhBay) === 2 && Video_canhLuc(ds, frame).mau === "ai-code" ? duLieuCode.sanKhau : void 0;
  const la2D = ((_b = (_a = pc.boMauA) == null ? void 0 : _a.phongCach) == null ? void 0 : _b.ma) === "net-2d";
  const keHoach = useMemo(() => danCanhThu === void 0 ? void 0 : docDanCanhThu(danCanhThu, ds.length), [danCanhThu, ds]);
  const veCanh = (canh?: any, khung?: any) => {
    var _a2, _b2;
    const hinh = /* @__PURE__ */<SanKhau ds={ds} bang={bang} duLieuCode={duLieuCode} la2D={la2D} khoVatUrl={khoVatUrl} mauKeChuyen={mauKeChuyen} moc={moc} canh={canh} khung={khung}></SanKhau>;
    if (laKieuBienTap(mauKeChuyen)) return /* @__PURE__ */<CanhBienTap kieu={mauKeChuyen} moc={moc} ds={ds} nen={((_a2 = duLieuCode == null ? void 0 : duLieuCode.sanKhau) == null ? void 0 : _a2.nen) ?? "#f7efe4"} khung={khung} ve={(c?: any, f?: any) => /* @__PURE__ */<SanKhau ds={ds} bang={bang} duLieuCode={duLieuCode} la2D={la2D} khoVatUrl={khoVatUrl} mauKeChuyen={mauKeChuyen} moc={moc} canh={c} khung={f}></SanKhau>}></CanhBienTap>;
    return mauKeChuyen ? /* @__PURE__ */<KhungKeChuyen kieu={mauKeChuyen} moc={moc} nen={((_b2 = duLieuCode == null ? void 0 : duLieuCode.sanKhau) == null ? void 0 : _b2.nen) ?? "#f5f0e8"} khung={khung}>{hinh}</KhungKeChuyen> : hinh;
  };
  if (keHoach && (la2D || ds.some((c?: any) => !c.vatKho && c.mau !== "chu-lon"))) throw new Error("D\xE0n c\u1EA3nh ch\u1EC9 h\u1ED7 tr\u1EE3 v\u1EADt kho 3D ho\u1EB7c tr\xEDch l\u1EDDi khi thi\u1EBFu v\u1EADt.");
  const mauMaNgoai = timMauMaNgoai(dauMau == null ? void 0 : dauMau.id);
  if (mauMaNgoai) return /* @__PURE__ */<AbsoluteFill>{xong && /* @__PURE__ */<MaMauNgoai raw={phanCanh} pc={pc} moc={moc} id={mauMaNgoai.id}></MaMauNgoai>} {coTieng && /* @__PURE__ */<TiengThu de={de} ds={ds}></TiengThu>}</AbsoluteFill>;
  if ((dauMau == null ? void 0 : dauMau.id) === MAU_THU_VIEN_HOAT_HINH) return /* @__PURE__ */<AbsoluteFill>{xong && /* @__PURE__ */<ThuVienHoatHinh raw={phanCanh} pc={pc} moc={moc} url={thuVienUrl ?? ""} khoVatUrl={khoVatUrl ?? ""} xemTruoc={xemTruocThuVien}></ThuVienHoatHinh>} {coTieng && /* @__PURE__ */<TiengThu de={de} ds={ds}></TiengThu>}</AbsoluteFill>;
  const youtube = timMauYoutube(dauMau == null ? void 0 : dauMau.id);
  if (youtube) {
    if (!duLieuCode) throw new Error("Thi\u1EBFu h\xECnh t\u1EF1 thi\u1EBFt k\u1EBF cho m\u1EABu \u0111\xE3 ch\u1ECDn.");
    return /* @__PURE__ */<AbsoluteFill>{xong && /* @__PURE__ */<MauYoutube data={duLieuCode} pc={pc} moc={moc} mau={youtube}></MauYoutube>} {coTieng && /* @__PURE__ */<TiengThu de={de} ds={ds}></TiengThu>}</AbsoluteFill>;
  }
  const phongCachMoi = timPhongCachDacBiet(dauMau == null ? void 0 : dauMau.id);
  if (phongCachMoi) {
    if (!duLieuCode) throw new Error("Thi\u1EBFu h\xECnh t\u1EF1 thi\u1EBFt k\u1EBF c\u1EE7a phong c\xE1ch \u0111\xE3 ch\u1ECDn.");
    return /* @__PURE__ */<AbsoluteFill>{xong && /* @__PURE__ */<PhongCachDacBiet data={duLieuCode} pc={pc} moc={moc} mau={phongCachMoi} tieuDeDayDu={phanCanh.tieuDe}></PhongCachDacBiet>} {coTieng && /* @__PURE__ */<TiengThu de={de} ds={ds}></TiengThu>}</AbsoluteFill>;
  }
  if ((dauMau == null ? void 0 : dauMau.id) === MAU_XE_GOTHIC) {
    if (phanCanh.xeGothic) return /* @__PURE__ */<AbsoluteFill>{xong && /* @__PURE__ */<XeGothic raw={phanCanh} moc={moc}></XeGothic>}</AbsoluteFill>;
    if (!duLieuCode) throw new Error("Thi\u1EBFu h\xECnh t\u1EF1 thi\u1EBFt k\u1EBF cho phong c\xE1ch b\u1EA3n v\u1EBD3D.");
    return /* @__PURE__ */<AbsoluteFill>{xong && /* @__PURE__ */<BanVeKyThuat3D data={duLieuCode} pc={pc} moc={moc}></BanVeKyThuat3D>}</AbsoluteFill>;
  }
  if ((dauMau == null ? void 0 : dauMau.id) === MAU_BIEN_TAP_DAC_BIET) return /* @__PURE__ */<AbsoluteFill>{xong && /* @__PURE__ */<BienTapDacBiet raw={phanCanh} pc={pc} moc={moc}></BienTapDacBiet>}</AbsoluteFill>;
  if ((dauMau == null ? void 0 : dauMau.id) === MAU_NET_TAY || (dauMau == null ? void 0 : dauMau.id) === MAU_NGUOI_QUE) {
    if (!duLieuCode) throw new Error("Thi\u1EBFu h\xECnh AI thi\u1EBFt k\u1EBF cho m\u1EABu minh h\u1ECDa \u0111\xE3 ch\u1ECDn.");
    return /* @__PURE__ */<AbsoluteFill>{xong && /* @__PURE__ */<MinhHoaNetTay data={duLieuCode} pc={pc} moc={moc} nguoiQue={dauMau.id === MAU_NGUOI_QUE}></MinhHoaNetTay>} {coTieng && /* @__PURE__ */<TiengThu de={de} ds={ds}></TiengThu>}</AbsoluteFill>;
  }
  if ((dauMau == null ? void 0 : dauMau.id) === MAU_NGUOI_QUE_DIEN_ANH) {
    if (!duLieuCode) throw new Error("Thi\u1EBFu h\xECnh AI thi\u1EBFt k\u1EBF cho m\u1EABu ng\u01B0\u1EDDi que \u0111i\u1EC7n \u1EA3nh.");
    return /* @__PURE__ */<AbsoluteFill>{xong && /* @__PURE__ */<NguoiQueDienAnh data={duLieuCode} pc={pc} moc={moc}></NguoiQueDienAnh>} {coTieng && /* @__PURE__ */<TiengThu de={de} ds={ds}></TiengThu>}</AbsoluteFill>;
  }
  if ((dauMau == null ? void 0 : dauMau.id) === MAU_CAT_GIAY) {
    if (!duLieuCode) throw new Error("Thi\u1EBFu h\xECnh AI thi\u1EBFt k\u1EBF cho m\u1EABu c\u1EAFt gi\u1EA5y.");
    return /* @__PURE__ */<AbsoluteFill>{xong && /* @__PURE__ */<CatGiayMinhHoa data={duLieuCode} pc={pc} moc={moc}></CatGiayMinhHoa>} {coTieng && /* @__PURE__ */<TiengThu de={de} ds={ds}></TiengThu>}</AbsoluteFill>;
  }
  return /* @__PURE__ */<AbsoluteFill style={{
    background: NEN
  }}>{xong && /* @__PURE__ */<Fragment>{rieng && rieng.thietKe.chuyenCanh !== "theo-mau" ? /* @__PURE__ */<NoiHinhMauRieng ds={ds} kieu={rieng.thietKe.chuyenCanh} ve={veCanh}></NoiHinhMauRieng> : laKieuBienTap(mauKeChuyen) ? veCanh(Video_canhLuc(ds, frame), frame) : keHoach ? /* @__PURE__ */<SanKhauToHop ds={ds} bang={bang} khoVatUrl={khoVatUrl} keHoach={keHoach}></SanKhauToHop> : mauKeChuyen ? /* @__PURE__ */<KhungKeChuyen kieu={mauKeChuyen} moc={moc} nen={((_c = duLieuCode == null ? void 0 : duLieuCode.sanKhau) == null ? void 0 : _c.nen) ?? "#f5f0e8"}>{mauKeChuyen === "cuon-tranh" && duLieuCode ? /* @__PURE__ */<CuonTranh ds={ds} ve={(canh?: any, khung?: any) => /* @__PURE__ */<SanKhau ds={ds} bang={bang} duLieuCode={duLieuCode} la2D={false} canh={canh} khung={khung} mauKeChuyen="cuon-tranh"></SanKhau>}></CuonTranh> : /* @__PURE__ */<SanKhau ds={ds} bang={bang} duLieuCode={duLieuCode} la2D={la2D} khoVatUrl={khoVatUrl} mauKeChuyen={mauKeChuyen} moc={moc}></SanKhau>}</KhungKeChuyen> : /* @__PURE__ */<SanKhau ds={ds} bang={bang} duLieuCode={duLieuCode} la2D={la2D} khoVatUrl={khoVatUrl}></SanKhau>} /* @__PURE__ */<LopPhu ds={ds} muot={!!keHoach || !!mauKeChuyen || !!rieng && rieng.thietKe.chuyenCanh !== "theo-mau"}></LopPhu> /* @__PURE__ */<KhungMauVideo dau={phanCanh == null ? void 0 : phanCanh.mauVideo} ds={ds} mau={bang.nhan}></KhungMauVideo>{!anTieuDeMotion && (chu ? /* @__PURE__ */<ChuSangTao pc={pc} moc={moc} mau={chu} myThuat={sanCodeMoi == null ? void 0 : sanCodeMoi.myThuat} canLeTheoCo={!!docDauMauVideo(phanCanh == null ? void 0 : phanCanh.mauVideo)}></ChuSangTao> : /* @__PURE__ */<TieuDe pc={pc} bang={bang} kieu={keHoach == null ? void 0 : keHoach.canh[0].kieuTieuDe} nenCode={sanCodeMoi ? mauNenCode(sanCodeMoi, 0.15) : void 0} myThuat={sanCodeMoi == null ? void 0 : sanCodeMoi.myThuat}></TieuDe>)}{!la2D && /* @__PURE__ */<ChuSanKhau ds={ds} bang={bang} keHoach={keHoach}></ChuSanKhau>}{!chu && /* @__PURE__ */<PhuDe pc={pc} moc={moc} bang={bang} kieu={keHoach == null ? void 0 : keHoach.canh[0].kieuPhuDe} nenCode={sanCodeMoi ? mauNenCode(sanCodeMoi, 0.88) : void 0}></PhuDe>}</Fragment>}{coTieng && /* @__PURE__ */<TiengThu de={de} ds={ds}></TiengThu>}</AbsoluteFill>;
}
export function MotionVideo(props?: any) {
  return /* @__PURE__ */<KhungHinhMotion> /* @__PURE__ */<NoiDungMotion></NoiDungMotion></KhungHinhMotion>;
}
