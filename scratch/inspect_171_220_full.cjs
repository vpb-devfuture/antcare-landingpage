const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const news = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/news.json'), 'utf8'));

const a171 = news.list.find(x => x.id === 171);
console.log('=== ID 171 BODY ===');
console.log(a171.content.slice(a171.content.indexOf('<article')));

const a220 = news.list.find(x => x.id === 220);
console.log('\n=== ID 220 BODY ===');
console.log(a220.content);
