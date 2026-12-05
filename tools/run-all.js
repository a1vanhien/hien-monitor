/**
 * Pipeline hoan chun:
 *   1. extract-remotion-src.js  -> tach file goc tu bundle (KHONG mutate)
 *   2. step7-undead.js          -> khoi phuc hang bi dead-code, bo footer webpack
 *   3. step8-types.js           -> them type annotation phu hop
 *   4. step3b.js                -> sinh ES module + JSX + import
 *   5. step5-exports.js         -> them `export` cho symbol dung
 *   6. step6-json.js            -> tach file .json inline
 *   7. step9-fixerrors.js       -> tu dong sua loi typecheck con lai
 */
const { execFileSync } = require('child_process');
const path = require('path');

const T = path.join(__dirname);
const steps = [
  'extract-remotion-src.js',
  'step7-undead.js',
  'step8-types.js',
  'step3b.js',
  'step5-exports.js',
  'step6-json.js',
  'step9-fixerrors.js',
];

for (const s of steps) {
  process.stdout.write(`\n>>> ${s}\n`);
  try {
    const out = execFileSync(process.execPath, [path.join(T, s)], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: 64 * 1024 * 1024,
    });
    process.stdout.write(out);
  } catch (e) {
    process.stdout.write((e.stdout || '') + (e.stderr || ''));
    console.error('✖ lỗi tại', s);
    process.exit(1);
  }
}
console.log('\n✔ pipeline hoàn tất');
