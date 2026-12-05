/**
 * Chuyen React.createElement(...) -> JSX va ghi import.
 * Viet ra project/src (ES modules that, JSX, dung import that).
 */
const fs = require('fs');
const path = require('path');
const { parser, traverse, generate, t } = require('./bst');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'recovered', 'motion-src', 'src');
const OUT = path.join(ROOT, 'project', 'src');

const three = new Set(
  JSON.parse(fs.readFileSync(path.join(ROOT, 'recovered', 'three-exports.json'), 'utf8'))
);

// namespace vendor -> module nguon
const NS_MODULE = {
  esm: 'remotion',
  react: 'react',
  React: 'react',
  THREE: 'three',
  three: 'three',
};
// thanh vien khong export tu remotion/react/three -> can import namespace
const REMOTION_MEMBERS = new Set([
  'AbsoluteFill', 'Audio', 'Composition', 'Easing', 'Freeze', 'Internals', 'Sequence',
  'cancelRender', 'continueRender', 'delayRender', 'interpolate', 'js', 'random',
  'registerRoot', 'spring', 'staticFile', 'useCurrentFrame', 'useDelayRender',
  'useRemotionEnvironment', 'useVideoConfig',
]);
const REACT_MEMBERS = new Set([
  'createElement', 'Fragment', 'Suspense', 'createContext', 'useContext', 'useEffect',
  'useLayoutEffect', 'useMemo', 'useRef', 'useState', 'forwardRef', 'memo', 'useCallback',
  'useReducer', 'useId', 'Children', 'cloneElement', 'isValidElement', 'startTransition',
]);

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// ---------- Index ten -> tep ----------
const files = walk(SRC).filter(f => /\.(ts|tsx)$/.test(f));
const owner = new Map();
const declRe = /^(?:export\s+)?(?:const|let|var|function|class|async function)\s+([A-Za-z_$][\w$]*)/gm;
for (const f of files) {
  const rel = path.relative(SRC, f).replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  let m; const seen = new Set();
  while ((m = declRe.exec(code))) {
    if (seen.has(m[1])) continue;
    seen.add(m[1]);
    if (!owner.has(m[1])) owner.set(m[1], rel);
  }
}

// ---------- Ham doi ten namespace -> import ----------
function nsMembersUsed(ast) {
  const used = new Map(); // ns -> Set(member)
  traverse(ast, {
    MemberExpression(p) {
      if (!t.isIdentifier(p.node.object)) return;
      const ns = p.node.object.name;
      if (!NS_MODULE[ns]) return;
      if (!t.isIdentifier(p.node.property)) return;
      if (!used.has(ns)) used.set(ns, new Set());
      used.get(ns).add(p.node.property.name);
    },
  });
  return used;
}

function toJsxName(name) {
  if (/^[a-z]/.test(name) && name.includes('-')) return null; // intrinsic khong hop le -> giu nguyen
  if (/^[a-z]/.test(name)) return null;
  return t.jsxIdentifier(name);
}

function convertCreateElement(ast) {
  let n = 0;
  traverse(ast, {
    CallExpression: {
      exit(p) {
        const c = p.node.callee;
        if (!t.isMemberExpression(c)) return;
        if (!t.isIdentifier(c.object, { name: 'React' })) return;
        if (!t.isIdentifier(c.property, { name: 'createElement' })) return;
        const args = p.node.arguments;
        if (args.length === 0) return;

        const typeNode = args[0];
        const propsNode = args[1];
        const children = args.slice(2);

        // type
        let nameExpr;
        if (t.isStringLiteral(typeNode)) {
          nameExpr = t.jsxIdentifier(typeNode.value);
        } else if (t.isIdentifier(typeNode)) {
          if (typeNode.name === 'Fragment') nameExpr = null; // <>
          else nameExpr = t.jsxIdentifier(typeNode.name);
        } else if (t.isMemberExpression(typeNode) && t.isIdentifier(typeNode.object) && t.isIdentifier(typeNode.property)) {
          nameExpr = t.jsxMemberExpression(
            t.jsxIdentifier(typeNode.object.name),
            t.jsxIdentifier(typeNode.property.name)
          );
        } else {
          return; // bien don -> giu nguyen
        }

        // props
        let attributes = [];
        if (propsNode && t.isObjectExpression(propsNode)) {
          for (const prop of propsNode.properties) {
            if (!t.isObjectProperty(prop)) continue;
            const key = prop.key;
            let k;
            if (t.isIdentifier(key)) k = t.jsxIdentifier(key.name);
            else if (t.isStringLiteral(key)) k = t.jsxIdentifier(key.value);
            else continue;
            let v = prop.value;
            // { a: "x" } -> a="x"
            if (t.isStringLiteral(v)) {
              attributes.push(t.jsxAttribute(k, t.stringLiteral(v.value)));
            } else {
              attributes.push(t.jsxAttribute(k, t.jsxExpressionContainer(v)));
            }
          }
        } else if (propsNode && !t.isNullLiteral(propsNode)) {
          return; // props khong phai object literal -> giu nguyen
        }

        // children
        const jsxChildren = [];
        for (const ch of children) {
          if (t.isStringLiteral(ch)) {
            jsxChildren.push(t.jsxText(ch.value));
          } else if (t.isJSXElement(ch) || t.isJSXFragment(ch)) {
            jsxChildren.push(ch);
          } else {
            jsxChildren.push(t.jsxExpressionContainer(ch));
          }
        }

        const el = nameExpr
          ? t.jsxElement(
              t.jsxOpeningElement(nameExpr, attributes, false),
              t.jsxClosingElement(nameExpr),
              jsxChildren
            )
          : t.jsxFragment(t.jsxOpeningFragment(), t.jsxClosingFragment(), jsxChildren);
        el.loc = p.node.loc;
        p.replaceWith(el);
        n++;
      },
    },
  });
  return n;
}

function main() {
  let total = 0, failed = 0;
  const report = [];

  for (const f of files) {
    const rel = path.relative(SRC, f).replace(/\\/g, '/');
    const code = fs.readFileSync(f, 'utf8');
    let ast;
    try {
      ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
    } catch (e) {
      failed++;
      report.push('FAIL ' + rel + ' :: ' + e.message.slice(0, 90));
      continue;
    }

    // 1) chay createElement -> JSX truoc (de phat hien namespace dung)
    const nJsx = convertCreateElement(ast);

    // 2) tim identifier free
    const own = new Set();
    for (const st of ast.program.body) {
      if (t.isVariableDeclaration(st)) {
        for (const d of st.declarations) if (t.isIdentifier(d.id)) own.add(d.id.name);
      } else if (st.id && st.id.name) {
        own.add(st.id.name);
      }
    }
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

    // 3) phan loai import
    const fromApp = new Map();
    const vendor = { react: new Set(), remotion: new Set(), three: new Set() };
    for (const n of used) {
      const o = owner.get(n);
      if (o && o !== rel) {
        if (!fromApp.has(o)) fromApp.set(o, new Set());
        fromApp.get(o).add(n);
      } else if (!o && three.has(n)) vendor.three.add(n);
      else if (!o && REMOTION_MEMBERS.has(n)) vendor.remotion.add(n);
      else if (!o && REACT_MEMBERS.has(n)) vendor.react.add(n);
    }

    // 4) namespace alias -> import named tuong ung
    const nsUsed = nsMembersUsed(ast);
    for (const [ns, members] of nsUsed) {
      const mod = NS_MODULE[ns];
      for (const mem of members) {
        if (mod === 'remotion' && REMOTION_MEMBERS.has(mem)) vendor.remotion.add(mem);
        else if (mod === 'react' && REACT_MEMBERS.has(mem)) vendor.react.add(mem);
        else if (mod === 'three' && three.has(mem)) vendor.three.add(mem);
      }
    }

    // 4b) namespace alias (esm/react/React/THREE) -> bien trong tep
    //     vi du: esm.useCurrentFrame() -> useCurrentFrame()
    const nsAliases = [];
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

    // 5) tao import statements
    const importStmts = [];
    for (const [file, names] of fromApp) {
      let spec = path.relative(path.dirname(rel), file).replace(/\\/g, '/');
      if (!spec.startsWith('.')) spec = './' + spec;
      spec = spec.replace(/\.(tsx?|jsx?)$/, '');
      importStmts.push(
        t.importDeclaration(
          [...names].sort().map(n => t.importSpecifier(t.identifier(n), t.identifier(n))),
          t.stringLiteral(spec)
        )
      );
    }
    for (const mod of ['react', 'remotion', 'three']) {
      const names = [...vendor[mod]].sort();
      if (!names.length) continue;
      importStmts.push(
        t.importDeclaration(
          names.map(n => t.importSpecifier(t.identifier(n), t.identifier(n))),
          t.stringLiteral(mod)
        )
      );
    }

    // 6) them import vao dau program
    ast.program.body = [...importStmts, ...ast.program.body];

    // 7) ghi file
    const outPath = path.join(OUT, rel);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    const out = generate(ast, { jsescOption: { minimal: true } }, code).code;
    fs.writeFileSync(outPath, out + '\n', 'utf8');
    total++;
    if (nJsx) report.push(rel + ' :: ' + nJsx + ' createElement -> JSX');
  }

  console.log('đã ghi', total, 'file (fail', failed, ')');
  fs.writeFileSync(path.join(ROOT, 'recovered', 'jsx-report.txt'), report.join('\n'));
}

main();
