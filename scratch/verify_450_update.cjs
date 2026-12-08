const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const news = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/news.json'), 'utf8'));

// 1. Verify sample updated articles
[171, 220, 253, 167, 160, 151].forEach(id => {
  const a = news.list.find(x => x.id === id);
  console.log(`\n=== VERIFY ID ${id} (${a.slug}) ===`);
  const matches = JSON.stringify(a).match(/.{0,40}(?:450|550|750|950|1\.050|490|690|790|890).{0,40}/gi) || [];
  matches.slice(0, 12).forEach(m => console.log('  ', m));
});

// 2. Scan all src/ and scripts/ for any remaining 390/490/690/790 in escort contexts
const files = [
  'src/App.jsx',
  'src/pages/MedicalEscortService.jsx',
  'src/pages/LandingPage.jsx',
  'src/pages/AboutUs.jsx',
  'src/pages/ElderlyCareOrigin.jsx',
  'src/data/mockResponses.json',
  'scripts/prerender.js'
];

console.log('\n=== CHECKING OLD ESCORT PRICES IN CORE FILES ===');
files.forEach(f => {
  const content = fs.readFileSync(path.join(rootDir, f), 'utf8');
  content.split('\n').forEach((line, i) => {
    if (/390[.,]000|490[.,]000|690[.,]000|790[.,]000|490000|390000/i.test(line)) {
      console.log(`  [${f}:${i+1}] ${line.trim()}`);
    }
  });
});
