import { VAT_LIEU_TU_DUNG } from "../../shared/motion/khoa";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";
const cache = /* @__PURE__ */new Map();
export function vanGiayTuDung() {
  const cu = cache.get("giay-cat");
  if (cu) return cu;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d"),
    anh = g.createImageData(256, 256);
  let hat = 173;
  for (let i = 0; i < anh.data.length; i += 4) {
    hat = Math.imul(hat, 1664525) + 1013904223 >>> 0;
    const x = 239 + (hat >>> 24) % 17;
    anh.data[i] = anh.data[i + 1] = anh.data[i + 2] = x;
    anh.data[i + 3] = 255;
  }
  g.putImageData(anh, 0, 0);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.wrapS = tex.wrapT = RepeatWrapping;
  cache.set("giay-cat", tex);
  return tex;
}
export function vatLieuTuDung(kieu?: any, trungTinh: any = false) {
  const khoa = `${kieu}:${trungTinh}`;
  const co = cache.get(khoa);
  if (co) return co;
  const c: any = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = trungTinh ? "#ffffff" : kieu === "dan" ? VAT_LIEU_TU_DUNG.dan : kieu === "vai" ? VAT_LIEU_TU_DUNG.vai : kieu === "vai-trang" ? "#ffffff" : VAT_LIEU_TU_DUNG.go;
  g.fillRect(0, 0, 256, 256);
  if (kieu === "dan") {
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const ngang = (x + y) % 2 === 0;
      g.fillStyle = trungTinh ? ngang ? "rgba(30,20,10,.14)" : "rgba(30,20,10,.06)" : ngang ? VAT_LIEU_TU_DUNG.goSang : VAT_LIEU_TU_DUNG.soi;
      g.fillRect(x * 16 + 1, y * 16 + 1, ngang ? 15 : 12, ngang ? 12 : 15);
      g.fillStyle = "rgba(45,25,12,.18)";
      g.fillRect(x * 16 + 2, y * 16 + 13, 13, 2);
    }
  } else if (kieu === "vai" || kieu === "vai-trang") {
    for (let i = 0; i < 256; i += 3) {
      g.fillStyle = i % 2 ? "rgba(255,250,225,.13)" : "rgba(40,25,10,.10)";
      g.fillRect(i, 0, 1, 256);
      g.fillRect(0, i, 256, 1);
    }
  } else {
    for (let i = 0; i < 110; i++) {
      g.strokeStyle = i % 3 ? "rgba(220,176,111,.14)" : "rgba(25,12,8,.2)";
      g.lineWidth = i % 4 === 0 ? 2 : 1;
      g.beginPath();
      g.moveTo(0, i * 2.5);
      for (let x = 0; x <= 256; x += 8) g.lineTo(x, i * 2.5 + Math.sin(x * 0.023 + i) * 2);
      g.stroke();
    }
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.anisotropy = 4;
  cache.set(khoa, tex);
  return tex;
}
