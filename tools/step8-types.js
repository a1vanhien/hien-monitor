/**
 * Buoc 8: bo sung type annotation nho cho cac file khoi phuc.
 *
 * Bundle goc khong co type (TS transpile-only), nen khi tach ra ES module
 * thi TypeScript suy dien rat gay -> nhieu loi "thieu prop", "spread tuple".
 *
 * Sua:
 *  1. Param dang ObjectPattern khong co annotation -> them default `= undefined`
 *     (lam prop optional, dung type suy dien cua TS).
 *  2. Bien khoi tao tu ObjectExpression ma sau do gan property -> gan `: any`
 *     (vi du `const v = {...}; v.matNa = ...`).
 *  3. Bien lai voi kieu tuple -> ep `any`.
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

const files = walk(SRC).filter(f => /\.(ts|tsx)$/.test(f));
let totalFix = 0;

for (const f of files) {
  const rel = path.relative(SRC, f).replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  let ast;
  try {
    ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
  } catch (e) {
    console.log('PARSE FAIL', rel, e.message.slice(0, 80));
    continue;
  }
  let n = 0;

  // --- 1. moi tham so cua function chua co annotation -> `: any` ---
  // (bundle goc khong co type; gan any de moi prop deu hop le)
  // Identifier -> them `optional` de co the goi thieu tham so
  // ObjectPattern/ArrayPattern -> chi gan `: any` (TS khong cho optional o day)
  traverse(ast, {
    Function(p) {
      for (const param of p.node.params) {
        if (param.typeAnnotation) continue;
        if (t.isRestElement(param)) continue;
        if (t.isAssignmentPattern(param)) {
          // giu default, chi gan type cho ben trong
          if (param.left.typeAnnotation) continue;
          param.left.typeAnnotation = t.tsTypeAnnotation(t.tsAnyKeyword());
          n++;
          continue;
        }
        param.typeAnnotation = t.tsTypeAnnotation(t.tsAnyKeyword());
        if (t.isIdentifier(param)) param.optional = true;
        n++;
      }
    },
  });

  // --- 2. bien object literal duoc gan property -> `: any` ---
  traverse(ast, {
    Program(p) {
      // thu thap moi property assignment tren bien
      const assigned = new Map(); // ten bien -> Set(property)
      traverse(ast, {
        AssignmentExpression(q) {
          const left = q.node.left;
          if (!t.isMemberExpression(left)) return;
          if (!t.isIdentifier(left.object)) return;
          if (!t.isIdentifier(left.property)) return;
          if (!assigned.has(left.object.name)) assigned.set(left.object.name, new Set());
          assigned.get(left.object.name).add(left.property.name);
        },
      });

      traverse(ast, {
        VariableDeclarator(q) {
          const id = q.node.id;
          if (!t.isIdentifier(id)) return;
          if (!t.isObjectExpression(q.node.init)) return;
          if (q.node.id.typeAnnotation) return;
          const props = assigned.get(id.name);
          if (!props || props.size === 0) return;
          q.node.id = t.identifier(id.name);
          q.node.id.typeAnnotation = t.tsTypeAnnotation(t.tsAnyKeyword());
          n++;
        },
      });
    },
  });

  // --- 2b. Set rong -> kieu `Set<any>` (TS suy `Set<unknown>`) ---
  traverse(ast, {
    NewExpression(p) {
      if (!t.isIdentifier(p.node.callee, { name: 'Set' })) return;
      const decl = p.parentPath;
      if (!decl || !decl.isVariableDeclarator()) return;
      const id = decl.node.id;
      if (!t.isIdentifier(id) || id.typeAnnotation) return;
      id.typeAnnotation = t.tsTypeAnnotation(
        t.tsTypeReference(
          t.identifier('Set'),
          t.tsTypeParameterInstantiation([t.tsTypeReference(t.identifier('any'))])
        )
      );
      n++;
    },
  });

  // --- 2c. mang rong -> `any[]` (TS suy `never[]`) ---
  traverse(ast, {
    ArrayExpression(p) {
      if (p.node.elements.length) return;
      const decl = p.parentPath;
      if (!decl || !decl.isVariableDeclarator()) return;
      const id = decl.node.id;
      if (!t.isIdentifier(id) || id.typeAnnotation) return;
      id.typeAnnotation = t.tsTypeAnnotation(t.tsArrayType(t.tsAnyKeyword()));
      n++;
    },
  });

  // --- 3. bien duoc gan property (khong phai object literal) -> `: any` ---
  // vi du: `const m = o; m.material = ...` -> m phai la any
  traverse(ast, {
    Program(p) {
      const assigned = new Map();
      traverse(ast, {
        AssignmentExpression(q) {
          const left = q.node.left;
          if (!t.isMemberExpression(left)) return;
          if (!t.isIdentifier(left.object)) return;
          if (!t.isIdentifier(left.property)) return;
          if (!assigned.has(left.object.name)) assigned.set(left.object.name, new Set());
          assigned.get(left.object.name).add(left.property.name);
        },
        VariableDeclarator(q) {
          const id = q.node.id;
          if (!t.isIdentifier(id)) return;
          if (q.node.id.typeAnnotation) return;
          // q.node.init la identifier/CallExpression -> bien nay co the duoc gan property
          const init = q.node.init;
          if (!init) return;
          if (!t.isIdentifier(init) && !t.isCallExpression(init) && !t.isMemberExpression(init)) return;
          if (!assigned.has(id.name)) return;
          id.typeAnnotation = t.tsTypeAnnotation(t.tsAnyKeyword());
          n++;
        },
      });
    },
  });

  // --- 4. bien duoc gan property qua destructuring -> `: any` ---
  // vi du: `const { viTri, quay } = tuTheVatGhep(v, t)` -> bien sai type 'never'
  traverse(ast, {
    VariableDeclarator(p) {
      const id = p.node.id;
      if (!t.isObjectPattern(id)) return;
      if (id.typeAnnotation) return;
      const init = p.node.init;
      if (!init) return;
      if (!t.isCallExpression(init) && !t.isIdentifier(init) && !t.isMemberExpression(init)) return;
      id.typeAnnotation = t.tsTypeAnnotation(t.tsAnyKeyword());
      n++;
    },
  });

  // --- 5. mang rong -> `any[]` (TS suy `never[]` khi rong) ---
  traverse(ast, {
    VariableDeclarator(p) {
      const id = p.node.id;
      if (!t.isIdentifier(id)) return;
      if (id.typeAnnotation) return;
      const init = p.node.init;
      if (!t.isArrayExpression(init)) return;
      if (init.elements.length) return;
      id.typeAnnotation = t.tsTypeAnnotation(t.tsArrayType(t.tsAnyKeyword()));
      n++;
    },
  });

  // --- 6. `const [x, setX] = useState()` -> gan kieu `any[]` cho pattern ---
  // TS suy `undefined` -> moi thao tac tren state se bao loi
  traverse(ast, {
    VariableDeclarator(p) {
      const id = p.node.id;
      if (!t.isArrayPattern(id)) return;
      if (id.typeAnnotation) return;
      const init = p.node.init;
      if (!init) return;
      // chi xu ly khi init la goi useState
      let c = init;
      if (t.isCallExpression(c)) {
        let callee = c.callee;
        if (t.isSequenceExpression(callee)) {
          const last = callee.expressions[callee.expressions.length - 1];
          if (t.isMemberExpression(last)) callee = last;
        }
        let name = null;
        if (t.isIdentifier(callee)) name = callee.name;
        else if (t.isMemberExpression(callee) && t.isIdentifier(callee.property)) name = callee.property.name;
        if (name !== 'useState') return;
      } else if (!t.isIdentifier(init) && !t.isCallExpression(init)) {
        return;
      }
      id.typeAnnotation = t.tsTypeAnnotation(t.tsAnyKeyword());
      n++;
    },
  });

  if (!n) continue;
  fs.writeFileSync(f, generate(ast, { jsescOption: { minimal: true } }, code).code + '\n', 'utf8');
  totalFix += n;
  console.log('✔', rel, '->', n, 'fix type');
}
console.log('tổng', totalFix, 'fix');
