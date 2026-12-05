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
 */

const CLIENT_ID = "1041350215326-poc7ojnaj413jv3f2j0f05dv80ogmkns.apps.googleusercontent.com";

/** Các URI cần kiểm tra — URI production là URI quan trọng nhất. */
const URIS = [
  "https://vanhiendev.ap.vn/api/auth/callback/google",
  "http://localhost:3000/api/auth/callback/google",
];

const args = process.argv.slice(2);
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
  const url =
    "https://accounts.google.com/o/oauth2/v2/auth" +
    `?response_type=code&client_id=${encodeURIComponent(CLIENT_ID)}` +
    `&state=probe&scope=email+profile+openid` +
    `&redirect_uri=${encodeURIComponent(uri)}` +
    `&prompt=select_account&code_challenge_method=S256&code_challenge=probe`;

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

    allOk = results.every((r) => r.result === "ok");
    if (allOk) break;

    await new Promise((r) => setTimeout(r, INTERVAL_MS));
  }

  if (allOk) {
    console.log("[OK] Tat ca URI da duoc Google chap nhan. Dang nhap Google se chay duoc.");
    process.exit(0);
  }

  console.log("[X] Het thoi gian cho — Google van chua chap nhan URI production.");
  console.log("  -> Kiem tra lai trong Google Cloud Console > OAuth client > Authorized redirect URIs.");
  process.exit(1);
}

main().catch((error) => {
  console.error("LOI:", error.message);
  process.exit(1);
});
