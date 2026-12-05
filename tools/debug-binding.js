const fs = require('fs');
const path = require('path');
const { parser, traverse } = require('./bst');

const file = process.argv[2];
const name = process.argv[3];
const code = fs.readFileSync(file, 'utf8');
const ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
const line = (n) => n.loc.start.line;
traverse(ast, {
  Identifier(p) {
    if (p.node.name !== name) return;
    if (!p.isReferencedIdentifier()) return;
    const b = p.scope.getBinding(name);
    console.log(
      'dòng', line(p.node),
      '| scope:', p.scope.path.type,
      '| có binding trong file:', !!b,
      '| binding scope:', b ? b.scope.path.type : '-',
      '| text:', p.parent.type
    );
  },
});
