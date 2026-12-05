const fs = require('fs');
const path = require('path');
const { parser, traverse, t } = require('./bst');
const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'recovered', 'motion-src', 'src');
const rel = 'motion/khung/BanVeKyThuat3D.tsx';
const code = fs.readFileSync(path.join(SRC, rel), 'utf8');
const ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] });

const own = new Set();
for (const st of ast.program.body) {
  if (t.isVariableDeclaration(st)) {
    for (const d of st.declarations) if (t.isIdentifier(d.id)) own.add(d.id.name);
  } else if (st.id && st.id.name) {
    own.add(st.id.name);
  }
}
console.log('own:', [...own]);

const used = new Set();
traverse(ast, {
  Identifier(p) {
    const n = p.node.name;
    if (own.has(n)) return;
    if (p.scope.hasBinding(n)) return;
    if (p.scope.hasGlobal(n)) return;
    used.add(n);
  },
});
console.log('used count:', used.size);
console.log('used co useKhungMotion?', used.has('useKhungMotion'));
console.log([...used].slice(0, 40).join(', '));
