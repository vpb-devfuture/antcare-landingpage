const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const newsPath = path.join(rootDir, 'src/data/news.json');
const news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));

const matches = [];

news.list.forEach(a => {
  const content = a.content || '';
  const desc = a.description || '';
  const title = a.title || '';
  if (/390[.,]000|390k/i.test(content) || /390[.,]000|390k/i.test(desc) || /390[.,]000|390k/i.test(title)) {
    // Count occurrences in content
    const count = (content.match(/390[.,]000|390k/gi) || []).length;
    matches.push({ id: a.id, slug: a.slug, count });
  }
});

console.log(`Found ${matches.length} articles in news.json with 390k / 390.000`);
matches.slice(0, 30).forEach(m => console.log(`[ID ${m.id}] ${m.slug}: ${m.count} times`));

// Let's sample a few snippets from news.json to see how 390k is phrased
console.log('\n--- SAMPLE PHRASINGS ---');
const samplePhrases = new Set();
news.list.forEach(a => {
  const content = a.content || '';
  const regex = /([^.\n]{0,50}(?:390[.,]000|390k)[^.\n]{0,50})/gi;
  let match;
  while ((match = regex.exec(content)) !== null) {
    samplePhrases.add(match[1].trim());
    if (samplePhrases.size > 25) break;
  }
});
samplePhrases.forEach(p => console.log('Snippet:', p));
