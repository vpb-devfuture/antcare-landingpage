const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const news = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/news.json'), 'utf8'));

news.list.forEach(a => {
  if (a.id === 2 || a.id === 15) return;
  const txt = JSON.stringify(a);
  if (!/490[.,]000|690[.,]000|790[.,]000|890[.,]000|490k|490000/i.test(txt)) return;

  // Check if any match is near "nhà cửa", "gói lẻ", "sữa", "quần", "cốc", "trông người ốm"
  const lines = [a.title, a.description, a.excerpt, a.content, JSON.stringify(a.schema || {})].join('\n').split('\n');
  lines.forEach(l => {
    if (/490|690|790|890/i.test(l)) {
      if (/nhà cửa|gói lẻ|4 tiếng|sữa|quần|cốc|trông người ốm|bảo vệ|bệnh viện tim.*lượt/i.test(l)) {
        console.log(`[CAUTION ID ${a.id}] ${l.trim().slice(0, 200)}`);
      }
    }
  });
});
