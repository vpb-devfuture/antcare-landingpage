const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

// Check AboutUsNew.jsx, Home.jsx, locales, App.jsx, MedicalEscortService.jsx
const filesToCheck = [
  'src/pages/AboutUsNew.jsx',
  'src/pages/Home.jsx',
  'src/locales/vi/translation.json',
  'src/locales/en/translation.json',
  'src/App.jsx'
];

filesToCheck.forEach(f => {
  const full = path.join(rootDir, f);
  if (!fs.existsSync(full)) return;
  const content = fs.readFileSync(full, 'utf8');
  console.log(`\n=== ${f} ===`);
  content.split('\n').forEach((line, idx) => {
    if (/490|690|790|600|390|450|550|750|950|đồng hành/i.test(line)) {
      console.log(`  L${idx + 1}: ${line.trim()}`);
    }
  });
});

// Inspect news.json specifically for medical escort pricing
const news = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/news.json'), 'utf8'));
console.log('\n=== news.json medical escort articles ===');
const escortSnippets = [];
news.list.forEach(a => {
  const txt = JSON.stringify(a);
  if (/490[.,]000|690[.,]000|790[.,]000|490k|690k|790k|490000/i.test(txt)) {
    // Print matching articles and snippets
    const matches = txt.match(/.{0,60}(?:490[.,]000|690[.,]000|790[.,]000|490k|690k|790k|490000).{0,60}/gi) || [];
    console.log(`[ID ${a.id}] ${a.slug} (${a.category}): ${matches.length} matches`);
    matches.slice(0, 6).forEach(m => console.log(`    -> ${m}`));
  }
});
