const laKieuHoatHinh = (k?: any) => laKieuThuCong(k) || ["hoat-hinh", "dat-nan", "khoi-vuong", "da-giac", "do-choi-go"].includes(k);
function khungHoatHinh(f?: any, kieu?: any) {
  return kieu === "dat-nan" ? Math.floor(Math.floor(Math.max(0, f) * 12 / 30) * 30 / 12) : f;
}
