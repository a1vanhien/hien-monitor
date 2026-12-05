import { BO_CUC, W } from "./khoa";
export function khungNoiCanh(yeuCau?: any, truoc?: any, sau?: any) {
  return yeuCau === void 0 ? 12 : Math.max(1, Math.min(yeuCau, Math.floor(Math.min(truoc, sau) / 2)));
}
export function dangChuyenCanh(ma?: any, tien?: any, vao?: any, khung: any = {
  rong: W,
  top: BO_CUC.sanKhauTop,
  cao: BO_CUC.sanKhauCao
}) {
  const W2 = khung.rong;
  const p = Math.max(0, Math.min(1, tien)),
    e = p * p * (3 - 2 * p),
    con = 1 - e;
  const v: any = {
    x: 0,
    y: 0,
    tyLe: 1,
    quayY: 0,
    quayZ: 0,
    mo: 1,
    nhoe: 0
  };
  if (ma === "hoa-tan" || ma === "luot-noi") {
    if (vao) {
      v.mo = p;
      if (ma === "luot-noi") v.x = (1 - p) * W2 * 0.3;
    }
    return v;
  }
  const top = khung.top,
    cao = khung.cao,
    day = top + cao;
  if (vao) switch (ma) {
    case "quet-trai":
      if (p < 1) v.matNa = `inset(0 ${con * 100}% 0 0)`;
      break;
    case "quet-phai":
      if (p < 1) v.matNa = `inset(0 0 0 ${con * 100}%)`;
      break;
    case "quet-len":
      if (p < 1) v.matNa = `polygon(0 ${top + con * cao}px,100% ${top + con * cao}px,100% ${day}px,0 ${day}px)`;
      break;
    case "vong-mo":
      if (p < 1) v.matNa = `circle(${e * Math.hypot(W2 / 2, cao / 2)}px at ${W2 / 2}px ${top + cao / 2}px)`;
      break;
    case "manh-cheo":
      if (p < 1) v.matNa = `polygon(0 ${top}px,${(-0.3 + e * 1.6) * W2}px ${top}px,${e * 1.6 * W2}px ${day}px,0 ${day}px)`;
      break;
    case "zoom-noi":
      v.tyLe = 0.85 + 0.15 * e;
      v.mo = e;
      break;
    case "day-ngang":
      v.x = con * W2;
      break;
    case "day-doc":
      v.y = con * cao;
      break;
    case "lat-canh":
      v.quayY = -65 * con;
      v.tyLe = 0.9 + 0.1 * e;
      v.mo = e;
      break;
    case "mo-rem":
      if (p < 1) v.matNa = `inset(0 ${con * 50}% 0 ${con * 50}%)`;
      break;
    case "truot-cheo":
      v.x = con * W2 * 0.35;
      v.y = con * cao * 0.25;
      v.mo = e;
      break;
    case "mo-suong":
      v.nhoe = 20 * con;
      v.mo = e;
      break;
  } else switch (ma) {
    case "zoom-noi":
      v.tyLe = 1 + 0.12 * e;
      v.mo = con;
      break;
    case "day-ngang":
      v.x = -e * W2;
      break;
    case "day-doc":
      v.y = -e * cao;
      break;
    case "lat-canh":
      v.quayY = 65 * e;
      v.mo = con;
      break;
    case "mo-suong":
      v.nhoe = 12 * e;
      v.mo = con;
      break;
  }
  return v;
}
