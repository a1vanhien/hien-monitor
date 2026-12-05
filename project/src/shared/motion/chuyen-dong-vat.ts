const chuyen_dong_vat_kep = (v?: any) => Math.max(0, Math.min(1, v));
export function tuTheVat(f?: any, fps?: any, d?: any, xuatHien: any = "giu-san", chuyenDong: any = "dung-yen", chieu: any = 1) {
  const khung = Math.max(0, Math.min(f, Math.max(0, d - 1))),
    giay = khung / fps;
  const p = chuyen_dong_vat_kep(khung / Math.max(1, fps * 0.7)),
    vao = p * p * (3 - 2 * p),
    con = 1 - vao;
  let x = 0,
    y = 0,
    z = 0,
    rx = 0,
    ry = 0,
    rz = 0,
    tyLe = 1,
    mo = 1;
  switch (xuatHien) {
    case "phong-to":
      tyLe = vao;
      break;
    case "truot-trai":
      x = -8 * con;
      break;
    case "truot-phai":
      x = 8 * con;
      break;
    case "ha-xuong":
      y = 6 * con;
      break;
    case "xoay-vao":
      ry = Math.PI * 1.5 * con * chieu;
      z = 3 * con;
      break;
    case "bay-theo-cung":
      x = -8 * con * chieu;
      y = Math.sin(vao * Math.PI) * 3 + con * 0.4;
      z = -2 * con;
      rz = con * 0.3 * chieu;
      break;
    case "mo-dan":
      mo = vao;
      break;
    case "di-cheo":
      x = -8 * con * chieu;
      y = 3 * con;
      break;
    case "bat-nay":
      y = 4 * con * con + Math.abs(Math.sin(vao * Math.PI * 3)) * con * 0.7;
      break;
    case "lao-tu-xa":
      z = -12 * con;
      y = con * 0.4;
      break;
    case "truot-vong":
      x = 5 * con * Math.cos(vao * Math.PI * 2);
      z = 5 * con * Math.sin(vao * Math.PI * 2);
      y = con * 0.6;
      break;
    case "xoay-lat":
      rx = Math.PI * con;
      y = 3 * Math.sin(rx / 2);
      break;
    case "mo-dan-truot":
      mo = vao;
      x = -3 * con * chieu;
      break;
    case "nhay-len":
      y = Math.sin(vao * Math.PI) * 1.2;
      break;
    case "xoay-mo":
      mo = vao;
      ry = Math.PI * 2 * con * chieu;
      break;
  }
  const t = Math.max(0, giay - (xuatHien === "giu-san" ? 0 : 0.7));
  switch (chuyenDong) {
    case "luot-ngang":
      x += Math.sin(t * 0.9) * 0.7 * chieu;
      break;
    case "xoay-truc":
      ry += t * 0.75 * chieu;
      break;
    case "lac-nhe":
      rz += Math.sin(t * 2.3) * 0.13;
      y += Math.abs(Math.sin(t * 2.3)) * 0.25;
      break;
    case "nhun-len-xuong":
      y += (1 - Math.cos(t * 2.4)) * 0.22;
      break;
    case "quy-dao-nho":
      x += Math.sin(t * 1.4) * 0.7 * chieu;
      z += (Math.cos(t * 1.4) - 1) * 0.45;
      break;
    case "hinh-so-tam":
      x += Math.sin(t * 1.3) * 0.8;
      z += Math.sin(t * 2.6) * 0.5;
      break;
    case "quay-dao-doi":
      x += Math.sin(t) * 0.8;
      z += (Math.cos(t) - 1) * 0.6;
      ry += t * 0.5 * chieu;
      break;
    case "tho-nhe":
      tyLe *= 1 + Math.sin(t * 2.1) * 0.035;
      break;
    case "dao-nhip":
      x += Math.sin(t * 1.1) * 0.5;
      y += Math.sin(t * 1.6) ** 2 * 0.5;
      break;
    case "bap-benh":
      rx += Math.sin(t * 1.8) * 0.08;
      rz += Math.sin(t * 1.3) * 0.08;
      y += Math.abs(Math.sin(t * 1.8)) * 0.3 + Math.abs(Math.sin(t * 1.3)) * 0.2;
      break;
    case "luot-sau-truoc":
      z += Math.sin(t * 1.2) * 1.1;
      ry += Math.sin(t * 2) * 0.12;
      break;
  }
  return {
    viTri: [x, y, z],
    quay: [rx, ry, rz],
    tyLe,
    mo
  };
}
