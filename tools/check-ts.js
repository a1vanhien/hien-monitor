/**
 * Kiem tra project Remotion da khoi phuc co compile duoc khong.
 * Dung TypeScript compiler API de bat loi (khong can emit).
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

function main() {
  const files = walk(PROJ).filter(f => /\.(ts|tsx)$/.test(f));
  const options = {
    jsx: ts.JsxEmit.ReactJSX,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    allowJs: true,
    noEmit: true,
    skipLibCheck: true,
    strict: false,
    esModuleInterop: true,
    resolveJsonModule: true,
  };
  const program = ts.createProgram(files, options);
  const diags = ts.getPreEmitDiagnostics(program);
  const byCode = new Map();
  for (const d of diags) {
    const key = d.code;
    if (!byCode.has(key)) byCode.set(key, []);
    const msg = ts.flattenDiagnosticMessageText(d.messageText, ' ');
    const loc = d.file
      ? path.relative(PROJ, d.file.fileName) + ':' + (d.file.getLineAndCharacterOfPosition(d.start).line + 1)
      : '';
    byCode.get(key).push(loc + ' ' + msg);
  }
  console.log('Tổng lỗi:', diags.length);
  for (const [code, list] of [...byCode.entries()].sort((a, b) => b[1].length - a[1].length)) {
    console.log(`\n[TS${code}] x${list.length}`);
    console.log('  ' + list.slice(0, 6).join('\n  '));
  }
}

main();
