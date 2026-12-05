"use strict";
const _ = require("worker_threads"),
  i = require("./chunks/three.core-DPVtk_x9.js");
require("path");
require("url");
require("fs");
require("async_hooks");
/**
 * Nhật ký riêng của worker.
 *
 * App có thể bị treo ở bước "kiểm tra chuyển động do AI thiết kế" — lúc đó
 * người dùng chỉ thấy thanh tiến độ đứng yên, không biết đang ở đâu. Nhật
 * ký này ghi lại từng mốc (bắt đầu, xong từng cảnh, kích thước dữ liệu
 * gửi về) để biết chính xác nó đang kẹt ở đâu.
 */
const _ghiNhatKy = (() => {
  const t = require("path").join(require("os").tmpdir(), "hien-worker-code.log");
  try {
    require("fs").writeFileSync(t, `--- worker moi ${new Date().toISOString()} ---\n`);
  } catch {}
  return (m) => {
    try {
      require("fs").appendFileSync(t, `${new Date().toISOString()} ${m}\n`);
    } catch {}
  };
})();
_ghiNhatKy("worker khoi dong");
process.on("exit", (c) => _ghiNhatKy("worker exit " + c));
process.on("uncaughtException", (e) => _ghiNhatKy("UNCAUGHT " + (e && e.stack)));
process.on("unhandledRejection", (e) => _ghiNhatKy("UNHANDLED " + (e && e.stack)));
const q = (n) => {
    if (!n || typeof n != "object" || Array.isArray(n)) throw new Error("Cấu trúc cần đối tượng JSON.");
    return n;
  },
  A = (n, r) => {
    for (const h of Object.keys(n))
      if (!r.includes(h)) throw new Error(`Thuộc tính cấu trúc chưa hỗ trợ: ${h}.`);
  },
  m = (n, r, h) => {
    if (typeof n != "number" || !Number.isFinite(n) || n < r || n > h)
      throw new Error(`Cấu trúc cần số hữu hạn trong ${r}..${h}.`);
    return n;
  },
  M = (n, r = -20, h = 20) => {
    if (!Array.isArray(n) || n.length !== 3) throw new Error("Cấu trúc cần bộ ba số.");
    return n.map((D) => m(D, r, h));
  },
  K = () => ({viTri: [0, 0, 0], goc: [0, 0, 0], tiLe: [1, 1, 1], mo: 1}),
  P = (n) => {
    if (n.some((r) => r !== n[0])) throw new Error("Tỉ lệ nhóm/lặp phải đều cả ba trục.");
  },
  $ = (n, r) => ({
    p: new i.Vector3(...r.viTri).multiply(n.s).applyQuaternion(n.q).add(n.p),
    q: n.q.clone().multiply(new i.Quaternion().setFromEuler(new i.Euler(...r.goc))),
    s: new i.Vector3(...r.tiLe).multiply(n.s),
    o: n.o * r.mo,
  });
function j(n) {
  const r = q(n);
  if ((A(r, ["phienBan", "goc", "mayQuay"]), r.phienBan !== i.CAU_TRUC_API))
    throw new Error("Sai phiên bản bản thiết kế cấu trúc.");
  const h = new Set();
  let D = 0,
    U = 0;
  const I = (f, v, l, N) => {
      if (!Array.isArray(f) || !f.length || f.length > i.CAU_TRUC_GIOI_HAN.nut)
        throw new Error("Nhóm cần danh sách con không rỗng và trong giới hạn.");
      return f.map((u) => {
        const e = q(u);
        if (++D > i.CAU_TRUC_GIOI_HAN.nut || v > i.CAU_TRUC_GIOI_HAN.doSau || (U += l) > 2e3)
          throw new Error("Cây cấu trúc quá nhiều nút, tầng hoặc bản sao.");
        if (typeof e.id != "string" || !e.id || e.id.length > 60 || h.has(e.id))
          throw new Error("Nút cấu trúc cần id duy nhất, tối đa 60 ký tự.");
        if ((h.add(e.id), !["vat", "nhom", "lap"].includes(String(e.loai))))
          throw new Error("loai chỉ nhận vat/nhom/lap.");
        const k = e.loai,
          E = k === "vat",
          T = k === "lap";
        A(e, [
          "loai",
          "id",
          "viTri",
          "goc",
          "tiLe",
          "mo",
          "chuyenDong",
          ...(E ? ["hinh", "thamSo", "diem", "vatLieu"] : ["con"]),
          ...(T ? ["soLuong", "boTri", "treMoi"] : []),
        ]);
        let d = {
          viTri: M(e.viTri ?? [0, 0, 0]),
          goc: M(e.goc ?? [0, 0, 0], -1e5, 1e5),
          tiLe: M(e.tiLe ?? [1, 1, 1], 0, 20),
          mo: m(e.mo ?? 1, 0, 1),
        };
        E || P(d.tiLe);
        let L;
        const V = E && e.hinh === "segment";
        if (E) {
          const a = [],
            t = i.docKhungCode({vat: [{...e, id: "vat"}]}, a, new Map());
          ((L = a[0]), (d = {viTri: t.vat[0].p, goc: t.vat[0].r, tiLe: t.vat[0].s, mo: t.vat[0].o}));
        }
        if (e.chuyenDong !== void 0 && (!Array.isArray(e.chuyenDong) || e.chuyenDong.length > 4))
          throw new Error("Mỗi nút tối đa bốn chuyển động.");
        const O = new Set(),
          S = (e.chuyenDong ?? []).map((a) => {
            const t = q(a);
            A(t, ["thuocTinh", "tu", "den", "giaTriTu", "giaTriDen", "ham", "lapLai", "quaLai"]);
            const o = t.thuocTinh;
            if (!["viTri", "goc", "tiLe", "mo"].includes(o) || O.has(o))
              throw new Error("Chuyển động sai hoặc trùng thuộc tính.");
            if (V && o !== "mo")
              throw new Error("Chuyển động segment đặt trên nhóm cha, chỉ mo đặt trực tiếp.");
            O.add(o);
            const g = (F) =>
                o === "mo"
                  ? [m(F, 0, 1)]
                  : M(F, o === "tiLe" ? 0 : o === "goc" ? -1e5 : -20, o === "goc" ? 1e5 : 20),
              c = m(t.tu, 0, 1),
              p = m(t.den, 0, 1),
              Q = m(t.lapLai ?? 1, 1, 20);
            if (
              c >= p ||
              !Number.isInteger(Q) ||
              !["deu", "mem"].includes(String(t.ham ?? "deu")) ||
              (t.quaLai !== void 0 && typeof t.quaLai != "boolean")
            )
              throw new Error("Chuyển động sai mốc thời gian, phép lặp hoặc hàm nội suy.");
            const G = g(t.giaTriTu),
              R = g(t.giaTriDen);
            return (
              !E && o === "tiLe" && (P(G), P(R)),
              {thuocTinh: o, tu: c, den: p, a: G, b: R, mem: t.ham === "mem", lap: Q, quaLai: t.quaLai === !0}
            );
          }),
          H = (a) => {
            const t = {...d};
            for (const o of S) {
              const g = Math.max(0, Math.min(1, (a - o.tu) / (o.den - o.tu)));
              let c = g === 1 ? 1 : (g * o.lap) % 1;
              (o.quaLai && (c = c <= 0.5 ? c * 2 : (1 - c) * 2), o.mem && (c = c * c * (3 - 2 * c)));
              const p = o.a.map((Q, G) => Q + (o.b[G] - Q) * c);
              o.thuocTinh === "mo" ? (t.mo = p[0]) : (t[o.thuocTinh] = p);
            }
            return t;
          };
        let y = 1,
          s = 0,
          b = () => K();
        if (T) {
          if (
            ((y = m(e.soLuong, 1, i.CAU_TRUC_GIOI_HAN.lap)),
            (s = m(e.treMoi ?? 0, 0, 0.95)),
            !Number.isInteger(y) || N + (y - 1) * s >= 1)
          )
            throw new Error("Số bản sao hoặc tổng độ trễ lặp không hợp lệ.");
          const a = q(e.boTri);
          if (a.kieu === "hang") {
            A(a, ["kieu", "buoc", "gocBuoc"]);
            const t = M(a.buoc),
              o = M(a.gocBuoc ?? [0, 0, 0], -100, 100);
            b = (g) => ({...K(), viTri: t.map((c) => c * g), goc: o.map((c) => c * g)});
          } else if (a.kieu === "vong") {
            A(a, ["kieu", "banKinh", "batDau", "gocBuoc", "caoBuoc", "huongTam"]);
            const t = m(a.banKinh, 0, 12),
              o = m(a.batDau ?? 0, -100, 100),
              g = m(a.gocBuoc, -100, 100),
              c = m(a.caoBuoc ?? 0, -12, 12);
            if (a.huongTam !== void 0 && typeof a.huongTam != "boolean")
              throw new Error("huongTam cần đúng/sai.");
            b = (p) => ({
              ...K(),
              viTri: [t * Math.cos(o + p * g), c * p, t * Math.sin(o + p * g)],
              goc: [0, a.huongTam ? -(o + p * g) : 0, 0],
            });
          } else throw new Error("Bố trí lặp chỉ hỗ trợ hang/vong.");
        }
        const w = E ? [] : I(e.con, v + 1, l * y, N + (y - 1) * s);
        return {loai: k, tinh: H, hinh: L, con: w, soLuong: y, treMoi: s, boTri: b};
      });
    },
    C = I(r.goc, 1, 1, 0),
    B = (f) => f.reduce((v, l) => v + (l.loai === "vat" ? 1 : l.soLuong * B(l.con)), 0);
  if (B(C) > i.CODE_GIOI_HAN.vat) throw new Error("Sau mở lặp, cảnh vượt quá 180 vật.");
  return (
    r.mayQuay !== void 0 && A(q(r.mayQuay), ["viTri", "nhin"]),
    i.docKhungCode({vat: [], mayQuay: r.mayQuay}, [], new Map()),
    {nut: C, mayQuay: r.mayQuay}
  );
}
async function x(n, r, h) {
  if (q(n).cachTaoHinh !== "ai-cau-truc")
    throw new Error("Thiếu bản thiết kế cấu trúc; không dùng cảnh khác thay thế.");
  const {pc: D} = i.docPhanCanh(
      n,
      r.cau.map((u) => u.loi),
    ),
    U = i.dongThoiGian(D, r),
    I = Math.ceil(r.tong * i.FPS);
  if (I > i.CODE_GIOI_HAN.khung)
    throw new Error("Phần dựng nội bộ vượt 60 giây. Chia nhỏ phần này rồi thử lại.");
  const C = {phienBan: i.CODE_API, mauVat: [], canh: []},
    B = new Map();
  let f = 0,
    v = 0,
    l = 0,
    N = 0;
  for (const u of U) {
    const e = j(u.thietKe),
      k = [],
      E = Date.now();
    for (let T = 0; T < u.den - u.tu; T++) {
      if ((i.ambientThrowIfCancelled(), Date.now() - E > 12e3))
        throw new Error("Cây cấu trúc tính quá lâu. Giảm số nút hoặc bản sao.");
      const d = [],
        L = T / Math.max(1, u.den - u.tu - 1),
        V = (S, H, y) => {
          for (const s of S) {
            const b = $(H, s.tinh(Math.max(0, (L - y) / (1 - y))));
            if (s.loai === "vat") {
              const w = new i.Euler().setFromQuaternion(b.q);
              d.push({
                ...s.hinh,
                id: String(d.length),
                viTri: b.p.toArray(),
                goc: [w.x, w.y, w.z],
                tiLe: b.s.toArray(),
                mo: b.o,
              });
            } else for (let w = 0; w < s.soLuong; w++) V(s.con, $(b, s.boTri(w)), y + w * s.treMoi);
          }
        };
      V(e.nut, {p: new i.Vector3(), q: new i.Quaternion(), s: new i.Vector3(1, 1, 1), o: 1}, 0);
      const O = i.docKhungCode({vat: d, mayQuay: e.mayQuay}, C.mauVat, B);
      for (; l < C.mauVat.length; l++) v += JSON.stringify(C.mauVat[l]).length;
      if (((f += JSON.stringify(O).length), f + v > i.CODE_GIOI_HAN.byte))
        throw new Error("Bản thiết kế cấu trúc quá nặng. Giảm số lượng vật thể hoặc chia kịch bản.");
      (k.push(O), N++, T % 8 === 0 && (h?.(N / I), await new Promise((S) => setImmediate(S))));
    }
    if (!k.some((T) => T.vat.some((d) => d.o > 0.1 && d.s.every((L) => L > 0))))
      throw new Error(`Cảnh ${u.chiSo + 1}: không có vật thể nhìn thấy.`);
    C.canh.push({tu: u.tu, den: u.den, khung: k});
  }
  return (h?.(1), C);
}
const J = _.workerData.phanCanh?.cachTaoHinh === "ai-cau-truc" ? x : i.dungKhungCodeTrongMay;
_ghiNhatKy(
  "bat dau: cachTaoHinh=" +
    (_.workerData.phanCanh?.cachTaoHinh || "?") +
    " soCanh=" +
    (_.workerData.phanCanh?.canh?.length ?? "?") +
    " mocTong=" +
    (_.workerData.moc?.tong ?? "?"),
);
let _dem = 0;
J(
  _.workerData.phanCanh,
  _.workerData.moc,
  (n) => {
    _dem++;
    if (_dem <= 5 || _dem % 20 === 0)
      _ghiNhatKy("tien-do " + (n * 100).toFixed(0) + "% (lan " + _dem + ")");
    _.parentPort.postMessage({kieu: "tien-do", p: n});
  },
).then(
  (n) => {
    _ghiNhatKy("XONG canh=" + (n?.canh?.length ?? "?"));
    _.parentPort.postMessage({kieu: "xong", data: n});
  },
  (n) => {
    _ghiNhatKy("LOI " + (n instanceof Error ? n.message : String(n)));
    _.parentPort.postMessage({kieu: "loi", loi: n instanceof Error ? n.message : String(n)});
  },
);
