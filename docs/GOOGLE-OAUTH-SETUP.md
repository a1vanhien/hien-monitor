# Cấu hình Google OAuth cho Hien-monitor

Bản build hiện tại đã sẵn sàng, nhưng Google chưa chấp nhận `redirect_uri` của
production nên vẫn báo lỗi `redirect_uri_mismatch`.

## Nguyên nhân

Client ID `1041350215326-poc7ojnaj413jv3f2j0f05dv80ogmkns.apps.googleusercontent.com`
trong Google Cloud Console hiện chỉ có **một** URI được phép trả về:

```
http://localhost:3000/api/auth/callback/google
```

Còn ứng dụng chạy trên production cần:

```
https://vanhiendev.ap.vn/api/auth/callback/google
```

Google so khớp URI **chính xác từng ký tự** (kể cả `http`/`https`, dấu `/` cuối),
nên URI chưa được khai báo sẽ bị từ chối với mã `400 redirect_uri_mismatch`.

## Cách khắc phục (1 phút)

1. Mở <https://console.cloud.google.com/apis/credentials>
2. Chọn đúng project (project của bạn đang chứa OAuth client trên)
3. Bấm vào **OAuth client ID** của client trên (loại *Web application*)
4. Ở mục **Authorized redirect URIs**, bấm **+ ADD URI** và thêm:

   ```
   https://vanhiendev.ap.vn/api/auth/callback/google
   ```

   (giữ nguyên dòng `http://localhost:3000/api/auth/callback/google` đã có,
   để phát triển local vẫn chạy được)

5. Bấm **SAVE**

Không cần thay đổi Client ID hay Client Secret — cả hai đã được đưa vào `.env`
của server.

## Kiểm tra lại

Sau khi lưu, Google cần khoảng vài phút để áp dụng. Kiểm tra bằng:

```bash
curl -s -D - -o /dev/null \
  "https://vanhiendev.ap.vn/api/desktop/auth?state=teststate123456&scheme=hienmonitor&provider=google"
```

Kết quả mong đợi là `HTTP/1.1 307` kèm header `location:` trỏ tới
`https://accounts.google.com/o/oauth2/v2/auth?...`. Trình duyệt sẽ mở thẳng
trang chọn tài khoản Google.

## Luồng đăng nhập sau khi sửa

```
┌─ Ứng dụng Hien-monitor
│  bấm "Đăng nhập với Google"
│  mở trình duyệt mặc định tới
│  https://vanhiendev.ap.vn/api/desktop/auth?state=<uuid>&scheme=hienmonitor&provider=google
│
├─ Server (vanhiendev.ap.vn)
│  307 → https://accounts.google.com/o/oauth2/v2/auth?...
│  (đồng thời đặt cookie state của better-auth)
│
├─ Google
│  người dùng chọn tài khoản → Google trả code về
│  https://vanhiendev.ap.vn/api/auth/callback/google
│
├─ Server
│  better-auth đổi code lấy profile (email, name, email_verified)
│  → tạo hoặc LIÊN KẾT vào user row
│  → redirect tới /api/desktop/callback?state=<uuid>
│
├─ Server
│  đọc session cookie → mint JWT → lưu jti vào bảng `desktop_token`
│  302 → hienmonitor://auth?token=<jwt>&state=<uuid>
│
└─ Ứng dụng
   nhận token qua deep link, mã hoá bằng safeStorage của Electron
   gọi /api/me/entitlements với Authorization: Bearer <jwt>
```

### Liên kết tài khoản

Nếu email Google trùng với một tài khoản email/mật khẩu đã tồn tại (ví dụ
`admin@vanhiendev.ap.vn`), better-auth **liên kết** tài khoản Google vào user row
đó chứ không tạo user mới — nhờ vậy gói hạn, trạng thái ban và session vẫn thống
nhất. Cấu hình này nằm trong `src/lib/auth.ts` (`account.accountLinking`).

## Nếu vẫn còn lỗi

| Mã lỗi | Nguyên nhân | Cách sửa |
|---|---|---|
| `redirect_uri_mismatch` | URI chưa khai báo, hoặc khai báo lệch 1 ký tự | Kiểm tra lại đúng `https://vanhiendev.ap.vn/api/auth/callback/google` |
| `access_denied` | Người dùng từ chối, hoặc app chưa được publish | Bấm "Advanced → Go to <domain> (unsafe)" ở màn hình Google |
| `403` khi mở trang Google | App OAuth đang ở trạng thái "Testing" | Trong OAuth consent screen, chọn trạng thái **In production** hoặc thêm test users |

Trạng thái "Testing" cũng giới hạn chỉ những email trong danh sách *Test users*
mới đăng nhập được — đây là nguyên nhân phổ biến nhất sau `redirect_uri_mismatch`.
