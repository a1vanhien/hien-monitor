const fs = require('fs');
const path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'recovered', 'main.index.js'), 'utf8');
const names = process.argv.slice(2);
for (const n of names) {
  const re = new RegExp('^(?:async )?function ' + n + '\\(', 'm');
  const m = re.exec(s);
  if (!m) { console.log('### ' + n + ' NOT FOUND'); continue; }
  // print function body up to matching brace
  let i = s.indexOf('{', m.index);
  let depth = 0, j = i;
  for (; j < s.length; j++) {
    if (s[j] === '{') depth++;
    else if (s[j] === '}') { depth--; if (depth === 0) break; }
  }
  console.log('### ' + n + ' (line ' + (s.slice(0, m.index).split('\n').length) + ')');
  console.log(s.slice(m.index, j + 1).slice(0, 1400));
  console.log();
}
