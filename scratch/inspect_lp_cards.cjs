const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const lp = fs.readFileSync(path.join(rootDir, 'src/pages/LandingPage.jsx'), 'utf8');
console.log('--- LandingPage.jsx lines 790-860 ---');
console.log(lp.split('\n').slice(790, 860).join('\n'));
