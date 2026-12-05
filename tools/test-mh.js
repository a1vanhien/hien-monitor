// Kiem chung logic da sua tren DOM ChatGPT mo phong (khong can Chrome that).
const fs = require("fs");

const main = fs.readFileSync("c:/Users/admin/Desktop/hien monitor/recovered/main.index.js", "utf8");

function layFn(ten) {
  const i = main.indexOf("async function " + ten + "(");
  if (i < 0) throw new Error("khong tim thay " + ten);
  let d = 0;
  const j = main.indexOf("{", i);
  for (let k = j; k < main.length; k++) {
    if (main[k] === "{") d++;
    else if (main[k] === "}") {
      d--;
      if (d === 0) return main.slice(i, k + 1);
    }
  }
  throw new Error("khong dong duoc " + ten);
}

const maSel = main.match(/ma = '([^']+)'/)[1];
const codeMh = layFn("mh");
const bodyMh = codeMh.match(/return n\.evaluate\(\(t\) => \{([\s\S]*?)\n  \}, ma\);/)[1];

const jsonLon = JSON.stringify({ phuongAn: [{ yTuong: "A".repeat(50) }] }, null, 2);
const vanXuoi = "Dưới đây là toàn bộ JSON đã sửa theo ý tưởng đạo diễn đã chốt:";

function chayMh(vari) {
  // Gia lap document trong pham vi ham.
  const pre = vari.pre ? { innerText: vari.pre, textContent: vari.pre } : null;
  const el = {
    innerText: vari.inner,
    textContent: vari.inner,
    querySelectorAll: (sel) => (sel === "pre" && pre ? [pre] : []),
    querySelector: (sel) => (sel === "pre, code" ? pre : null),
  };
  const document = {
    querySelectorAll: (sel) => (sel === maSel ? [el] : []),
    querySelector: (sel) => (sel === "pre, code" ? pre : null),
  };
  const f = new Function("document", "t", bodyMh);
  return f(document, maSel);
}

const cases = [
  {
    ten: "Van xuoi ngan + khoi code lon",
    dom: { inner: vanXuoi + "\n" + jsonLon, pre: jsonLon },
    expect: "code",
  },
  {
    ten: "Chi co khoi code",
    dom: { inner: jsonLon, pre: jsonLon },
    expect: "code",
  },
  {
    ten: "Van xuoi that + khoi code",
    dom: { inner: vanXuoi + "\n" + jsonLon + "\nHết.", pre: jsonLon },
    expect: "full",
  },
  {
    ten: "Khong co khoi code",
    dom: { inner: "Câu trả lời bình thường.", pre: null },
    expect: "text",
  },
];

let pass = 0;
for (const c of cases) {
  const kq = chayMh(c.dom);
  const laCode = c.dom.pre && kq === c.dom.pre.trim();
  const laFull = kq === c.dom.inner.trim();
  const ok = c.expect === "code" ? laCode : c.expect === "full" ? laCode || laFull : laFull;
  console.log((ok ? "PASS" : "FAIL") + " | " + c.ten);
  console.log("   ket qua " + kq.length + " ky tu, bat dau: " + JSON.stringify(kq.slice(0, 50)));
  if (!ok) console.log("   ky vong: " + c.expect);
  if (ok) pass++;
}
console.log("\n" + pass + "/" + cases.length + " qua");
console.log("ma = " + maSel);
