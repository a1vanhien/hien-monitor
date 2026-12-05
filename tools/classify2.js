const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const DIR = path.join(__dirname, '..', 'recovered', 'motion-src', 'src');
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
const files = walk(DIR).filter(f => /\.(ts|tsx)$/.test(f));

const three = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'recovered', 'three-exports.json'), 'utf8')));
const remotion = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'recovered', 'remotion-exports.json'), 'utf8')));

const owner = new Map();
const declRe = /^(?:export\s+)?(?:const|let|var|function|class|async function)\s+([A-Za-z_$][\w$]*)/gm;
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  let m; const seen = new Set();
  while ((m = declRe.exec(s))) {
    if (seen.has(m[1])) continue;
    seen.add(m[1]);
    if (!owner.has(m[1])) owner.set(m[1], path.relative(DIR, f).replace(/\\/g, '/'));
  }
}

const GLOBALS = new Set(require('./globals.json'));
const counts = new Map();
for (const f of files) {
  const code = fs.readFileSync(f, 'utf8');
  let ast;
  try { ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript'] }); } catch (e) { continue; }
  const bound = new Set();
  traverse(ast, { Program(p) { for (const n of Object.keys(p.scope.bindings)) bound.add(n); } });
  traverse(ast, { Identifier(p) {
    const n = p.node.name;
    if (bound.has(n) || p.scope.hasGlobal(n)) return;
    if (owner.has(n) || three.has(n) || remotion.has(n) || GLOBALS.has(n)) return;
    counts.set(n, (counts.get(n) || 0) + 1);
  } });
}
const list = [...counts.entries()].sort((a, b) => b[1] - a[1]);
console.log('chưa phân loại:', list.length);
console.log(list.map(([n, c]) => n + '(' + c + ')').join(' '));
