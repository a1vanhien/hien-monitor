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

// map tên -> file khai báo (trong app)
const owner = new Map();
const declRe = /^(?:export\s+)?(?:const|let|var|function|class|async function)\s+([A-Za-z_$][\w$]*)/gm;
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  let m;
  const seen = new Set();
  while ((m = declRe.exec(s))) {
    if (seen.has(m[1])) continue;
    seen.add(m[1]);
    if (!owner.has(m[1])) owner.set(m[1], path.relative(DIR, f).replace(/\\/g, '/'));
  }
}

// phân loại free identifier
const report = {};
for (const f of files) {
  const code = fs.readFileSync(f, 'utf8');
  let ast;
  try {
    ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript'] });
  } catch (e) { continue; }
  const local = new Set(Object.keys(ast.program.body.length ? {} : {}));
  const bound = new Set();
  traverse(ast, {
    Program(p) { for (const n of Object.keys(p.scope.bindings)) bound.add(n); },
  });
  const free = new Map();
  traverse(ast, {
    Identifier(p) {
      const n = p.node.name;
      if (bound.has(n)) return;
      if (p.scope.hasGlobal(n)) return;
      let kind = 'UNKNOWN';
      if (owner.has(n)) kind = 'APP';
      else if (three.has(n)) kind = 'THREE';
      else if (remotion.has(n)) kind = 'REMOTION';
      else if (/^(React|react|esm|ReactDOM|jsx|jsxs|THREE|r3f)$/.test(n)) kind = 'NS';
      else kind = 'GLOBAL?';
      free.set(n, kind);
    },
  });
  const c = {};
  for (const [n, k] of free) c[k] = (c[k] || 0) + 1;
  report[path.relative(DIR, f).replace(/\\/g, '/')] = c;
}
const tot = {};
for (const c of Object.values(report)) for (const [k, v] of Object.entries(c)) tot[k] = (tot[k] || 0) + v;
console.log('tổng phân loại:', tot);
// ẩn các global thật
const GLOBALS = new Set(['undefined','NaN','Infinity','Math','JSON','Object','Array','String','Number','Boolean','Symbol','Promise','Date','RegExp','Error','TypeError','RangeError','Map','Set','WeakMap','WeakSet','console','window','document','globalThis','process','fetch','URL','URLSearchParams','TextEncoder','TextDecoder','setTimeout','clearTimeout','setInterval','clearInterval','requestAnimationFrame','cancelAnimationFrame','parseInt','parseFloat','isNaN','isFinite','encodeURIComponent','decodeURIComponent','structuredClone','queueMicrotask','Intl','ArrayBuffer','Uint8Array','Int32Array','Float32Array','BigInt','Reflect','Proxy','WeakRef','FinalizationRegistry','localStorage','sessionStorage','navigator','location','history','alert','confirm','prompt','Blob','File','FileReader','FormData','Headers','Request','Response','AbortController','crypto','performance','atob','btoa','Buffer','__dirname','__filename','require','module','exports','global','Image','Audio','CustomEvent','EventTarget','Event','MouseEvent','KeyboardEvent','IntersectionObserver','MutationObserver','ResizeObserver','Worker','SharedWorker','Notification','WebSocket','EventSource','AbortSignal','DOMParser','XMLHttpRequest','WebGLRenderingContext','OffscreenCanvas','ImageData','ImageBitmap','Path2D','CanvasGradient','CanvasPattern','CanvasRenderingContext2D','CSS','SVGElement','HTMLElement','Element','Node','NodeList','HTMLCollection','HTMLVideoElement','HTMLAudioElement','HTMLCanvasElement','HTMLImageElement','HTMLInputElement','HTMLTextAreaElement','HTMLSelectElement','HTMLFormElement','MediaStream','MediaRecorder','SpeechSynthesis','SpeechSynthesisUtterance','WebGL2RenderingContext','IdleDeadline','MessageChannel','BroadcastChannel','SubtleCrypto','CryptoKey','TextEncoderStream','TextDecoderStream','CompressionStream','DecompressionStream','ReadableStream','WritableStream','TransformStream','ByteLengthQueuingStrategy','CountQueuingStrategy']);
const unknown = [];
for (const f of files) {
  const code = fs.readFileSync(f, 'utf8');
  let ast;
  try { ast = parser.parse(code, { sourceType: 'module', plugins: ['typescript'] }); } catch (e) { continue; }
  const bound = new Set();
  traverse(ast, { Program(p) { for (const n of Object.keys(p.scope.bindings)) bound.add(n); } });
  const u = new Set();
  traverse(ast, { Identifier(p) {
    const n = p.node.name;
    if (bound.has(n) || p.scope.hasGlobal(n)) return;
    if (owner.has(n) || three.has(n) || remotion.has(n)) return;
    if (GLOBALS.has(n)) return;
    u.add(n);
  } });
  if (u.size) unknown.push(path.relative(DIR, f).replace(/\\/g, '/') + ' :: ' + [...u].join(', '));
}
console.log('\n=== identifier chưa phân loại được (' + unknown.length + ' file) ===');
console.log(unknown.join('\n'));
