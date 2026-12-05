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

const declared = new Set();
const globals = new Set();
const perFile = new Map();

for (const f of files) {
  const code = fs.readFileSync(f, 'utf8');
  let ast;
  try {
    ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript'] });
  } catch (e) {
    console.log('PARSE FAIL', path.relative(DIR, f), e.message.slice(0, 100));
    continue;
  }
  const local = new Set();
  const refs = new Set();
  traverse(ast, {
    Program(p) {
      for (const n of Object.keys(p.scope.bindings)) local.add(n);
    },
    Identifier(p) {
      const n = p.node.name;
      if (!p.scope.hasBinding(n, true) && !p.scope.hasGlobal(n)) refs.add(n);
    },
  });
  for (const n of local) declared.add(n);
  perFile.set(path.relative(DIR, f).replace(/\\/g, '/'), { local, refs });
}

const three = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'recovered', 'three-exports.json'), 'utf8')));
const remotion = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'recovered', 'remotion-exports.json'), 'utf8')));

const allRefs = new Set();
for (const { refs } of perFile.values()) for (const r of refs) allRefs.add(r);

const unknown = [...allRefs].filter(n => !declared.has(n) && !three.has(n) && !remotion.has(n)).sort();
console.log('declared app names:', declared.size);
console.log('free refs:', allRefs.size);
console.log('unknown (chưa phân loại):', unknown.length);
console.log(unknown.join(', '));
