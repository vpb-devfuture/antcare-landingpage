const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const news = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/news.json'), 'utf8'));

[171, 220, 167, 172, 170, 15].forEach(id => {
  const a = news.list.find(x => x.id === id);
  if (!a) return;
  console.log(`\n=== ID ${id}: ${a.slug} ===`);
  const content = a.content || '';
  content.split('\n').forEach((l, i) => {
    if (/[0-9]{3}\.000|giờ|tiếng|tiền|phí|gói/i.test(l) && /490|690|790|890|590|600|390/i.test(l)) {
      console.log(`L${i+1}: ${l.trim()}`);
    }
  });
});

// Check activities.json
const actPath = path.join(rootDir, 'src/data/activities.json');
if (fs.existsSync(actPath)) {
  const act = fs.readFileSync(actPath, 'utf8');
  console.log('\n=== activities.json ===');
  act.split('\n').forEach((l, i) => {
    if (/390|490|690|790|đồng hành/i.test(l)) {
      console.log(`L${i+1}: ${l.trim().slice(0, 200)}`);
    }
  });
}
