/**
 * Kiểm tra Google đã chấp nhận `redirect_uri` của production chưa.
 *
 * Google không công bố danh sách URI đã đăng ký, nhưng nó báo lỗi khác nhau
 * cho từng trường hợp:
 *
 *   - URI chưa đăng ký  → `redirect_uri_mismatch`
 *   - URI sai định dạng → `invalid_request`
 *   - URI hợp lệ        → không có mã lỗi, trang đăng nhập Google hiện ra
 *
 * Script dò liên tục cho tới khi URI được chấp nhận (hoặc hết thời gian chờ).
 *
 * Dùng:  node tools/check-google-oauth.js
 *        node tools/check-google-oauth.js --minutes 30
 *        node tools/check-google-oauth.js --client-id <client-id>
 *
 * Client ID đọc từ biến môi trường `GOOGLE_CLIENT_ID` nếu có, nếu không thì
 * dùng giá trị mặc định (client production).
 */

const crypto = require("crypto");
const DEFAULT_CLIENT_ID =
  "927619596270-012vh2hj7e5vtacil16uu74lrgivb979.apps.googleusercontent.com";

const args = process.argv.slice(2);
const clientIdArg = args.indexOf("--client-id");
const CLIENT_ID =
  (clientIdArg > -1 ? args[clientIdArg + 1] : null) ??
  process.env.GOOGLE_CLIENT_ID ??
  DEFAULT_CLIENT_ID;

/** Các URI cần kiểm tra — URI production là URI quan trọng nhất. */
const URIS = [
  "https://vanhiendev.ap.vn/api/auth/callback/google",
  "http://localhost:3000/api/auth/callback/google",
];

const minutesArg = args.indexOf("--minutes");
const MINUTES = minutesArg > -1 ? Number(args[minutesArg + 1]) : 15;
const INTERVAL_MS = 30_000;

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

/**
 * Hỏi Google xem một `redirect_uri` có được chấp nhận không.
 *
 * @returns {Promise<"ok" | "mismatch" | "invalid">}
 */
async function probe(uri) {
  // PKCE S256 bắt buộc phải có challenge dài đúng 43 ký tự base64url,
  // nếu không Google trả về `invalid_request` chứ không phải `redirect_uri_mismatch`.
  const codeChallenge = crypto
    .createHash("sha256")
    .update("probe-please")
    .digest("base64url");

  const url =
    "https://accounts.google.com/o/oauth2/v2/auth" +
    `?response_type=code&client_id=${encodeURIComponent(CLIENT_ID)}` +
    `&state=probe&scope=email+profile+openid` +
    `&redirect_uri=${encodeURIComponent(uri)}` +
    `&prompt=select_account&code_challenge_method=S256` +
    `&code_challenge=${encodeURIComponent(codeChallenge)}`;

  const response = await fetch(url, {
    redirect: "follow",
    headers: { "User-Agent": UA },
  });
  const body = await response.text();

  if (body.includes("redirect_uri_mismatch")) return "mismatch";
  if (body.includes("invalid_request")) return "invalid";
  return "ok";
}

/** Trạng thái của một URI theo tiếng Việt. */
function describe(result) {
  if (result === "ok") return "ĐÃ ĐƯỢC CHẤP NHẬN";
  if (result === "mismatch") return "chưa được đăng ký (redirect_uri_mismatch)";
  return "sai định dạng (invalid_request)";
}

async function main() {
  const deadline = Date.now() + MINUTES * 60_000;
  let allOk = false;

  console.log(`Client ID: ${CLIENT_ID}`);
  console.log(`Do ${URIS.length} URI, moi ${INTERVAL_MS / 1000}s, toi da ${MINUTES} phut.\n`);

  while (Date.now() < deadline) {
    const results = [];
    for (const uri of URIS) {
      const result = await probe(uri);
      results.push({ uri, result });
    }

    for (const { uri, result } of results) {
      const mark = result === "ok" ? "[OK]" : "[X]";
      console.log(`${mark} ${uri}\n    ${describe(result)}`);
    }
    console.log("");

    // Chỉ URI production là điều kiện bắt buộc — URI localhost là tuỳ chọn
    // (dùng cho việc phát triển local).
    const productionOk = results.find((r) =>
      r.uri.startsWith("https://vanhiendev.ap.vn"),
    )?.result === "ok";

    if (productionOk) {
      console.log("[OK] URI production da duoc Google chap nhan.");
      console.log("    Dang nhap Google se chay duoc.");
      process.exit(0);
    }

    await new Promise((r) => setTimeout(r, INTERVAL_MS));
  }

  console.log("[X] Het thoi gian cho — Google van chua chap nhan URI production.");
  console.log("  -> Kiem tra lai trong Google Cloud Console > OAuth client > Authorized redirect URIs.");
  process.exit(1);
}

main().catch((error) => {
  console.error("LOI:", error.message);
  process.exit(1);
});
