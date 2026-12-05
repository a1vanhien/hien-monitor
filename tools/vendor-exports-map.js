const fs = require('fs');
const path = require('path');
const V = path.join(__dirname, '..', 'recovered', 'motion-src', 'vendor');

const targets = [
  'useThree', 'useFrame', 'ThreeCanvas', 'RoomEnvironment', 'GLTFLoader',
  'Reflector', 'RoundedBoxGeometry', 'MeshoptDecoder', 'clone',
];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
for (const f of walk(V)) {
  const code = fs.readFileSync(f, 'utf8');
  const rel = path.relative(V, f).replace(/\\/g, '/');
  const found = targets.filter(t =>
    new RegExp('(^|[^\\w$])' + t + '(\\s*[=(,;]|$)', 'm').test(code) &&
    new RegExp('(export\\s*\\{[^}]*\\b' + t + '\\b|export\\s+(const|function|class)\\s+' + t + '\\b)').test(code)
  );
  if (found.length) console.log(rel, '=>', found.join(', '));
}
