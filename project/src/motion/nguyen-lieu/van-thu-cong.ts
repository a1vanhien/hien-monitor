import { laHieuUngChatLieu } from "../../shared/motion/mau-thu-cong";
import { vanChatLieu } from "./van-chat-lieu";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";
const van_thu_cong_kho = /* @__PURE__ */new Map();
export function vanThuCong(k?: any) {
  if (laHieuUngChatLieu(k)) return vanChatLieu(k);
  const cu = van_thu_cong_kho.get(k);
  if (cu) return cu;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, 256, 256);
  let hat = 173;
  const ngauNhien = () => {
    hat = Math.imul(hat, 1664525) + 1013904223 >>> 0;
    return hat / 4294967296;
  };
  g.lineCap = "round";
  g.lineJoin = "round";
  if (k === "vai") {
    for (let i = 0; i < 256; i += 4) {
      g.strokeStyle = i % 8 ? "#e8e6e2" : "#cfcbc4";
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, 256);
      g.moveTo(0, i);
      g.lineTo(256, i);
      g.stroke();
    }
    for (let i = 0; i < 256; i += 16) {
      g.strokeStyle = "#ada79e";
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(125, i + 3);
      g.lineTo(131, i + 10);
      g.stroke();
    }
  }
  if (k === "len") {
    for (let y = -16; y < 272; y += 16) for (let x = -16; x < 272; x += 16) {
      g.strokeStyle = "#bdb7ad";
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + 15, y + 4, x + 8, y + 16);
      g.quadraticCurveTo(x + 1, y + 4, x + 16, y);
      g.stroke();
      g.strokeStyle = "#eeebe6";
      g.lineWidth = 1;
      g.stroke();
    }
  }
  if (k === "men-ran") {
    const diem = Array.from({
      length: 28
    }, () => [ngauNhien() * 256, ngauNhien() * 256]);
    const a = g.getImageData(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
      let gan = Infinity,
        ke = Infinity;
      for (const p of diem) {
        const dx = Math.min(Math.abs(x - p[0]), 256 - Math.abs(x - p[0])),
          dy = Math.min(Math.abs(y - p[1]), 256 - Math.abs(y - p[1])),
          d = dx * dx + dy * dy;
        if (d < gan) {
          ke = gan;
          gan = d;
        } else if (d < ke) ke = d;
      }
      const v = Math.sqrt(ke) - Math.sqrt(gan) < 0.65 ? 157 : 245 + Math.floor(ngauNhien() * 10),
        i = (y * 256 + x) * 4;
      a.data[i] = a.data[i + 1] = a.data[i + 2] = v;
    }
    g.putImageData(a, 0, 0);
  }
  if (k === "sap") for (let i = 0; i < 4200; i++) {
    const x = ngauNhien() * 256,
      y = ngauNhien() * 256;
    g.strokeStyle = `rgba(55,42,32,${0.04 + ngauNhien() * 0.16})`;
    g.lineWidth = 0.5 + ngauNhien() * 1.5;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + 3 + ngauNhien() * 12, y - 5);
    g.stroke();
  }
  if (k === "trang-men") {
    g.fillStyle = "#e7e8eb";
    g.fillRect(0, 0, 256, 5);
    g.fillRect(0, 251, 256, 5);
    for (const [x, y] of [[12, 12], [244, 12], [12, 244], [244, 244]]) {
      g.fillStyle = "#8c939b";
      g.beginPath();
      g.arc(x, y, 3, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#fafafa";
      g.fillRect(x - 1, y - 2, 2, 1);
    }
  }
  if (k === "kinh-ghep") {
    for (let i = 0; i < 1200; i++) {
      const x = ngauNhien() * 256,
        y = ngauNhien() * 256;
      g.fillStyle = `rgba(50,70,80,${ngauNhien() * 0.1})`;
      g.fillRect(x, y, 1, 2);
    }
  }
  if (k === "theu") for (let y = 0; y < 256; y += 8) for (let x = 0; x < 256; x += 8) {
    g.strokeStyle = "#b1a698";
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(x + 1, y + 1);
    g.lineTo(x + 6, y + 6);
    g.moveTo(x + 6, y + 1);
    g.lineTo(x + 1, y + 6);
    g.stroke();
    g.strokeStyle = "#f4f0e8";
    g.lineWidth = 0.6;
    g.stroke();
  }
  if (k === "khac") {
    g.strokeStyle = "#34454a";
    g.lineWidth = 1;
    for (let i = -256; i < 512; i += 7) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i - 256, 256);
      g.stroke();
    }
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 4;
  van_thu_cong_kho.set(k, t);
  return t;
}
