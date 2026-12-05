/**
 * Tự sửa các lỗi hình học "ai có thể sửa được" trong bản thiết kế AI sinh ra,
 * để không phải mất một lượt hỏi lại AI chỉ vì một con số sai.
 *
 * Hiện tại validator trong three.core ném lỗi cho các trường hợp như:
 *   - roundedBox: bán kính bo vượt nửa cạnh nhỏ nhất
 *   - lathe: bán kính âm / độ cao không tăng nghiêm ngặt
 *   - lathe: góc quét vượt 2PI
 *
 * Toàn bộ lỗi trên đều là lỗi THAM SỐ, không phải lỗi ý tưởng — app tự
 * sửa được ngay trong mã nguồn AI sinh ra mà không cần hỏi lại AI.
 *
 * Hàm này chạy TRƯỚC khi validator, trên chuỗi mã nguồn `maNguon` của từng
 * cảnh. Nó dò các lời gọi hình học theo mẫu và sửa tham số.
 */
module.exports = { suaThamSoHinhHoc };

/**
 * Với hình roundedBox, thamSo = [rong, cao, sau, banKinhBo].
 * Bán kính hợp lệ là 0 <= r <= min(rong, cao, sau) / 2.
 */
function suaRoundedBox(src) {
  let daSua = 0;

  /**
   * Dạng: hinh:'roundedBox', thamSo:[a,b,c,d]  (d là bán kính)
   * Dạng: hinh:"roundedBox",thamSo:[a,b,c,d]
   */
  src = src.replace(
    /(hinh\s*:\s*['"]roundedBox['"]\s*,\s*thamSo\s*:\s*\[)([^\]]*)(\])/g,
    (match, dau, giua, cuoi) => {
      const so = giua
        .split(",")
        .map((x) => x.trim())
        .filter((x) => x !== "");
      if (so.length !== 4) return match;
      const gia = so.map((x) => Number(x));
      if (gia.some((x) => !Number.isFinite(x))) return match;
      const [rong, cao, sau, banKinh] = gia;
      const toiDa = Math.min(rong, cao, sau) / 2;
      if (!(banKinh > toiDa)) return match;
      /**
       * Cắt bán kính về đúng giới hạn, và làm tròn cho đẹp (3 chữ số) để
       * tránh trường hợp sát ranh giới do sai số float.
       */
      const moi = Number((toiDa * 0.999).toFixed(4));
      so[3] = String(moi);
      daSua++;
      return dau + so.join(", ") + cuoi;
    },
  );

  return { src, daSua };
}

/**
 * Với hình lathe, thamSo = [gocBatDau, gocQuet] và diem = [[banKinh, doCao], ...]
 * - gocBatDau phải trong [0, 2PI]
 * - gocQuet trong (0, 2PI]
 * - diem: banKinh >= 0, doCao tăng nghiêm ngặt
 */
function suaLathe(src) {
  let daSua = 0;

  // 1) Góc bắt đầu / góc quét
  src = src.replace(
    /(hinh\s*:\s*['"]lathe['"]\s*,\s*thamSo\s*:\s*\[)([^\]]*)(\])/g,
    (match, dau, giua, cuoi) => {
      const so = giua
        .split(",")
        .map((x) => x.trim())
        .filter((x) => x !== "");
      if (so.length !== 2) return match;
      const gia = so.map((x) => Number(x));
      if (gia.some((x) => !Number.isFinite(x))) return match;
      const TAU = Math.PI * 2;
      let [batDau, quet] = gia;
      let doi = false;
      if (batDau < 0) { batDau = 0; doi = true; }
      if (batDau > TAU) { batDau = TAU; doi = true; }
      if (quet <= 0) { quet = TAU; doi = true; }
      if (quet > TAU) { quet = TAU; doi = true; }
      if (!doi) return match;
      so[0] = String(Number(batDau.toFixed(6)));
      so[1] = String(Number(quet.toFixed(6)));
      daSua++;
      return dau + so.join(", ") + cuoi;
    },
  );

  // 2) diem = [[banKinh, doCao], ...] — bán kính âm và độ cao không tăng
  src = src.replace(/(diem\s*:\s*\[)((?:\s*\[\s*-?[\d.]+\s*,\s*-?[\d.]+\s*\]\s*,?)+)(\])/g, (match, dau, giua, cuoi) => {
    const mang = [];
    let re = /\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]/g;
    let m;
    let doi = false;
    let caoCuoi = -Infinity;
    while ((m = re.exec(giua))) {
      let r = Number(m[1]);
      let h = Number(m[2]);
      if (!Number.isFinite(r) || !Number.isFinite(h)) return match;
      if (r < 0) { r = 0; doi = true; }
      /**
       * Độ cao phải TĂNG nghiêm ngặt. Nếu AI cho bằng hoặc nhỏ hơn, nâng lên
       * một chút cho đúng nghiêm ngặt (giữ nguyên hình dáng gần đúng).
       */
      if (h <= caoCuoi) { h = caoCuoi + 0.01; doi = true; }
      caoCuoi = h;
      mang.push([Number(r.toFixed(4)), Number(h.toFixed(4))]);
    }
    if (!doi || !mang.length) return match;
    daSua++;
    return dau + mang.map((x) => `[${x[0]}, ${x[1]}]`).join(", ") + cuoi;
  });

  return { src, daSua };
}

/**
 * Với hình cylinder/lathe, bán kính không được âm (đã xử lý ở trên).
 * Với hình sphere/torus, bán kính phải > 0 — nếu AI cho 0 thì đặt lại giá trị
 * nhỏ hợp lý để hình vẫn dựng được thay vì văng lỗi.
 */
function suaBanKinhAm(src) {
  let daSua = 0;
  src = src.replace(
    /(hinh\s*:\s*['"](?:sphere|torus|cone|cylinder)['"]\s*,\s*thamSo\s*:\s*\[)([^\]]*)(\])/g,
    (match, dau, giua, cuoi) => {
      const so = giua
        .split(",")
        .map((x) => x.trim())
        .filter((x) => x !== "");
      if (!so.length) return match;
      let doi = false;
      const gia = so.map((x) => {
        let v = Number(x);
        if (!Number.isFinite(v)) return v;
        if (v < 0) { v = 0; doi = true; }
        return v;
      });
      if (!doi) return match;
      daSua++;
      return dau + gia.join(", ") + cuoi;
    },
  );
  return { src, daSua };
}

/**
 * Sửa một bản thiết kế (object JSON có `canh[].maNguon`).
 * Trả về { daSua, chiTiet }.
 */
function suaThamSoHinhHoc(phanCanh) {
  if (!phanCanh || !Array.isArray(phanCanh.canh)) return { daSua: 0, chiTiet: [] };
  const chiTiet = [];
  for (const canh of phanCanh.canh) {
    if (!canh || typeof canh.maNguon !== "string") continue;
    const goc = canh.maNguon;
    let src = goc;
    let tong = 0;

    const a = suaRoundedBox(src);
    src = a.src;
    tong += a.daSua;

    const b = suaLathe(src);
    src = b.src;
    tong += b.daSua;

    const c = suaBanKinhAm(src);
    src = c.src;
    tong += c.daSua;

    if (tong > 0 && src !== goc) {
      canh.maNguon = src;
      chiTiet.push(`cảnh ${(canh.cau?.[0] ?? "?") + 1}: sửa ${tong} tham số hình học`);
    }
  }
  return { daSua: chiTiet.length, chiTiet };
}
