/**
 * Buoc 3 (v2): sinh import + khu namespace + chuyen createElement -> JSX.
 *
 * Input : recovered/motion-src/src/**   (code webpack concat, pham vi phang)
 * Output: project/src/**               (ES modules that, JSX, import dung)
 */
const fs = require('fs');
const path = require('path');
const { parser, traverse, generate, t } = require('./bst');
const { freeIdents, GLOBALS } = require('./free-refs');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'recovered', 'motion-src', 'src');
const OUT = path.join(ROOT, 'project', 'src');

const three = new Set(
  JSON.parse(fs.readFileSync(path.join(ROOT, 'recovered', 'three-exports.json'), 'utf8'))
);
const remotionExports = new Set(
  JSON.parse(fs.readFileSync(path.join(ROOT, 'recovered', 'remotion-exports.json'), 'utf8'))
);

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
  'useDebugValue', 'useImperativeHandle', 'useSyncExternalStore', 'useTransition',
]);

const NS_MODULE = { esm: 'remotion', react: 'react', React: 'react', THREE: 'three', three: 'three' };

// ten vendor -> module nguon (import that)
const VENDOR_MODULE = {
  ThreeCanvas: '@remotion/three',
  useThree: '@react-three/fiber',
  useFrame: '@react-three/fiber',
  Canvas: '@react-three/fiber',
  RoomEnvironment: 'three/examples/jsm/environments/RoomEnvironment.js',
  RoundedBoxGeometry: 'three/examples/jsm/geometries/RoundedBoxGeometry.js',
  Reflector: 'three/examples/jsm/objects/Reflector.js',
  GLTFLoader: 'three/examples/jsm/loaders/GLTFLoader.js',
  MeshoptDecoder: 'three/examples/jsm/libs/meshopt_decoder.module.js',
  clone: 'three/examples/jsm/utils/SkeletonUtils.js',
  mergeGeometries: 'three/examples/jsm/utils/BufferGeometryUtils.js',
  // roughjs: bundle goi `at.generator()` / `at.canvas(...)` / `at.svg(...)`
  // -> import default `rough` tu 'roughjs' roi doi ten bien sang `at`
  at: 'roughjs',
  rough: 'roughjs',
};

// bien can import default + doi ten
const VENDOR_DEFAULT_ALIAS = { at: 'rough' };

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// ---------- index: ten -> tep ----------
const files = walk(SRC).filter(f => /\.(ts|tsx)$/.test(f));
const owner = new Map();
const declRe = /^(?:export\s+)?(?:const|let|var|function|class|async function)\s+([A-Za-z_$][\w$]*)/gm;
for (const f of files) {
  const rel = path.relative(SRC, f).replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  let m;
  const seen = new Set();
  while ((m = declRe.exec(code))) {
    if (seen.has(m[1])) continue;
    seen.add(m[1]);
    if (!owner.has(m[1])) owner.set(m[1], rel);
  }
}

// ---------- helper ----------
function jsxFromCreateElement(ast) {
  let n = 0;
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
        else if (
          t.isMemberExpression(typeNode) &&
          t.isIdentifier(typeNode.object) &&
          t.isIdentifier(typeNode.property)
        )
          nameExpr = t.jsxMemberExpression(
            t.jsxIdentifier(typeNode.object.name),
            t.jsxIdentifier(typeNode.property.name)
          );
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
          : t.isJSXElement(ch) || t.isJSXFragment(ch) ? ch
          : t.jsxExpressionContainer(ch)
        );

        p.replaceWith(
          t.jsxElement(
            t.jsxOpeningElement(nameExpr, attributes, false),
            t.jsxClosingElement(nameExpr),
            jsxChildren
          )
        );
        n++;
      },
    },
  });
  return n;
}

function denamespace(ast) {
  // (0, ns.member)(args) -> member(args)
  const seqCalls = [];
  traverse(ast, {
    CallExpression(p) {
      const c = p.node.callee;
      if (!t.isSequenceExpression(c)) return;
      const last = c.expressions[c.expressions.length - 1];
      if (!t.isMemberExpression(last)) return;
      if (!t.isIdentifier(last.object)) return;
      if (!NS_MODULE[last.object.name]) return;
      seqCalls.push({ node: p.node, member: last.property.name });
    },
  });
  for (const s of seqCalls) s.node.callee = t.identifier(s.member);

  // ns.member -> member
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

  // <esm.X> -> <X>
  traverse(ast, {
    JSXMemberExpression(p) {
      const o = p.node.object;
      if (!t.isJSXIdentifier(o)) return;
      if (!NS_MODULE[o.name]) return;
      p.replaceWith(t.jsxIdentifier(p.node.property.name));
    },
  });
}

function main() {
  let total = 0, failed = 0;
  for (const f of files) {
    const rel = path.relative(SRC, f).replace(/\\/g, '/');
    const code = fs.readFileSync(f, 'utf8');
    let ast;
    try {
      ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
    } catch (e) {
      failed++;
      console.log('PARSE FAIL', rel, e.message.slice(0, 90));
      continue;
    }

    // QUAN TRONG: phai chuyen createElement -> JSX TRUOC khi khu namespace,
    // vi du `React.createElement(...)` se bi doi thanh `createElement(...)`.
    const nJsx = jsxFromCreateElement(ast);
    denamespace(ast);

    // identifier free sau khi khu namespace
    const free = freeIdents(ast);
    const fromApp = new Map();
    const vendor = { react: new Set(), remotion: new Set(), three: new Set() };
    const vendorExtra = new Map(); // module -> Set(names)
    for (const n of free) {
      const o = owner.get(n);
      if (o && o !== rel) {
        if (!fromApp.has(o)) fromApp.set(o, new Set());
        fromApp.get(o).add(n);
      } else if (!o && REMOTION_MEMBERS.has(n)) vendor.remotion.add(n);
      else if (!o && REACT_MEMBERS.has(n)) vendor.react.add(n);
      else if (!o && three.has(n)) vendor.three.add(n);
      else if (!o && VENDOR_MODULE[n]) {
        const m = VENDOR_MODULE[n];
        if (!vendorExtra.has(m)) vendorExtra.set(m, new Set());
        vendorExtra.get(m).add(n);
      }
    }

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
    for (const [mod, names] of vendorExtra) {
      const specs = [];
      for (const n of [...names].sort()) {
        const alias = VENDOR_DEFAULT_ALIAS[n];
        if (alias) {
          specs.push(t.importDefaultSpecifier(t.identifier(alias)));
          // doi ten bien trong code: at -> rough
          traverse(ast, {
            Identifier(p) {
              if (p.node.name === n && p.isReferencedIdentifier()) p.node.name = alias;
            },
          });
        } else {
          specs.push(t.importSpecifier(t.identifier(n), t.identifier(n)));
        }
      }
      importStmts.push(t.importDeclaration(specs, t.stringLiteral(mod)));
    }
    ast.program.body = [...importStmts, ...ast.program.body];

    const outPath = path.join(OUT, rel);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    const out = generate(ast, { jsescOption: { minimal: true } }, code).code;
    fs.writeFileSync(outPath, out + '\n', 'utf8');
    total++;
  }
  console.log('đã ghi', total, 'file (fail', failed, ')');
}

main();
