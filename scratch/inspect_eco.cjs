const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const eco = fs.readFileSync(path.join(rootDir, 'src/pages/ElderlyCareOrigin.jsx'), 'utf8');
const lines = eco.split('\n');
lines.forEach((line, i) => {
  if (/390/i.test(line)) {
    console.log(`ElderlyCareOrigin.jsx line ${i + 1}: ${line}`);
  }
});
