const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const newsPath = path.join(rootDir, 'src/data/news.json');
const news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));

console.log('--- Checking all news articles for 390 ---');
news.list.forEach(a => {
  const content = a.content || '';
  if (/390[.,]000|390k/i.test(content) || /390[.,]000|390k/i.test(a.description || '')) {
    // Print lines containing 390
    content.split('\n').forEach(line => {
      if (/390[.,]000|390k/i.test(line)) {
        // Check if line does NOT mention antcare / đồng hành / khám / đi khám / trợ lý / gói
        const isAntcare = /antcare|đồng hành|đi khám|khám|kiến|bác sĩ|buổi|báo cáo|bố mẹ|ông bà|hà nội|≤\s*3/i.test(line);
        if (!isAntcare) {
          console.log(`[Non-obvious] Article ID ${a.id} (${a.slug}): ${line.trim()}`);
        }
      }
    });
  }
});
