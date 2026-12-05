/**
 * Sinh lại logo của ứng dụng.
 *
 * Logo gốc (`logo-401i_GH2.png`) là ảnh 500×500 của bản thương hiệu cũ.
 * Script này tạo một logo mới cho "Hien-monitor" và ghi đè đúng tên file đó,
 * để không phải sửa mã renderer (tên file được hash sẵn trong bundle).
 *
 * Dùng:  node tools/make-logo.js
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT = path.join(__dirname, '..');
const TARGET = path.join(ROOT, 'src-asar/out/renderer/assets/logo-401i_GH2.png');

/** Bảng màu — xanh ngọc lục chủ đạo, nền tối. */
const COLORS = {
  bg0: '#0a0f1a',
  bg1: '#111c2e',
  accent: '#22c55e',
  accent2: '#38bdf8',
  ink: '#e2e8f0',
};

function svg() {
  const { bg0, bg1, accent, accent2, ink } = COLORS;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg0}" />
      <stop offset="100%" stop-color="${bg1}" />
    </linearGradient>
    <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${accent}" />
      <stop offset="55%" stop-color="${accent2}" />
      <stop offset="100%" stop-color="${accent}" />
    </linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="10" />
    </filter>
  </defs>

  <rect width="500" height="500" rx="112" fill="url(#bg)" />

  <!-- vòng sáng nền -->
  <circle cx="250" cy="250" r="168" fill="none" stroke="${accent}" stroke-opacity="0.18" stroke-width="2" />
  <circle cx="250" cy="250" r="150" fill="${accent}" fill-opacity="0.06" filter="url(#soft)" />

  <!-- sóng tín hiệu (monitor) -->
  <g fill="none" stroke="url(#wave)" stroke-width="16" stroke-linecap="round">
    <path d="M150 250 L150 300" />
    <path d="M150 200 L150 250" />
    <path d="M205 160 L205 300" />
    <path d="M260 130 L260 300" />
    <path d="M315 180 L315 300" />
    <path d="M370 215 L370 300" />
  </g>

  <!-- đường nét sóng liên tục phía trên -->
  <path d="M120 120 C 190 70, 310 70, 380 120"
        fill="none" stroke="${accent2}" stroke-opacity="0.55"
        stroke-width="8" stroke-linecap="round" />

  <!-- chữ H -->
  <text x="250" y="392" text-anchor="middle"
        font-family="Segoe UI, Inter, system-ui, sans-serif"
        font-size="86" font-weight="700" letter-spacing="6"
        fill="${ink}">HM</text>
</svg>`;
}

async function main() {
  const buffer = await sharp(Buffer.from(svg())).png().toBuffer();
  fs.writeFileSync(TARGET, buffer);
  console.log(`✔ Đã ghi logo mới: ${path.relative(ROOT, TARGET)} (${buffer.length} bytes)`);
}

main().catch((error) => {
  console.error('✗ Không tạo được logo:', error);
  process.exitCode = 1;
});
