const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const mr = fs.readFileSync(path.join(rootDir, 'src/data/mockResponses.json'), 'utf8');
const lines = mr.split('\n');
console.log('--- mockResponses.json lines 315-405 ---');
console.log(lines.slice(315, 405).join('\n'));
