const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const eco = fs.readFileSync(path.join(rootDir, 'src/pages/ElderlyCareOrigin.jsx'), 'utf8');
console.log(eco.split('\n').slice(235, 265).join('\n'));
