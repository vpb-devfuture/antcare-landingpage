const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const news = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/news.json'), 'utf8'));

const seenPatterns = new Set();
news.list.forEach(a => {
  if (a.id === 2 || a.id === 15) return;
  const txt = JSON.stringify(a);
  if (!/490[.,]000|690[.,]000|790[.,]000|890[.,]000|490k|690k|790k|490000/i.test(txt)) return;

  const lines = [a.title, a.description, a.excerpt, a.content, JSON.stringify(a.schema || {})].join('\n').split('\n');
  lines.forEach(l => {
    if (/490[.,]000|690[.,]000|790[.,]000|890[.,]000|490k|690k|790k|490000/i.test(l)) {
      console.log(`[ID ${a.id}] ${l.trim().slice(0, 220)}`);
    }
  });
});
