/**
 * Buoc 4: don dep namespace vendor trong code app.
 *
 * Bundle dung dang:
 *    var esm   = __webpack_require__(6740);            // remotion
 *    var react = __webpack_require__(758);             // react
 *    var three_module_namespaceObject = {...}          // three
 *
 * App source goi: esm.useCurrentFrame(), (0,react.useMemo)(), React.createElement(...)
 * => chuyen ve import named + goi truc tiep: useCurrentFrame(), useMemo(), <div/>
 */
const fs = require('fs');
const path = require('path');
const { parser, traverse, generate, t } = require('./bst');

const ROOT = path.join(__dirname, '..');
const PROJ = path.join(ROOT, 'project', 'src');

const three = new Set(
  JSON.parse(fs.readFileSync(path.join(ROOT, 'recovered', 'three-exports.json'), 'utf8'))
);

// namespace -> module
const NS_MODULE = {
  esm: 'remotion',
  react: 'react',
  React: 'react',
  THREE: 'three',
  three: 'three',
};
const REMOTION_MEMBERS = new Set([
  'AbsoluteFill', 'Audio', 'Composition', 'Easing', 'Freeze', 'Internals', 'Sequence',
  'cancelRender', 'continueRender', 'delayRender', 'interpolate', 'js', 'random',
  'registerRoot', 'spring', 'staticFile', 'useCurrentFrame', 'useDelayRender',
  'useRemotionEnvironment', 'useVideoConfig',
]);
const REACT_MEMBERS = new Set([
  'createElement', 'Fragment', 'Suspense', 'createContext', 'useContext', 'useEffect',
  'useLayoutEffect', 'useMemo', 'useRef', 'useState', 'forwardRef', 'memo', 'useCallback',
  'useReducer', 'useId', 'Children', 'cloneElement', 'isValidElement',
]);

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
  let touched = 0;

  for (const f of files) {
    const rel = path.relative(PROJ, f).replace(/\\/g, '/');
    const code = fs.readFileSync(f, 'utf8');
    let ast;
    try {
      ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
    } catch (e) {
      console.log('FAIL', rel, e.message.slice(0, 80));
      continue;
    }

    // --- 1. React.createElement -> <div/> (neu con) ---
    let jsxCount = 0;
    traverse(ast, {
      CallExpression: {
        exit(p) {
          const c = p.node.callee;
          if (!t.isMemberExpression(c)) return;
          if (!t.isIdentifier(c.object, { name: 'React' })) return;
          if (!t.isIdentifier(c.property, { name: 'createElement' })) return;
          const args = p.node.arguments;
          if (!args.length) return;
          const typeNode = args[0];
          let nameExpr;
          if (t.isStringLiteral(typeNode)) nameExpr = t.jsxIdentifier(typeNode.value);
          else if (t.isIdentifier(typeNode)) nameExpr = t.jsxIdentifier(typeNode.name);
          else if (t.isMemberExpression(typeNode) && t.isIdentifier(typeNode.object) && t.isIdentifier(typeNode.property))
            nameExpr = t.jsxMemberExpression(t.jsxIdentifier(typeNode.object.name), t.jsxIdentifier(typeNode.property.name));
          else return;

          const propsNode = args[1];
          const attributes = [];
          if (propsNode && t.isObjectExpression(propsNode)) {
            for (const prop of propsNode.properties) {
              if (!t.isObjectProperty(prop)) continue;
              const key = prop.key;
              let k;
              if (t.isIdentifier(key)) k = t.jsxIdentifier(key.name);
              else if (t.isStringLiteral(key)) k = t.jsxIdentifier(key.value);
              else continue;
              const v = prop.value;
              attributes.push(
                t.isStringLiteral(v)
                  ? t.jsxAttribute(k, t.stringLiteral(v.value))
                  : t.jsxAttribute(k, t.jsxExpressionContainer(v))
              );
            }
          } else if (propsNode && !t.isNullLiteral(propsNode)) return;

          const jsxChildren = args.slice(2).map(ch =>
            t.isStringLiteral(ch) ? t.jsxText(ch.value)
            : (t.isJSXElement(ch) || t.isJSXFragment(ch)) ? ch
            : t.jsxExpressionContainer(ch)
          );

          p.replaceWith(
            t.jsxElement(t.jsxOpeningElement(nameExpr, attributes, false), t.jsxClosingElement(nameExpr), jsxChildren)
          );
          jsxCount++;
        },
      },
    });

    // --- 2. (0,ns.member)(args) -> member(args) ---
    const seqCalls = [];
    traverse(ast, {
      CallExpression(p) {
        const c = p.node.callee;
        if (!t.isSequenceExpression(c)) return;
        const last = c.expressions[c.expressions.length - 1];
        if (!t.isMemberExpression(last)) return;
        if (!t.isIdentifier(last.object)) return;
        if (!NS_MODULE[last.object.name]) return;
        seqCalls.push({ node: p.node, ns: last.object.name, member: last.property.name });
      },
    });
    for (const s of seqCalls) {
      s.node.callee = t.identifier(s.member);
    }

    // --- 3. ns.member(...) -> member(...) ---
    traverse(ast, {
      MemberExpression(p) {
        if (!t.isIdentifier(p.node.object)) return;
        const ns = p.node.object.name;
        if (!NS_MODULE[ns]) return;
        const mem = p.node.property.name;
        const mod = NS_MODULE[ns];
        const ok =
          (mod === 'remotion' && REMOTION_MEMBERS.has(mem)) ||
          (mod === 'react' && REACT_MEMBERS.has(mem)) ||
          (mod === 'three' && three.has(mem));
        if (!ok) return;
        p.replaceWith(t.identifier(mem));
      },
    });

    // --- 4. <esm.X> -> <X> ---
    traverse(ast, {
      JSXMemberExpression(p) {
        const o = p.node.object;
        if (!t.isJSXIdentifier(o)) return;
        const ns = o.name;
        if (!NS_MODULE[ns]) return;
        p.replaceWith(t.jsxIdentifier(p.node.property.name));
      },
    });

    // --- 5. React.Fragment -> Fragment, React.Suspense -> Suspense ---
    traverse(ast, {
      MemberExpression(p) {
        if (!t.isIdentifier(p.node.object, { name: 'React' })) return;
        if (!t.isIdentifier(p.node.property)) return;
        if (!REACT_MEMBERS.has(p.node.property.name)) return;
        p.replaceWith(t.identifier(p.node.property.name));
      },
    });

    // --- 6. React.xxx con lai -> giu nguyen (React.createElement da xu ly) ---

    // --- 7. cap nhat import: them cac ten da dung ---
    const usedVendor = { react: new Set(), remotion: new Set(), three: new Set() };
    const importDecls = ast.program.body.filter(s => t.isImportDeclaration(s));
    const alreadyImported = new Set();
    for (const d of importDecls) {
      if (!t.isStringLiteral(d.source)) continue;
      const src = d.source.value;
      if (src === 'react' || src === 'remotion' || src === 'three') {
        for (const sp of d.specifiers) {
          if (t.isImportSpecifier(sp)) alreadyImported.add(sp.local.name);
        }
      }
    }

    // quet lai identifier de biet module nao can import
    const bound = new Set();
    traverse(ast, { Program(p) { for (const n of Object.keys(p.scope.bindings)) bound.add(n); } });
    traverse(ast, {
      Identifier(p) {
        const n = p.node.name;
        if (bound.has(n)) return;
        if (p.scope.hasGlobal(n)) return;
        if (REACT_MEMBERS.has(n)) usedVendor.react.add(n);
        else if (REMOTION_MEMBERS.has(n)) usedVendor.remotion.add(n);
        else if (three.has(n)) usedVendor.three.add(n);
      },
    });

    // them import con thieu
    const add = [];
    for (const mod of ['react', 'remotion', 'three']) {
      const need = [...usedVendor[mod]].filter(n => !alreadyImported.has(n)).sort();
      if (!need.length) continue;
      add.push(
        t.importDeclaration(
          need.map(n => t.importSpecifier(t.identifier(n), t.identifier(n))),
          t.stringLiteral(mod)
        )
      );
    }
    if (add.length) ast.program.body = [...add, ...ast.program.body];

    if (jsxCount) touched++;
    const out = generate(ast, { jsescOption: { minimal: true } }, code).code;
    fs.writeFileSync(f, out + '\n', 'utf8');
  }

  console.log('đã xử lý', files.length, 'file;', touched, 'file có JSX mới');
}

main();
