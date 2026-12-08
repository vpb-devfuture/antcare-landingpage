const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const news = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/news.json'), 'utf8'));

[171, 220, 167].forEach(id => {
  const a = news.list.find(x => x.id === id);
  console.log(`\n=== ID ${id}: ${a.slug} ===`);
  console.log(a.content);
});

const act = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/activities.json'), 'utf8'));
console.log('\n=== activities.json matching prices ===');
act.forEach((a, idx) => {
  const s = JSON.stringify(a);
  if (/390|490|690|790|550|750|950|450/i.test(s)) {
    console.log(`Activity #${idx} (${a.slug}):`);
    const matches = s.match(/.{0,50}(?:390|490|690|790).{0,50}/gi) || [];
    matches.forEach(m => console.log('  ', m));
  }
});
