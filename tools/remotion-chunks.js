const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, '..', 'app', 'resources', 'motion', 'bundle');

const files = fs.readdirSync(DIR).filter(f => f.endsWith('.js'));
for (const f of files) {
  const s = fs.readFileSync(path.join(DIR, f), 'utf8');
  const re = /;\/\/ (\.\/src\/[^\n]+)\n/g;
  const marks = [];
  let m;
  while ((m = re.exec(s))) marks.push(m[1]);
  const webpack = /__webpack_modules__/.test(s);
  console.log(
    f.padEnd(20),
    String(s.length).padStart(9),
    'webpack=' + (webpack ? 'Y' : 'N'),
    'srcMarkers=' + marks.length
  );
  if (marks.length && marks.length < 40) console.log('    ', marks.slice(0, 8).join(', '));
}
