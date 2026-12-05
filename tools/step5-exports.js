/**
 * Buoc 5: them `export` cho cac ten duoc dung o file khac.
 *
 * Bundle webpack noi scope phang nen khong co tu khoa export.
 * Ta dua lai: ten nao duoc tep khac import => them `export` o tep chu nua.
 */
const fs = require('fs');
const path = require('path');
const { parser, traverse, generate, t } = require('./bst');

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

  // 1) doc import tu moi file => biet ten nao can export
  const needExport = new Map(); // rel (khong extension) -> Set(names)
  const relNoExt = new Map(); // rel -> rel khong extension
  for (const f of files) {
    const rel = path.relative(PROJ, f).replace(/\\/g, '/');
    relNoExt.set(rel, rel.replace(/\.(tsx?|jsx?)$/, ''));
  }
  for (const f of files) {
    const rel = path.relative(PROJ, f).replace(/\\/g, '/');
    const code = fs.readFileSync(f, 'utf8');
    let ast;
    try { ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] }); } catch { continue; }
    for (const st of ast.program.body) {
      if (!t.isImportDeclaration(st)) continue;
      const spec = st.source.value;
      if (!spec.startsWith('.')) continue;
      let target = path.normalize(path.join(path.dirname(rel), spec)).replace(/\\/g, '/');
      target = target.replace(/\.(tsx?|jsx?)$/, '');
      for (const sp of st.specifiers) {
        if (t.isImportSpecifier(sp)) {
          const name = sp.imported.name;
          if (!needExport.has(target)) needExport.set(target, new Set());
          needExport.get(target).add(name);
        }
      }
    }
  }
  console.log('file can export:', needExport.size);

  // 2) them export keyword
  let changed = 0;
  for (const f of files) {
    const rel = path.relative(PROJ, f).replace(/\\/g, '/');
    const want = needExport.get(relNoExt.get(rel));
    if (!want || !want.size) continue;
    const code = fs.readFileSync(f, 'utf8');
    let ast;
    try { ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] }); } catch { continue; }

    let n = 0;
    const newBody = [];
    for (const st of ast.program.body) {
      if (t.isVariableDeclaration(st)) {
        const decls = st.declarations.filter(
          (d) => t.isIdentifier(d.id) && want.has(d.id.name) && !d.exported
        );
        if (decls.length && decls.length === st.declarations.length) {
          // tat ca declarator deu can export -> boc ca declaration
          newBody.push(t.exportNamedDeclaration(st, []));
          n += decls.length;
          continue;
        }
        if (decls.length) {
          // chi mot phan -> tach ra 2 declaration
          const keep = st.declarations.filter((d) => !decls.includes(d));
          const exp = t.exportNamedDeclaration(
            t.variableDeclaration(st.kind, decls),
            []
          );
          newBody.push(t.variableDeclaration(st.kind, keep));
          newBody.push(exp);
          n += decls.length;
          continue;
        }
      } else if (
        (t.isFunctionDeclaration(st) || t.isClassDeclaration(st)) &&
        st.id &&
        want.has(st.id.name)
      ) {
        const exp = t.exportNamedDeclaration(st, []);
        newBody.push(exp);
        n++;
        continue;
      }
      newBody.push(st);
    }
    ast.program.body = newBody;
    if (n) {
      const out = generate(ast, { jsescOption: { minimal: true } }, code).code;
      fs.writeFileSync(f, out + '\n', 'utf8');
      changed++;
    }
  }
  console.log('đã thêm export cho', changed, 'file');
}

main();
