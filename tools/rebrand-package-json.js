const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

const files = ['project/package.json', 'src-asar/package.json'];

for (const rel of files) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) {
    console.warn('!! bỏ qua: ' + rel);
    continue;
  }

  let text = fs.readFileSync(file, 'utf8');

  text = text.replace('"name": "tungdv-motion"', '"name": "hien-monitor"');
  text = text.replace(
    '"description": "TungDV Motion"',
    '"description": "Hien-monitor — biến kịch bản thành video đồ hoạ chuyển động trên máy tính."',
  );
  text = text.replace('"author": "TungDV"', '"author": "Hien-DEV"');

  fs.writeFileSync(file, text, 'utf8');
  console.log('✔ ' + rel);
}
