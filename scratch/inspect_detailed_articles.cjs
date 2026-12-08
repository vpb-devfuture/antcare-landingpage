const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const news = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/news.json'), 'utf8'));

// Inspect articles with multiple price matches or special calculations
const checkIds = [271, 253, 243, 232, 220, 172, 171, 170, 167, 163, 160, 151, 15];

checkIds.forEach(id => {
  const a = news.list.find(x => x.id === id);
  if (!a) return;
  console.log(`\n==================== ID ${id}: ${a.slug} ====================`);
  const content = a.content || '';
  const lines = content.split('\n');
  lines.forEach((l, i) => {
    if (/490|690|790|890|600|3 giờ|4 giờ|6 giờ|8 giờ|vượt giờ|phát sinh/i.test(l)) {
      if (!/lượt khám/i.test(l)) {
        console.log(`  L${i + 1}: ${l.trim()}`);
      }
    }
  });
});
