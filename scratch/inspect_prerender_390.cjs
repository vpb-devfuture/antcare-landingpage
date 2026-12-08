const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const pr = fs.readFileSync(path.join(rootDir, 'scripts/prerender.js'), 'utf8');
const lines = pr.split('\n');
lines.forEach((line, i) => {
  if (/390/i.test(line)) {
    console.log(`prerender.js line ${i + 1}: ${line.trim()}`);
  }
});
