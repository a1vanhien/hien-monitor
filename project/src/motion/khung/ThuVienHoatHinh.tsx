import { THU_VIEN_HOAT_HINH, docKeHoachThuVien, nenCanhThuVien } from "../../shared/motion/thu-vien-hoat-hinh";
import { trackThuVien } from "../../shared/motion/track-thu-vien";
import { NguoiQueNguon } from "./NguoiQueNguon";
import { docDauNguonNhanVat } from "../../shared/motion/nguon-nhan-vat";
import { dongThoiGian } from "../../shared/motion/phan-canh";
import { useKhungMotion } from "./khung-hinh";
import { BoiCanhNen } from "../nguyen-lieu/BoiCanhNen";
import { PhuDe } from "./ChuVideo";
import { bangCho } from "../../shared/motion/khoa";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { AbsoluteFill, cancelRender, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimationMixer, Box3, LoopOnce, LoopRepeat, MeshToonMaterial, Texture, Vector3 } from "three";
import { useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { ThreeCanvas } from "@remotion/three";
function giaiPhong(ds?: any) {
  const hinh: Set<any> = /* @__PURE__ */new Set(),
    mau: Set<any> = /* @__PURE__ */new Set(),
    anh: Set<any> = /* @__PURE__ */new Set();
  for (const nhom of ds) nhom.traverse((o?: any) => {
    const m = o;
    if (!m.isMesh) return;
    hinh.add(m.geometry);
    for (const v of Array.isArray(m.material) ? m.material : [m.material]) mau.add(v);
  });
  for (const m of mau) for (const v of Object.values(m)) if (v instanceof Texture) anh.add(v);
  for (const t of anh) t.dispose();
  for (const m of mau) m.dispose();
  for (const g of hinh) g.dispose();
}
function NhanVat({
  a,
  k,
  url,
  giay,
  doDai,
  ngang,
  anhDanhMuc,
  dienMao
}: any) {
  const [handle]: any = useState(() => delayRender("\u0110ang n\u1EA1p nh\xE2n v\u1EADt v\xE0 chuy\u1EC3n \u0111\u1ED9ng g\u1ED1c")),
    released = useRef(false);
  const [data, setData]: any = useState(null);
  const advance = useThree((s?: any) => s.advance);
  const camera = useThree((s?: any) => s.camera);
  const vai = k.vai.find((v?: any) => v.id === a.vai),
    model = THU_VIEN_HOAT_HINH.nhanVat.find((n?: any) => n.id === vai.nhanVat);
  const key = a.hanhDong.map((h?: any) => h.id).join("|");
  useEffect(() => {
    let song = true,
      cleanup;
    if (!/^http:\/\/127\.0\.0\.1:\d+\/[a-f0-9-]+\/$/.test(url)) {
      cancelRender(new Error("Thi\u1EBFu ngu\u1ED3n nh\xE2n v\u1EADt n\u1ED9i b\u1ED9."));
      return;
    }
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),
      ids = [...new Set(a.hanhDong.map((h?: any) => h.id))];
    const modelPromise = loader.loadAsync(url + model.blob);
    void Promise.all([modelPromise, ...ids.map((id?: any) => {
      const d = THU_VIEN_HOAT_HINH.dongTac.find((d2?: any) => d2.id === id);
      return d.clipTrongModel ? modelPromise : loader.loadAsync(url + d.blob);
    })]).then(([g, ...clips]: any) => {
      if (!song) {
        giaiPhong([... /* @__PURE__ */new Set([g, ...clips])].map((x2?: any) => x2.scene));
        return;
      }
      const nhom = clone(g.scene);
      const tinh = g.animations.find((c?: any) => c.name === "static");
      if (tinh) {
        const datTuThe = new AnimationMixer(nhom);
        datTuThe.clipAction(tinh).play();
        datTuThe.update(0);
      }
      const box = new Box3().setFromObject(nhom),
        h = box.max.y - box.min.y;
      if (!Number.isFinite(h) || h <= 0) throw new Error("Nh\xE2n v\u1EADt kh\xF4ng c\xF3 k\xEDch th\u01B0\u1EDBc h\u1EE3p l\u1EC7.");
      const size = box.getSize(new Vector3()),
        scale = 2.6 / Math.max(size.x, size.y, size.z),
        may = new AnimationMixer(nhom),
        actions = /* @__PURE__ */new Map();
      clips.forEach((r?: any, i?: any) => {
        const meta = THU_VIEN_HOAT_HINH.dongTac.find((d?: any) => d.id === ids[i]),
          goc = r.animations.find((x2?: any) => x2.name === meta.ten) ?? r.animations[0];
        const clip = goc == null ? void 0 : goc.clone();
        if (!(clip == null ? void 0 : clip.tracks.length)) throw new Error("Thi\u1EBFu animation th\u1EADt: " + meta.ten);
        const names: Set<any> = /* @__PURE__ */new Set();
        nhom.traverse((v?: any) => names.add(v.name));
        clip.tracks = trackThuVien(model.id, clip.tracks, names);
        const action = may.clipAction(clip);
        action.setLoop(meta.lap ? LoopRepeat : LoopOnce, meta.lap ? Infinity : 1);
        action.clampWhenFinished = true;
        action.play();
        actions.set(meta.id, action);
      });
      if (dienMao === "nguoi-que" && model.rig !== "human") throw Error("Di\u1EC7n m\u1EA1o ng\u01B0\u1EDDi que c\u1EA7n b\u1ED9 kh\u1EDBp ng\u01B0\u1EDDi Mesh2Motion.");
      nhom.traverse((v?: any) => {
        const m = v;
        if (!m.isMesh) return;
        m.castShadow = true;
        m.receiveShadow = true;
        if (dienMao === "hoat-hinh") {
          const daVatLieu = Array.isArray(m.material);
          const mauMoi = (daVatLieu ? m.material : [m.material]).map((goc?: any) => {
            const g2 = goc;
            return new MeshToonMaterial({
              color: g2.color,
              map: g2.map,
              side: g2.side,
              transparent: g2.transparent,
              opacity: g2.opacity
            });
          });
          m.material = daVatLieu ? mauMoi : mauMoi[0];
        }
      });
      cleanup = () => {
        may.stopAllAction();
        may.uncacheRoot(nhom);
        giaiPhong([nhom, ...new Set([g, ...clips].map((x2?: any) => x2.scene))]);
      };
      setData({
        nhom,
        may,
        actions,
        scale,
        day: -box.min.y * scale
      });
    }).catch((e?: any) => {
      if (song) cancelRender(e);
    });
    return () => {
      song = false;
      cleanup == null ? void 0 : cleanup();
      if (!released.current) {
        released.current = true;
        continueRender(handle);
      }
    };
  }, [model.blob, url, key, handle, dienMao]);
  const q = Math.max(0, Math.min(0.999999, giay / Math.max(1e-3, doDai)));
  if (data) {
    for (const act of data.actions.values()) act.enabled = false;
    const idx = a.hanhDong.findIndex((h?: any) => q >= h.tu && q < h.den),
      i = Math.max(0, idx),
      hd = a.hanhDong[i];
    const sample = (n?: any, weight?: any) => {
      const h = a.hanhDong[n],
        act: any = data.actions.get(h.id),
        meta = THU_VIEN_HOAT_HINH.dongTac.find((d?: any) => d.id === h.id),
        duration = act.getClip().duration;
      const t = Math.max(0, giay - h.tu * doDai);
      act.enabled = true;
      act.paused = true;
      act.setEffectiveWeight(weight);
      act.time = meta.lap ? t % duration : Math.min(duration - 1e-5, t);
    };
    const transition = Math.min(0.16, (hd.den - hd.tu) * doDai * 0.25),
      blend = i && a.hanhDong[i - 1].id !== hd.id ? Math.min(1, Math.max(0, (giay - hd.tu * doDai) / transition)) : 1;
    if (i && blend < 1 && a.hanhDong[i - 1].id !== hd.id) sample(i - 1, 1 - blend);
    sample(i, blend);
    data.may.update(0);
    data.nhom.updateMatrixWorld(true);
    if (anhDanhMuc) {
      data.nhom.traverse((v?: any) => {
        const m: any = v;
        if (m.isSkinnedMesh) m.computeBoundingBox();
      });
      const b = new Box3().setFromObject(data.nhom),
        size = b.getSize(new Vector3()).multiplyScalar(data.scale),
        center = b.getCenter(new Vector3()).multiplyScalar(data.scale);
      center.y += data.day;
      const distance = Math.max(size.y, size.x / 0.8, size.z) * 0.62 / Math.tan(36 * Math.PI / 360);
      camera.position.set(center.x, center.y + 0.12 * size.y, center.z + distance + size.z * 0.5);
      camera.lookAt(center);
      camera.updateMatrixWorld();
    }
  }
  useEffect(() => {
    if (data && !released.current) {
      advance(0);
      released.current = true;
      continueRender(handle);
    }
  }, [data, advance, handle]);
  if (!data) return null;
  const p = q * q * (3 - 2 * q),
    sx = ngang ? 1 : 0.52,
    x = (a.tu[0] + (a.den[0] - a.tu[0]) * p) * sx,
    z = a.tu[1] + (a.den[1] - a.tu[1]) * p;
  return /* @__PURE__ */<group position={[x, data.day, z]} rotation={[0, a.quay * Math.PI / 180, 0]} scale={data.scale} dispose={null}>{dienMao === "nguoi-que" ? /* @__PURE__ */<NguoiQueNguon nhom={data.nhom} cao={2.6 / data.scale}></NguoiQueNguon> : /* @__PURE__ */<primitive object={data.nhom}></primitive>}</group>;
}
function CameraThuVien({
  canh,
  ngang
}: any) {
  const camera = useThree((s?: any) => s.camera);
  const f = useCurrentFrame();
  const {
    durationInFrames
  }: any = useVideoConfig();
  const extent = Math.max(0.3, ...canh.dienVien.flatMap((a?: any) => [Math.abs(a.tu[0]), Math.abs(a.den[0])])) * (ngang ? 1 : 0.52) + 1.45;
  const ganNhat = Math.max(0, ...canh.dienVien.flatMap((a?: any) => [a.tu[1], a.den[1]]));
  const distance = Math.max(8.2, ganNhat + 1.4 + extent / (Math.tan(36 * Math.PI / 360) * (ngang ? 16 / 9 : 9 / 16)));
  camera.position.set(0.15, 2.8, distance - 0.12 * Math.min(1, f / durationInFrames));
  camera.lookAt(0, 1.4, 0);
  camera.updateMatrixWorld();
  return null;
}
export function ThuVienHoatHinh({
  raw,
  pc,
  moc,
  url,
  khoVatUrl,
  xemTruoc
}: any) {
  var _a;
  const dienMao = ((_a = docDauNguonNhanVat(raw.nguonNhanVat)) == null ? void 0 : _a.dienMao) ?? "3d";
  const k = useMemo(() => docKeHoachThuVien(raw.thuVienHoatHinh, moc.cau.length), [raw, moc]);
  const ds = useMemo(() => dongThoiGian(pc, moc), [pc, moc]),
    frame = useCurrentFrame(),
    {
      fps
    }: any = useVideoConfig(),
    {
      rong,
      cao,
      ngang
    }: any = useKhungMotion();
  const c = ds.find((c2?: any) => frame >= c2.tu && frame < c2.den) ?? ds[ds.length - 1],
    scene = k.canh[c.chiSo],
    giay = (frame - c.tu) / fps,
    dai = (c.den - c.tu) / fps;
  const nen = nenCanhThuVien(scene),
    studio = scene.boiCanh === "xuong-phim";
  return /* @__PURE__ */<AbsoluteFill style={{
    background: "#edf3ee"
  }}> /* @__PURE__ */<ThreeCanvas width={rong} height={cao} shadows={true} camera={{
      position: [0, 2.8, 8],
      fov: 36,
      near: 0.1,
      far: 100
    }}> /* @__PURE__ */<CameraThuVien canh={scene} ngang={ngang}></CameraThuVien> /* @__PURE__ */<color attach="background" args={["#edf3ee"]}></color> /* @__PURE__ */<fog attach="fog" args={["#edf3ee", 18, 55]}></fog> /* @__PURE__ */<ambientLight intensity={1.3}></ambientLight> /* @__PURE__ */<hemisphereLight args={["#fff8eb", "#9eaaa1", 1.8]}></hemisphereLight> /* @__PURE__ */<directionalLight position={[-4, 8, 6]} intensity={2.3} castShadow={true} shadow-mapSize={[2048, 2048]} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-bias={-5e-4}></directionalLight> /* @__PURE__ */<directionalLight position={[4, 4, -4]} intensity={1.2} color="#dce9ff"></directionalLight>{studio ? /* @__PURE__ */<Fragment> /* @__PURE__ */<mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow={true} position={[0, -0.01, 0]}> /* @__PURE__ */<planeGeometry args={[200, 200]}></planeGeometry> /* @__PURE__ */<meshStandardMaterial color="#e2ebe5" roughness={1}></meshStandardMaterial></mesh> /* @__PURE__ */<mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow={true} position={[0, 0, 0]}> /* @__PURE__ */<circleGeometry args={[4.6, 80]}></circleGeometry> /* @__PURE__ */<meshStandardMaterial color="#f7f4ed" roughness={0.9}></meshStandardMaterial></mesh></Fragment> : /* @__PURE__ */<BoiCanhNen key={scene.boiCanh} c={nen} url={khoVatUrl} f={frame} fps={fps}></BoiCanhNen>}{xemTruoc !== "boi-canh" && scene.dienVien.map((a?: any) => /* @__PURE__ */<NhanVat key={c.chiSo + "-" + a.vai} a={a} k={k} url={url} giay={giay} doDai={dai} ngang={ngang} anhDanhMuc={xemTruoc === "nhan-vat"} dienMao={dienMao}></NhanVat>)}</ThreeCanvas>{!xemTruoc && /* @__PURE__ */<div style={{
      position: "absolute",
      top: ngang ? "5%" : "7%",
      left: "7%",
      right: "7%",
      fontFamily: "BVP",
      fontWeight: 800,
      fontSize: ngang ? 42 : 44,
      color: "#243b37",
      lineHeight: 1.2,
      whiteSpace: "normal",
      overflowWrap: "anywhere",
      textWrap: "balance"
    }}>{String(raw.tieuDe ?? pc.tieuDe).slice(0, 100)}</div>}{!xemTruoc && /* @__PURE__ */<PhuDe pc={pc} moc={moc} bang={bangCho("xanh")} phongCach={{
      nen: "#ffffff",
      chu: "#19342f",
      nhan: "#147568"
    }}></PhuDe>}</AbsoluteFill>;
}
