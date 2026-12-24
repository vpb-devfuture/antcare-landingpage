const fs = require('fs');
const path = require('path');

for (const file of ['src/data/news.json', 'src/data/news.en.json']) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const list = data.list || [];
  let viCount = 0, enCount = 0;
  const missingImgs = new Map();
  const enItems = [];
  for (const item of list) {
    const schemaStr = item.schema ? JSON.stringify(item.schema) : '';
    const isEn = schemaStr.includes('"inLanguage":"en"') || /^[A-Za-z0-9\s:,\-\?\(\)'"&\.!\/]+$/.test(item.title || '');
    if (isEn) {
      enCount++;
      enItems.push({ id: item.id, slug: item.slug, title: item.title });
    } else {
      viCount++;
    }
    if (item.image) {
      const imgPath = path.join('public', item.image.replace(/^\//, ''));
      if (!fs.existsSync(imgPath)) {
        missingImgs.set(item.image, (missingImgs.get(item.image) || 0) + 1);
      }
    } else {
      missingImgs.set('(empty)', (missingImgs.get('(empty)') || 0) + 1);
    }
  }
  console.log(`\n=== ${file} ===`);
  console.log(`total: ${list.length}, vi: ${viCount}, en: ${enCount}`);
  console.log('EN items:', enItems);
  console.log('Missing images:', Object.fromEntries(missingImgs));
}
