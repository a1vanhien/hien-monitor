# Hien-monitor

> Ứng dụng desktop (Electron) biến kịch bản thành video đồ hoạ chuyển động chạy ngay trên máy tính.

---

## 1. Tổng quan

| | |
|---|---|
| **Nền tảng** | Electron 33 + React 18 + Vite |
| **Engine dựng video** | Remotion 4.0.531 |
| **3D** | Three.js 0.180 + @react-three/fiber 8.18 |
| **Dữ liệu cục bộ** | SQLite (`hien-monitor.db`) |
| **Hub đăng nhập / quyền** | `https://vanhiendev.ap.vn` |
| **Scheme deep-link** | `hienmonitor://` |
| **Phiên bản** | 1.5.7 |

Ứng dụng **không** phải NestJS. Bản gốc được build bằng `electron-vite` (esbuild/rollup) với `minify: true` và **không phát hành sourcemap**, nên:

- **Main process / preload / renderer** đã được beautify nhưng biến nội bộ vẫn bị rút gọn (không thể khôi phục — thông tin đã bị xoá khỏi file).
- **Remotion engine** (122 file `.ts`/`.tsx`) **không bị minify** nên khôi phục được gần như tuyệt đối, typecheck sạch.

Chi tiết đầy đủ về quá trình khôi phục: [`README-DECOMPILED.md`](./README-DECOMPILED.md).

---

## 2. Cấu trúc thư mục

```
hien monitor/
├─ project/            # workspace TypeScript đã khôi phục (mã nguồn gốc)
│  └─ src/
│     ├─ motion/       # 🎬 engine Remotion (khung hình 2D/3D, mẫu, nguyên liệu)
│     ├─ shared/       # 📦 dữ liệu & thuật toán dùng chung
│     ├─ main/         # main process (Electron + IPC + SQLite + AI + TTS)
│     ├─ preload/      # IPC bridge (window.api)
│     └─ renderer/     # React UI
│
├─ recovered/          # bản beautify của bundle gốc (nguồn để repack asar)
│  ├─ main.index.js
│  ├─ preload.index.js
│  ├─ renderer.index.js
│  └─ motion-src/      # 122 file TypeScript của engine Remotion
│
├─ src-asar/           # app.asar đã giải nén (node_modules + out/)
│
├─ tools/              # script build / rebrand / đóng gói
├─ electron-builder.yml
└─ package.json
```

> `app/`, `dist/`, `asar-staging/`, `extract/`, `*.asar` và `*.exe` **không** được commit — chúng là sản phẩm build.

---

## 3. Quy trình build

```powershell
# 1. Đổi thương hiệu (chạy một lần khi clone repo mới)
node tools/rebrand.js

# 2. Sửa code trong recovered/ hoặc project/

# 3. Đóng gói lại app.asar + vá fuse
node tools/build.js

# 4. Kiểm tra: không còn chuỗi thương hiệu cũ
node tools/verify-asar.js

# 5. Build installer NSIS
node tools/build-installer.js
```

Kết quả: `dist/Hien-monitor-Setup-1.5.7.exe`.

---

## 4. Đăng nhập & quyền sử dụng

Ứng dụng đăng nhập qua website (Google OAuth hoặc email + mật khẩu):

1. App mở `<hub>/api/desktop/auth?state=<uuid>&scheme=hienmonitor` trong trình duyệt.
2. Người dùng đăng nhập — better-auth đặt session cookie.
3. Trình duyệt được chuyển hướng tới `<hub>/api/desktop/callback`, nơi server ký một JWT ngắn hạn và lưu `jti` của nó vào bảng `desktop_token`.
4. Server trả về `302` tới `hienmonitor://auth?token=<jwt>&state=<uuid>` — hệ điều hành đưa URL cho app đang chạy.
5. App lưu JWT (mã hoá bằng `safeStorage` của Electron) và gửi kèm `Authorization: Bearer <jwt>` mỗi lần kiểm tra quyền.

Vì server giữ `jti` của mọi token đã cấp, một token có thể **thu hồi ngay lập tức** — đăng xuất trên website sẽ đá app ra ngay lập tức.

### Biến môi trường

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `HIEN_HUB_URL` | `https://vanhiendev.ap.vn` | Địa chỉ hub (đăng nhập, quyền, cập nhật) |
| `TUNGDV_CHROME` | — | Đường dẫn Chrome (dùng cho OCR) |
| `TUNGDV_GPU` | — | `1` = giữ tăng tốc phân cung |

> `TUNGDV_*` là tên biến cũ còn sót trong bundle gốc — đổi tên sẽ phá vỡ tương thích với bản phát hành trước.

---

## 5. Dữ liệu cục bộ

SQLite: `<userData>/hien-monitor.db`.

Khi lần chạy đầu tiên, app **tự động migrate** từ file cũ `tungdv.db` sang `hien-monitor.db` (copy sang tên mới, giữ nguyên dữ liệu).

---

## 6. Liên kết với website

| | |
|---|---|
| **Repo app** | `github.com/a1vanhien/hien-monitor` |
| **Repo website** | `github.com/a1vanhien/vanhiendev` |
| **Website** | `vanhiendev.ap.vn` |
| **Trang quản trị tài khoản** | `vanhiendev.ap.vn/admin/users` |

Quản trị viên có thể đổi gói (FREE / BASIC / PRO), đặt ngày hết hạn, thu hồi phiên desktop, cấm hoặc xoá tài khoản ngay trên trang quản trị.

---

## 7. Giấy phép

ISC
