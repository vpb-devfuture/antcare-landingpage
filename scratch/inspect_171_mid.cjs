const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const news = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/news.json'), 'utf8'));

const a171 = news.list.find(x => x.id === 171);
const start = a171.content.indexOf('<h2>Bảng giá đồng hành khám bệnh');
const end = a171.content.indexOf('<h2>Câu hỏi thường gặp');
console.log('=== ID 171 MIDDLE ===');
console.log(a171.content.slice(start, end));

const act = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/activities.json'), 'utf8'));
console.log('\n=== Activity #3 ===');
console.log(act[3].content.slice(0, 3000));
