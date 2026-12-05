const fs = require('fs');
const path = require('path');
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
const blob = files.map(f => fs.readFileSync(f, 'utf8')).join('\n');
// three.js symbols appear as bare identifiers e.g. Vector3, MeshStandardMaterial
const threeSyms = ['Vector3','MeshStandardMaterial','Mesh','Group','BoxGeometry','SphereGeometry','Color','AmbientLight','DirectionalLight','PointLight','CylinderGeometry','PlaneGeometry','TorusGeometry','MeshBasicMaterial','MeshPhysicalMaterial','MathUtils','Quaternion','Euler','Object3D','Scene','PerspectiveCamera','TextureLoader','SRGBColorSpace','ACESFilmicToneMapping','PCFSoftShadowMap','DoubleSide','AdditiveBlending','CatmullRomCurve3','Shape','ExtrudeGeometry','TubeGeometry','BufferGeometry','Float32BufferAttribute','CapsuleGeometry','ConeGeometry','RingGeometry','TetrahedronGeometry','IcosahedronGeometry','Line','LineBasicMaterial','Fog','HemisphereLight','RectAreaLight','SpotLight','FogExp2','DataTexture','CanvasTexture','RepeatWrapping','LinearFilter','NearestFilter','PCFSoftShadowMap','VSMShadowMap','TorusKnotGeometry','LatheGeometry','EdgesGeometry','WireframeGeometry','ShapeGeometry','CircleGeometry','Triangle'];
const found = threeSyms.filter(s => new RegExp('\\b' + s + '\\b').test(blob));
console.log('three symbols found:', found.join(', '));
// other namespace-looking
console.log('\n--- esm usage ---');
console.log([...new Set([...blob.matchAll(/\besm\.([A-Za-z_$][\w$]*)/g)].map(m=>m[1]))].join(', '));
// React namespace
console.log('\n--- React usage ---');
console.log([...new Set([...blob.matchAll(/\bReact\.([A-Za-z_$][\w$]*)/g)].map(m=>m[1]))].join(', '));
