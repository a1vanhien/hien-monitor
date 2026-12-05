import { vatLieuTuDung } from "./vat-lieu-tu-dung";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";
const kho = /* @__PURE__ */new Map();
export function vanChatLieu(k?: any) {
  if (k === "may-tre") return vatLieuTuDung("dan", true);
  const cu = kho.get(k);
  if (cu) return cu;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#fff";
  g.fillRect(0, 0, 256, 256);
  let hat = 5431;
  const ngauNhien = () => {
    hat = Math.imul(hat, 1664525) + 1013904223 >>> 0;
    return hat / 4294967296;
  };
  if (k === "dat-nung") {
    for (let i = 0; i < 3800; i++) {
      const n = 155 + Math.floor(ngauNhien() * 90);
      g.fillStyle = `rgb(${n},${n},${n})`;
      g.fillRect(ngauNhien() * 256, ngauNhien() * 256, 0.5 + ngauNhien() * 1.5, 0.7);
    }
    g.strokeStyle = "#e1ded8";
    g.lineWidth = 0.7;
    for (let y = 0; y < 256; y += 18) {
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(90, y + 2, 170, y - 2, 256, y);
      g.stroke();
    }
  }
  if (k === "nut-ban") {
    g.fillStyle = "#e5dfd2";
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 750; i++) {
      const n = 85 + Math.floor(ngauNhien() * 130);
      g.fillStyle = `rgb(${n},${n},${n})`;
      g.beginPath();
      g.ellipse(ngauNhien() * 256, ngauNhien() * 256, 0.5 + ngauNhien() * 2, 1 + ngauNhien() * 2.5, ngauNhien() * Math.PI, 0, Math.PI * 2);
      g.fill();
    }
  }
  if (k === "cam-thach") {
    for (let i = 0; i < 13; i++) {
      const y = i * 25 - 35;
      g.beginPath();
      for (let x = -10; x <= 270; x += 2) {
        const z = y + Math.sin(x * 0.025 + i) * 15 + Math.sin(x * 0.08 + i * 0.7) * 3 + x * 0.28;
        x === -10 ? g.moveTo(x, z) : g.lineTo(x, z);
      }
      g.strokeStyle = i % 3 ? "#b6c0c4" : "#d7dcdd";
      g.lineWidth = i % 3 ? 1 : 4;
      g.stroke();
    }
  }
  if (k === "nhom-xuoc") {
    g.fillStyle = "#e5e8eb";
    g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const n = 175 + Math.floor(ngauNhien() * 70);
      g.strokeStyle = `rgb(${n},${n},${n})`;
      g.lineWidth = 0.5;
      g.beginPath();
      g.moveTo(0, y + 0.5);
      g.lineTo(256, y + 0.5);
      g.stroke();
    }
  }
  if (k === "gach-kham") {
    g.fillStyle = "#9e9b93";
    g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 32) for (let x = 0; x < 256; x += 32) {
      const n = 205 + Math.floor(ngauNhien() * 48);
      g.fillStyle = `rgb(${n},${n},${n})`;
      g.fillRect(x + 1.5, y + 1.5, 29, 29);
      g.strokeStyle = "#faf8ef";
      g.lineWidth = 0.7;
      g.strokeRect(x + 2, y + 2, 28, 28);
    }
  }
  if (k === "in-cham") {
    for (let y = 0; y < 256; y += 10) for (let x = 0; x < 256; x += 10) {
      g.fillStyle = "#4e5356";
      g.beginPath();
      g.arc(x + (y % 20 ? 5 : 0), y, 1.4 + Math.sin(x * 0.02 + y * 0.02) * 0.65, 0, Math.PI * 2);
      g.fill();
    }
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 4;
  kho.set(k, t);
  return t;
}
