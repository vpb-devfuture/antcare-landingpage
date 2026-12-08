const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const act = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/activities.json'), 'utf8'));
console.log('=== Activity #3 rest ===');
console.log(act[3].content.slice(3000));
