const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(
  path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle', 'bundle.js'),
  'utf8'
);
const names = ['ThreeCanvas', 'useThree', 'useFrame', 'RoomEnvironment', 'GLTFLoader', 'Reflector', 'RoundedBoxGeometry', 'MeshoptDecoder'];
for (const n of names) {
  const re = new RegExp('export\\s*\\{[^}]*\\b' + n + '\\b[^}]*\\}', 'g');
  const hits = [...s.matchAll(re)].map(m => m[0].slice(0, 200));
  console.log('===', n, '=> export hits:', hits.length);
  hits.slice(0, 4).forEach(h => console.log('   ', h.replace(/\s+/g, ' ')));
  // tìm định nghĩa
  const def = new RegExp('(function|const|class)\\s+' + n + '\\b', 'g');
  const defs = [...s.matchAll(def)].map(m => m.index);
  console.log('    def count:', defs.length);
}
