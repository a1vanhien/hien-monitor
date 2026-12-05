const TRINH_BAY_CODE = 2;
export function mauNenCode(s?: any, y?: any) {
  if (!s.myThuat) return y > 0.5 ? s.san : s.nen;
  if (y > 0.7 && s.myThuat.hienSan) return s.san;
  return "#" + [1, 3, 5].map((i?: any) => Math.round(parseInt(s.nen.slice(i, i + 2), 16) * (1 - y) + parseInt(s.myThuat.nenPhu.slice(i, i + 2), 16) * y).toString(16).padStart(2, "0")).join("");
}
export function vungChuTheCode(rong?: any, cao?: any, boCuc?: any) {
  if (boCuc) {
    if (rong <= cao || boCuc === "chu-tren") return {
      trai: 0.035,
      phai: 0.965,
      tren: rong > cao ? 0.23 : 0.24,
      duoi: 0.83
    };
    return boCuc === "chu-phai" ? {
      trai: 0.025,
      phai: 0.72,
      tren: 0.04,
      duoi: 0.83
    } : {
      trai: 0.28,
      phai: 0.975,
      tren: 0.04,
      duoi: 0.83
    };
  }
  return rong > cao ? {
    trai: 0.35,
    phai: 0.96,
    tren: 0.08,
    duoi: 0.8
  } : {
    trai: 0.06,
    phai: 0.94,
    tren: 0.23,
    duoi: 0.76
  };
}
export function tuongPhanCode(a?: any, b?: any) {
  const sang = (mau?: any) => {
    const rgb = [1, 3, 5].map((i?: any) => parseInt(mau.slice(i, i + 2), 16) / 255).map((v?: any) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
  };
  const x = sang(a),
    y = sang(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
export function mauChuCode(nen?: any, nhan?: any) {
  let chu = tuongPhanCode(nen, "#15202b") >= tuongPhanCode(nen, "#ffffff") ? "#15202b" : "#ffffff";
  if (tuongPhanCode(nen, chu) < 4.5) chu = "#000000";
  return {
    chu,
    nhan: tuongPhanCode(nen, nhan) >= 4.5 ? nhan : chu,
    bong: chu === "#ffffff" ? "0 2px 5px rgba(0,0,0,.8)" : "0 1px 3px rgba(255,255,255,.75)"
  };
}
