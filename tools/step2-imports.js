/**
 * Buoc 2: sinh import/export giua cac tep + khôi phuc JSX.
 *
 * Input : recovered/motion-src/src/**  (code webpack da concat, pham vi phang)
 * Output: project/src/motion + project/src/shared (ES modules, JSX, co import that)
 */
const fs = require('fs');
const path = require('path');
const { parser, traverse, generate, t } = require('./bst');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'recovered', 'motion-src', 'src');
const OUT = path.join(ROOT, 'project', 'src');

const three = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'recovered', 'three-exports.json'), 'utf8')));
const remotionExports = new Set(
  JSON.parse(fs.readFileSync(path.join(ROOT, 'recovered', 'remotion-exports.json'), 'utf8'))
);

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// --- 1. Index: ten -> tep khai bao ---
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

// --- 2. Parse moi file ---
const asts = new Map();
for (const f of files) {
  const rel = path.relative(SRC, f).replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  let ast;
  try {
    ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] });
  } catch (e) {
    console.log('PARSE FAIL', rel, '::', e.message.slice(0, 120));
    continue;
  }
  asts.set(rel, ast);
}
console.log('parse OK:', asts.size, '/', files.length);

// --- 3. Với mỗi file: tìm identifier free thuộc tep khác -> sinh import ---
const REMOTION_NS = new Set([
  'AbsoluteFill','Audio','Composition','Easing','Freeze','Internals','Sequence',
  'cancelRender','continueRender','delayRender','interpolate','js','random',
  'registerRoot','spring','staticFile','useCurrentFrame','useDelayRender',
  'useRemotionEnvironment','useVideoConfig',
]);

const REACT_NS = new Set([
  'createElement','Fragment','Suspense','createContext','useContext','useEffect',
  'useLayoutEffect','useMemo','useRef','useState','forwardRef','memo','useCallback','useReducer','useId',
]);

const THREE_NS = new Set([...three]);

for (const [rel, ast] of asts) {
  // các ten trong tep nay
  const own = new Set();
  for (const st of ast.program.body) {
    if (st.type === 'VariableDeclaration') for (const d of st.declarations) if (d.id.type === 'Identifier') own.add(d.id.name);
    else if (st.id && st.id.name) own.add(st.id.name);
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

  const fromApp = new Map(); // tep -> Set(ten)
  const fromThree = new Set();
  const fromRemotion = new Set();
  const fromReact = new Set();
  const fromR3f = new Set();

  for (const n of used) {
    const o = owner.get(n);
    if (o && o !== rel) {
      if (!fromApp.has(o)) fromApp.set(o, new Set());
      fromApp.get(o).add(n);
    } else if (!o && THREE_NS.has(n)) fromThree.add(n);
    else if (!o && REMOTION_NS.has(n)) fromRemotion.add(n);
    else if (!o && REACT_NS.has(n)) fromReact.add(n);
  }

  const imports = [];
  for (const [file, names] of fromApp) {
    let spec = path.relative(path.dirname(rel), file).replace(/\\/g, '/');
    if (!spec.startsWith('.')) spec = './' + spec;
    spec = spec.replace(/\.tsx?$/, '');
    imports.push(`import { ${[...names].sort().join(', ')} } from "${spec}";`);
  }
  if (fromReact.size) imports.push(`import { ${[...fromReact].sort().join(', ')} } from "react";`);
  if (fromRemotion.size) imports.push(`import { ${[...fromRemotion].sort().join(', ')} } from "remotion";`);
  if (fromThree.size) imports.push(`import { ${[...fromThree].sort().join(', ')} } from "three";`);

  ast.__imports = imports;
  ast.__usedThree = fromThree;
  ast.__usedRemotion = fromRemotion;
  ast.__usedReact = fromReact;
}

module.exports = { asts, owner, OUT, SRC, three, remotionExports };

if (require.main === module) {
  const s = require('fs').statSync;
  let n = 0;
  for (const [rel, ast] of asts) {
    if (ast.__imports.length) n++;
  }
  console.log('file co import:', n);
  const sample = [...asts.entries()].find(([r]) => r.includes('MaMauNgoai'));
  console.log(sample[1].__imports.join('\n'));
}
