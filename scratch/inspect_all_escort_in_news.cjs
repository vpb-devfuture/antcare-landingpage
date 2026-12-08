const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const news = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/news.json'), 'utf8'));

const escortArticles = [];
const nonEscortWithPrices = [];

news.list.forEach(a => {
  const txt = JSON.stringify(a);
  if (/490[.,]000|690[.,]000|790[.,]000|890[.,]000|490k|690k|790k|490000/i.test(txt)) {
    const isEscort = /đồng hành|đi khám|khám bệnh|kiến y tế/i.test(txt);
    if (isEscort) {
      escortArticles.push(a);
    } else {
      nonEscortWithPrices.push(a);
    }
  }
});

console.log(`Escort-related articles with 490/690/790/890: ${escortArticles.length}`);
console.log(`Non-escort articles with 490/690/790/890: ${nonEscortWithPrices.length}`);
nonEscortWithPrices.forEach(a => console.log(`  [Non-escort ID ${a.id}] ${a.slug}`));

console.log('\n--- Checking snippets inside Escort-related articles ---');
escortArticles.forEach(a => {
  const fields = ['title', 'description', 'excerpt', 'content'];
  let schemaStr = a.schema ? JSON.stringify(a.schema) : '';
  const allText = [a.title, a.description, a.excerpt, a.content, schemaStr].join('\n');
  const lines = allText.split('\n');
  lines.forEach(l => {
    if (/490[.,]000|690[.,]000|790[.,]000|890[.,]000|600[.,]000|490k|490000/i.test(l)) {
      // Print compact
      const matches = l.match(/.{0,45}(?:490[.,]000|690[.,]000|790[.,]000|890[.,]000|600[.,]000|490k|490000).{0,45}/gi) || [];
      matches.forEach(m => {
        if (!/sữa|hộp|tã|bỉm|quần|áo|trợ lý|nhà cửa|vu lan|gói.*990/i.test(m)) {
          console.log(`[ID ${a.id}] ${m.trim()}`);
        } else {
          console.log(`[ID ${a.id} - CHECK CAREFULLY] ${m.trim()}`);
        }
      });
    }
  });
});
