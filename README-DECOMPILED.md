# TungDV Motion 1.5.7 — Khôi phục toàn bộ mã nguồn gốc

> **Ngắn gọn:** App **KHÔNG phải NestJS**. Đây là **Electron 33 + React 18 + Vite + Remotion 4.0.531 + Three.js 0.180**.
> Mã nguồn Remotion (122 file) đã được **khôi phục 100%** dạng TypeScript/TSX có JSX thật, typecheck sạch.

---

## 1. Trạng thái khôi phục

| Phần | Trạng thái | Vị trí |
|---|---|---|
| **Remotion engine** (122 file `.ts`/`.tsx`) | ✅ **100% khôi phục**, tên biến/hàm gốc, JSX thật, typecheck 0 lỗi | `project/src/motion/`, `project/src/shared/` |
| **3 file JSON catalog** | ✅ Tách ra file `.json` thật | `project/src/shared/motion/*.catalog.json` |
| **Main process** (Electron + IPC + SQLite + AI + TTS) | ⚠️ Đã beautify, tên hàm export giữ nguyên, **biến nội bộ vẫn minify** (không có sourcemap) | `project/src/main/index.ts` |
| **Preload** (IPC bridge `window.api`) | ⚠️ Như trên | `project/src/preload/index.ts` |
| **Renderer** (React UI, 301 component) | ⚠️ Như trên | `project/src/renderer/assets/index.tsx` |

> **Vì sao main/renderer không 100%?**
> App được build bằng **electron-vite** (esbuild/rollup) với `minify: true` và **không phát hành sourcemap**.
> Tên hàm/biến được export vẫn giữ nguyên (Vite giữ tên export), nhưng **biến cục bộ bị rút gọn còn 1–2 ký tự**
> (`const n=1, e=2;` thay vì `const soCau=1, index=2;`). Không thể khôi phục phần này vì thông tin đã bị xoá khỏi file.
> Riêng **Remotion bundle** thì **KHÔNG bị minify** (webpack `ModuleConcatenationPlugin` giữ nguyên tên + comment)
> → nên phần này khôi phục được gần như tuyệt đối.

---

## 2. Cấu trúc `project/` (workspace TypeScript đã khôi phục)

```
project/
├─ package.json          # deps gốc: remotion 4.0.531, three 0.180, @react-three/fiber 8.18, better-sqlite3…
├─ tsconfig.json         # strict:false (bundle gốc không có type), jsx: react-jsx
├─ node_modules/         # đã cài sẵn
└─ src/
   ├─ motion/            # 🎬 engine Remotion (khung hình 2D/3D)
   │  ├─ Root.tsx        # đăng ký Composition
   │  ├─ khung/          # 45 file: khung hình, mẫu, camera, chữ, code…
   │  ├─ mau/            # 24 file: kho mẫu 3D (bậc thang, biểu đồ, vòng lặp…)
   │  └─ nguyen-lieu/    # 16 file: nguyên liệu dựng hình (bối cảnh, vật, nhóm vật)
   ├─ shared/            # 📦 dữ liệu & thuật toán dùng chung
   │  ├─ motion/         # 48 file: mẫu, khoá, bố cục, phân cảnh, nguyên liệu…
   │  └─ types.ts
   ├─ main/index.ts      # main process (beautified)
   ├─ preload/index.ts   # preload bridge
   └─ renderer/assets/index.tsx  # React UI
```

**Tổng: 122 file TypeScript, ~82.000 dòng.**

---

## 3. Cách mở, sửa, build

### 3.1. Mở trong IDE
```
File > Open Folder > "c:\Users\admin\Desktop\hien monitor\project"
```

### 3.2. Kiểm tra type (đã sạch 100%)
```powershell
cd project
npm run typecheck        # tsc --noEmit  ->  0 errors
```

### 3.3. Sửa code Remotion (quan trọng nhất)
Mọi thay đổi logic dựng video nằm ở `project/src/motion/` và `project/src/shared/`.
Ví dụ muốn đổi màu nền / hiệu ứng chuyển cảnh:

```tsx
// project/src/motion/khung/MauYoutube.tsx
export function MauYoutube({ data, pc, moc, mau }: any) {
  return (
    <AbsoluteFill data-mau-youtube={mau.id} style={{ background: mau.nen }}>
      ...
    </AbsoluteFill>
  );
}
```

### 3.4. Build lại bundle Remotion (đưa code mới vào app)
```powershell
cd project
npm install
npx vite build --outDir ..\app\resources\motion\bundle
```
> `app/resources/motion/bundle/index.html` trỏ tới `bundle.js` — build xong chỉ cần copy
> `bundle.js` (và các chunk `*.bundle.js`) vào `app/resources/motion/bundle/`.

### 3.5. Đóng gói lại app.asar + vá fuse (đã có sẵn script)
```powershell
cd "c:\Users\admin\Desktop\hien monitor"
node tools\build.js          # pack asar + patch fuse
node tools\build.js --run    # ...và chạy thử
```
Script `tools/build.js` tự động:
1. prettier-format 4 file từ `src-asar/` → `recovered/`
2. repack `recovered/` → `app/resources/app.asar` (giữ đúng unpack pattern cho native module)
3. vá fuse `EnableEmbeddedAsarIntegrityValidation` trong `app/TungDV Motion.exe`
   (bản gốc giữ ở `app/TungDV Motion.exe.orig`)

---

## 4. Quy trình khôi phục (đã tự động hoá, chạy lại được)

```powershell
cd "c:\Users\admin\Desktop\hien monitor"
node tools\run-all.js
```

Pipeline gồm 7 bước, mỗi bước là 1 script trong `tools/`:

| # | Script | Việc |
|---|---|---|
| 1 | `extract-remotion-src.js` | Cắt `app/resources/motion/bundle/bundle.js` tại mọi marker `;// ./src/...` → **122 file gốc** (chưa minify) |
| 2 | `step7-undead.js` | Bóc hằng bị terser kill (`const X = (null && VALUE)` → `const X = VALUE`), gỡ footer `__webpack_require__` |
| 3 | `step8-types.js` | Bổ sung type annotation phù hợp (vì bundle gốc build bằng `transpileOnly`) |
| 4 | `step3b.js` | `React.createElement` → **JSX thật**; gỡ namespace `esm.*`/`react.*`; sinh `import`/`export` chéo file |
| 5 | `step5-exports.js` | Thêm `export` cho symbol nào đó được file khác import |
| 6 | `step6-json.js` | Tách 3 file JSON inline (`ma-mau-rve.catalog.json`, `chu-autoedit.json`, `thu-vien-hoat-hinh.catalog.json`) |
| 7 | `step9-fixerrors.js` | Tự động vá lỗi typecheck còn sót (ép `any` đúng chỗ) → **0 lỗi** |

### Các "bí kíp" đã dùng để khôi phục
- **Ranh giới file**: webpack giữ marker `;// ./src/motion/khung/MauYoutube.tsx` → biết chính xác từng file gốc.
- **Tên biến**: `ModuleConcatenationPlugin` gộp 122 file vào 1 scope nhưng **không rename** → giữ nguyên `chuanHoaBoAi`, `mauYoutube`, …
- **JSX**: `React.createElement(Type, props, ...children)` → AST → `JSXElement` (giữ cả `data-*` attributes).
- **Import chéo file**: tính tập identifier tự do của mỗi file (Babel scope) → suy ra file nào export symbol nào.
- **Hằng bị minify**: `const X = (/* unused pure expression or super */ null && VALUE)` → bóc lấy `VALUE`.
- **Vendor mapping**: `@remotion/three` (`ThreeCanvas`), `@react-three/fiber` (`useThree`, `useFrame`), `three/examples/jsm/*` (`GLTFLoader`, `Reflector`, `RoomEnvironment`…), `roughjs` (`rough.generator()`).

---

## 5. Kiến trúc app (tóm tắt)

| Phần | Công nghệ |
|---|---|
| Shell | Electron 33 (NSIS installer → `app-64.7z` → `app.asar`) |
| Renderer | React 18 + Vite (route nội bộ: `home \| projects \| project \| video \| video-history \| voices \| settings`) |
| Main | Node.js CommonJS, đóng gói **electron-vite** (`out/main/index.js`) |
| Video | **Remotion 4.0.531** + **Three.js 0.180** + `@react-three/fiber` 8.18 |
| DB | SQLite qua `better-sqlite3` (`tungdv.db` trong `userData`, WAL) |
| AI | Playwright-core điều khiển Chrome (ChatGPT / DeepSeek / Gemini / AI Studio) + OpenRouter |
| TTS | CapCut API, gTTS, SuperTonic (ONNX 10 giọng × 31 ngôn ngữ), Piper/VITS (`mh`) — `sherpa-onnx-node`, `onnxruntime-node` |
| STT | whisper.cpp (`ggml-*.bin`), pyannote (sherpa-onnx) để tách người nói |
| OCR | `ppu-paddle-ocr` + OpenCV.js |
| Bridge | `contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`; preload expose `window.api` (130+ hàm) |

### 131 IPC channel
| Prefix | Chức năng |
|---|---|
| `motion:*` | render video Motion: `run`, `run-many`, `cancel`, `parts`, `nen-canh`, `xuat-canh`, `mau-rieng`, `thu-vien-canh`, `audio`, `goi-y-mau-video` |
| `video:*` | pipeline video: `run`, `reexport`, `transcribe`, `inspect`, `import-srt`, `apply-srt`, `split-srt`, `write-script`, `read/write-cast`, `toolkit` |
| `autocut:*` | tự động cắt video (tìm khoảng lặng bằng ffmpeg) |
| `models:*` | tải/quản lý model (whisper, piper, supertonic, pyannote) |
| `voices:*` | model TTS: `st-*`, `mh-*`, `test` |
| `projects:*` / `videos:*` / `history:*` | CRUD dữ liệu SQLite |
| `chrome:*` | quản lý instance Chrome cho AI |
| `dl:*` | tải tool ngoài (ffmpeg…) |
| `auth:*` / `paths:*` / `power:*` / `dialog:*` / `shell:*` / `files:*` / `update:*` | tiện ích |

---

## 6. Bản đồ nhanh `src/motion`

| Thư mục | Nội dung |
|---|---|
| `khung/` | `MauYoutube`, `MauNgoai`, `BienTapDacBiet`, `CatGiayMinhHoa`, `NguoiQueDienAnh`, `XeGothic`, `Video`, `ChuVideo`, `CanhCode`, `CanhNetVe`, `CanhNguyenLieu`, `ThuVienHoatHinh`, `chung3d` (camera/lighting), `hinh-phong-cach` (3D text→mesh) … |
| `mau/` | kho mẫu 3D: `bac-thang`, `bieu-do`, `can-bang`, `chong`, `chu-lon`, `con-duong`, `dam-dong`, `ho-sau`, `so-nhay`, `so-sanh`, `vong-lap`, `net-2d`, `an-du-mo-rong` … |
| `nguyen-lieu/` | `BoiCanhNen`, `CanhVatKho`, `NhomVatGhep`, `vat-trinh-bay`, `vat-lieu-tu-dung`, `DanCanhToHop` … |
| `Root.tsx` | đăng ký `<Composition>` cho Remotion |

## 7. Bản đồ nhanh `src/shared/motion`

`danh-muc` (kho mẫu), `khoa` (hằng layout), `bo-cuc-code`, `code-api` (API cho AI viết code cảnh), `mau-*` (định nghĩa 12+ mẫu), `phan-canh` (tính timeline), `chuyen-canh-thu` (transition), `nguyen-lieu-*`, `thu-vien-hoat-hinh` (nhân vật Mesh2Motion), `ma-mau-ngoai` + `ma-mau-rve.catalog.json` (mẫu RVE) …

---

## 8. Ghi chú quan trọng

- Tên biến/hàm nghiệp vụ giữ nguyên tiếng Việt không dấu (`chuanHoaBoAi`, `motionXuatCanh`, `layThuMauMotion`) → dễ tra cứu ngược với app đang chạy.
- `project/src/main` & `project/src/renderer` là **bản beautify của bundle đã minify** — dùng để tra cứu/sửa logic, nhưng nếu muốn build lại từ đây cần viết lại `electron-vite.config` + entry points tương ứng (`src/main/index.ts`, `src/preload/index.ts`, `src/renderer/assets/index.tsx`).
- `app/resources/motion/` chứa `chrome-headless-shell.exe` (202MB) + `remotion.exe` + `ffmpeg.exe` — dùng để render, **không cần sửa**.
- `tools/dump.js <tên-hàm>` in ra source của một hàm cụ thể trong main/preload/renderer.
- `tools/ipc-map.js` liệt kê 131 IPC channel + vị trí dòng.
