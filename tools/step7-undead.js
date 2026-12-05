/**
 * Buoc 7: khoi phuc gia tri that cua cac hang bi "dead code eliminate".
 *
 * Webpack terser da bien:
 *    const X = (/* unused pure expression or super *\/ null && (VALUE));
 * thanh gia tri null trong bundle cua Motion.
 * Ta boc VALUE ra de lay lai noi dung goc.
 *
 * Dong thoi go footer "EXTERNAL MODULE: ... __webpack_require__(...)".
 */
const fs = require('fs');
const path = require('path');
const { parser, traverse, generate, t } = require('./bst');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'recovered', 'motion-src', 'src');
const OUT = path.join(ROOT, 'project', 'src');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// ---- 1. sua file goc (recovered) de dung lai ve sau ----
let fixedSrc = 0;
for (const f of walk(SRC).filter(f => /\.(ts|tsx)$/.test(f))) {
  const rel = path.relative(SRC, f).replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  if (!/unused pure expression or super/.test(code)) continue;

  const ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
  let n = 0;
  traverse(ast, {
    VariableDeclarator(p) {
      const init = p.node.init;
      if (!t.isLogicalExpression(init) || init.operator !== '&&') return;
      const left = init.left;
      const isFalsyConst =
        t.isNullLiteral(left) ||
        (t.isBooleanLiteral(left) && left.value === false) ||
        (t.isUnaryExpression(left) && left.operator === '!' && t.isNumericLiteral(left.argument) && left.argument.value === 0);
      if (!isFalsyConst) return;
      p.node.init = init.right;
      n++;
    },
  });
  if (!n) continue;
  fs.writeFileSync(f, generate(ast, { jsescOption: { minimal: true } }, code).code + '\n', 'utf8');
  fixedSrc++;
  console.log('✔ src', rel, '->', n, 'hằng');
}
console.log('đã sửa', fixedSrc, 'file trong recovered/');

// ---- 2. go footer "EXTERNAL MODULE: ..." (webpack require cuoi file) ----
let stripped = 0;
for (const f of walk(SRC).filter(f => /\.(ts|tsx)$/.test(f))) {
  const rel = path.relative(SRC, f).replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  if (!/EXTERNAL MODULE/.test(code)) continue;
  const cleaned = code.replace(/\n*\/\/ EXTERNAL MODULE:[^\n]*\nvar \w+ = __webpack_require__\(\d+\);\s*$/m, '\n');
  fs.writeFileSync(f, cleaned, 'utf8');
  stripped++;
  console.log('✔ bỏ footer EXTERNAL MODULE trong', rel);
}
console.log('đã bỏ footer', stripped, 'file');
