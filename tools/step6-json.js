/**
 * Buoc 6: khoi phuc 3 file JSON duoc webpack inline thanh file .json that,
 * va sua cac file .ts dang su dung chung.
 *
 *   ./src/shared/motion/ma-mau-rve.catalog.json
 *   ./src/shared/motion/chu-autoedit.json
 *   ./src/shared/motion/thu-vien-hoat-hinh.catalog.json
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'recovered', 'motion-src', 'src');
const OUT = path.join(ROOT, 'project', 'src');

// module json -> { tenBien, tep }
const JSON_MODULES = [
  { file: 'shared/motion/ma-mau-rve.catalog.json', varName: 'ma_mau_rve_catalog_namespaceObject' },
  { file: 'shared/motion/chu-autoedit.json', varName: 'chu_autoedit_namespaceObject' },
  { file: 'shared/motion/thu-vien-hoat-hinh.catalog.json', varName: 'thu_vien_hoat_hinh_catalog_namespaceObject' },
];

// file .ts nao dung bien namespace -> ten import local
const CONSUMERS = {
  'shared/motion/ma-mau-ngoai.ts': { importName: 'catalog', json: 'shared/motion/ma-mau-rve.catalog.json' },
  'shared/motion/mau-chu-autoedit.ts': { importName: 'chu_autoedit', json: 'shared/motion/chu-autoedit.json' },
  'shared/motion/thu-vien-hoat-hinh.ts': { importName: 'thu_vien_hoat_hinh_catalog', json: 'shared/motion/thu-vien-hoat-hinh.catalog.json' },
};

// ---- 1. doc module goc tu bundle de lay JSON chinh xac ----
const bundle = fs.readFileSync(path.join(ROOT, 'app', 'resources', 'motion', 'bundle', 'bundle.js'), 'utf8');

function extractJson(mod) {
  const marker = ';// ./src/' + mod.file;
  const i = bundle.indexOf(marker);
  if (i < 0) throw new Error('khong tim thay module ' + mod.file);
  const seg = bundle.slice(i);
  const m = seg.match(/JSON\.parse\('([\s\S]*?)'\);/);
  if (!m) throw new Error('khong tim thay JSON.parse trong ' + mod.file);
  // chuoi JS single-quoted -> chuoi JS
  const jsStr = m[1];
  // noi dung trong bundle la chuoi JS single-quoted hop le -> eval de giai ma
  const jsonText = eval("'" + jsStr + "'");
  return JSON.parse(jsonText);
}

// ---- 2. ghi file .json ----
for (const mod of JSON_MODULES) {
  const data = extractJson(mod);
  const outPath = path.join(OUT, mod.file);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(data, null, 2), 'utf8');
  console.log('✔ ghi', mod.file, '(', Array.isArray(data) ? data.length + ' phan tu' : Object.keys(data).length + ' khoa', ')');
}

// ---- 3. sua file .ts consumer ----
for (const [rel, c] of Object.entries(CONSUMERS)) {
  const p = path.join(OUT, rel);
  let code = fs.readFileSync(p, 'utf8');

  // xoa dong khai bao "/* unused harmony import specifier */ var xxx;"
  code = code.replace(/\/\* unused harmony import specifier \*\/\s*var\s+[\w$]+;\s*\n?/g, '');

  // xoa dong const <var>_namespaceObject = ... (neu con)
  code = code.replace(/^const\s+\w+_namespaceObject\s*=.*$/gm, '');

  // thay tat ca tham chieu namespace bang ten import local
  const mod = JSON_MODULES.find(m => m.file === c.json);
  code = code.split(mod.varName).join(c.importName);

  // them import default tu file json
  const spec = './' + path.relative(path.dirname(rel), c.json).replace(/\\/g, '/');
  code = `import ${c.importName} from "${spec}";\n` + code;

  fs.writeFileSync(p, code, 'utf8');
  console.log('✔ sua', rel, '-> import', c.importName, 'từ', spec);
}
