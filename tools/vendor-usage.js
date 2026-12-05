/**
 * Tim cac module vendor (r3f, three/examples, remotion/three) ma app source su dung,
 * va ghi ra mapping ten -> module de them import dung.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'recovered', 'motion-src', 'src');

// các ten vendor ma app can
const VENDOR = {
  '@react-three/fiber': ['useThree', 'useFrame', 'Canvas'],
  '@remotion/three': ['ThreeCanvas'],
  'three/examples/jsm/environments/RoomEnvironment.js': ['RoomEnvironment'],
  'three/examples/jsm/loaders/GLTFLoader.js': ['GLTFLoader'],
  'three/examples/jsm/objects/Reflector.js': ['Reflector'],
  'three/examples/jsm/geometries/RoundedBoxGeometry.js': ['RoundedBoxGeometry'],
  'three/examples/jsm/libs/meshopt_decoder.module.js': ['MeshoptDecoder'],
  'three/examples/jsm/utils/SkeletonUtils.js': ['clone'],
  'three/examples/jsm/utils/BufferGeometryUtils.js': ['mergeGeometries'],
};

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = walk(SRC).filter(f => /\.(ts|tsx)$/.test(f));
const used = new Map(); // ten -> Set(file)
for (const f of files) {
  const rel = path.relative(SRC, f).replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  for (const [mod, names] of Object.entries(VENDOR)) {
    for (const n of names) {
      const re = new RegExp('(^|[^\\w$.])' + n + '(\\s*[=(,;:.\\[]|$)', 'm');
      if (re.test(code)) {
        if (!used.has(n)) used.set(n, new Set());
        used.get(n).add(rel);
      }
    }
  }
}
for (const [n, v] of used) console.log(n, '->', [...v].join(', '));
console.log('\n--- mapping ---');
console.log(JSON.stringify(Object.fromEntries([...used].map(([n]) => [n, Object.entries(VENDOR).find(([, ns]) => ns.includes(n))[0]])), null, 2));
