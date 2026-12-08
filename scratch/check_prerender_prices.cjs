const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const pr = fs.readFileSync(path.join(rootDir, 'scripts/prerender.js'), 'utf8');
pr.split('\n').forEach((l, i) => {
  if (/390|490|690|790|600|450|550|750|950/i.test(l)) {
    console.log(`prerender.js L${i + 1}: ${l.trim().slice(0, 180)}`);
  }
});
