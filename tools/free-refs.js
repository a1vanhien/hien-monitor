/**
 * Phat hien identifier free (chua binding) trong 1 file.
 * Babel 8: scope.hasGlobal() tra true cho ca identifier chua resolve,
 * nen phai dung scope.getBinding() + danh sach global chuan.
 */
const fs = require('fs');
const path = require('path');
const { parser, traverse, t } = require('./bst');
const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'recovered', 'motion-src', 'src');
const GLOBALS = new Set(require('./globals.json'));

function freeIdents(ast) {
  const used = new Set();
  traverse(ast, {
    JSXIdentifier(p) {
      // ten component trong JSX: <Foo />, <Foo.Bar />
      const n = p.node.name;
      if (!n || !/^[A-Z]/.test(n)) return;
      if (p.scope.getBinding(n)) return;
      used.add(n);
    },
    JSXMemberExpression(p) {
      // <Foo.Bar /> -> can import Foo
      const o = p.node.object;
      if (!t.isJSXIdentifier(o)) return;
      const n = o.name;
      if (!/^[A-Z]/.test(n)) return;
      if (p.scope.getBinding(n)) return;
      used.add(n);
    },
    Identifier(p) {
      if (!p.isReferencedIdentifier()) return;
      const n = p.node.name;
      if (p.scope.getBinding(n)) return;
      if (GLOBALS.has(n)) return;
      used.add(n);
    },
  });
  return used;
}

if (require.main === module) {
  const rel = process.argv[2];
  const code = fs.readFileSync(path.join(SRC, rel), 'utf8');
  const ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
  const used = freeIdents(ast);
  console.log('free:', used.size);
  console.log([...used].join(', '));
}

module.exports = { freeIdents, GLOBALS };
