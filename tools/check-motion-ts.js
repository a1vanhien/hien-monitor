/**
 * Kiem tra TypeScript chi cho phan khoi phuc (motion + shared).
 */
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const ROOT = path.join(__dirname, '..');
const PROJ = path.join(ROOT, 'project', 'src');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const only = process.argv[2]; // 'motion' | 'shared' | undefined

function main() {
  let files = walk(PROJ).filter(f => /\.(ts|tsx)$/.test(f));
  if (only) {
    const base = path.join(PROJ, only);
    files = walk(base).filter(f => /\.(ts|tsx)$/.test(f));
  }
  const options = {
    jsx: ts.JsxEmit.ReactJSX,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    allowJs: true,
    noEmit: true,
    skipLibCheck: true,
    strict: false,
    noImplicitAny: false,
    esModuleInterop: true,
    resolveJsonModule: true,
    types: [],
  };
  const program = ts.createProgram(files, options);
  const diags = ts.getPreEmitDiagnostics(program);
  const byCode = new Map();
  for (const d of diags) {
    if (!d.file) continue;
    const rel = path.relative(PROJ, d.file.fileName);
    if (rel.startsWith('main') || rel.startsWith('renderer') || rel.startsWith('preload')) continue;
    const key = d.code;
    if (!byCode.has(key)) byCode.set(key, []);
    const msg = ts.flattenDiagnosticMessageText(d.messageText, ' ');
    const ln = d.file.getLineAndCharacterOfPosition(d.start).line + 1;
    byCode.get(key).push(rel + ':' + ln + ' ' + msg);
  }
  const total = [...byCode.values()].reduce((a, v) => a + v.length, 0);
  console.log('Lỗi trong', only || 'toàn bộ', ':', total);
  for (const [code, list] of [...byCode.entries()].sort((a, b) => b[1].length - a[1].length)) {
    console.log(`\n[TS${code}] x${list.length}`);
    console.log('  ' + list.slice(0, 8).join('\n  '));
  }
}

main();
