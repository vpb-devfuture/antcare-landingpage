const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

const mes = fs.readFileSync(path.join(rootDir, 'src/pages/MedicalEscortService.jsx'), 'utf8');
console.log('--- MedicalEscortService.jsx (lines 515-560) ---');
console.log(mes.split('\n').slice(515, 560).join('\n'));

const lp = fs.readFileSync(path.join(rootDir, 'src/pages/LandingPage.jsx'), 'utf8');
console.log('\n--- LandingPage.jsx (lines 725-755) ---');
console.log(lp.split('\n').slice(725, 755).join('\n'));
