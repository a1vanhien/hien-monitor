/**
 * Chuyen React.createElement(...) -> JSX.
 * Babel plugin transform-react-jsx se lo phan bien dich.
 */
const fs = require('fs');
const path = require('path');
const { parser, traverse, generate, t } = require('./bst');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'recovered', 'motion-src', 'src');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

function main() {
  const files = walk(SRC).filter(f => /\.(ts|tsx)$/.test(f));
  let ok = 0, fail = 0;
  for (const f of files) {
    const rel = path.relative(SRC, f).replace(/\\/g, '/');
    const code = fs.readFileSync(f, 'utf8');
    let ast;
    try {
      ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
    } catch (e) { fail++; continue; }

    let changed = 0;
    traverse(ast, {
      CallExpression(p) {
        const c = p.node.callee;
        if (!t.isMemberExpression(c)) return;
        if (!t.isIdentifier(c.object, { name: 'React' })) return;
        if (!t.isIdentifier(c.property, { name: 'createElement' })) return;
        changed++;
      },
    });
    if (changed) ok++;
  }
  console.log('file co createElement:', ok, '| parse fail:', fail);
}

main();
