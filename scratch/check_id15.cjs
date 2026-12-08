const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const news = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/news.json'), 'utf8'));

const a15 = news.list.find(x => x.id === 15);
console.log('=== ID 15 table ===');
console.log(a15.content.slice(a15.content.indexOf('Bảng Chi Tiết'), a15.content.indexOf('Vì Sao Hàng Trăm')));
