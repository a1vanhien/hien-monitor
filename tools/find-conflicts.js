/**
 * Phat hien xung dot ten giua cac file:
 * webpack concat phai doi ten khi 2 file cung khai bao mot ten.
 * Ta phai biet chinh xac ten nao thuoc tep nao.
 */
const fs = require('fs');
const path = require('path');
const { parser, traverse } = require('./bst');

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
const files = walk(SRC).filter(f => /\.(ts|tsx)$/.test(f));

// ten khai bao o BAT KY scope
const byName = new Map(); // name -> Set(file)
const topLevel = new Map(); // name -> file
for (const f of files) {
  const rel = path.relative(SRC, f).replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  let ast;
  try { ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] }); } catch { continue; }
  const local = new Set();
  traverse(ast, {
    Scope(path2) {
      for (const n of Object.keys(path2.scope.bindings)) local.add(n);
    },
  });
  for (const n of local) {
    if (!byName.has(n)) byName.set(n, new Set());
    byName.get(n).add(rel);
  }
  // top-level
  for (const st of ast.program.body) {
    let names = [];
    if (st.type === 'VariableDeclaration') names = st.declarations.map(d => d.id.name);
    else if (st.id) names = [st.id.name];
    for (const n of names) if (!topLevel.has(n)) topLevel.set(n, rel);
  }
}

const conflicts = [...byName.entries()].filter(([, v]) => v.size > 1);
console.log('=== TEN XUNG DOT (nhieu file cung khai bao) ===');
console.log('so ten:', conflicts.length);
for (const [n, v] of conflicts) {
  const list = [...v];
  console.log(`  ${n}  ->  ${list.join('  |  ')}`);
}
fs.writeFileSync(
  path.join(ROOT, 'recovered', 'name-conflicts.json'),
  JSON.stringify(Object.fromEntries(conflicts.map(([n, v]) => [n, [...v]])), null, 2)
);
