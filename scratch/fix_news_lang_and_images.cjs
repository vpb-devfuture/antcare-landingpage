const fs = require('fs');
const path = require('path');

function isEnglishItem(item) {
  const schemaStr = item.schema ? JSON.stringify(item.schema) : '';
  return schemaStr.includes('"inLanguage":"en"') || /^[A-Za-z0-9\s:,\-\?\(\)'"&\.!\/]+$/.test(item.title || '');
}

function fixImage(item, isEn) {
  if (!item.image || !fs.existsSync(path.join('public', item.image.replace(/^\//, '')))) {
    return isEn
      ? '/images/tin-tuc/dich-vu-dong-hanh-kham-benh-la-gi.jpg'
      : '/images/dua-bo-me-di-kham-benh.jpg';
  }
  return item.image;
}

// 1. Fix src/data/news.json -> Vietnamese only
const viData = JSON.parse(fs.readFileSync('src/data/news.json', 'utf8'));
const viList = (viData.list || [])
  .filter(item => !isEnglishItem(item))
  .map(item => ({ ...item, image: fixImage(item, false) }));
fs.writeFileSync('src/data/news.json', JSON.stringify({ ...viData, list: viList }, null, 2), 'utf8');
console.log('Saved src/data/news.json:', viList.length, 'Vietnamese articles');

// 2. Fix src/data/news.en.json -> English only
const enData = JSON.parse(fs.readFileSync('src/data/news.en.json', 'utf8'));
const enList = (enData.list || [])
  .filter(item => isEnglishItem(item))
  .map(item => ({ ...item, image: fixImage(item, true) }));
fs.writeFileSync('src/data/news.en.json', JSON.stringify({ ...enData, list: enList }, null, 2), 'utf8');
console.log('Saved src/data/news.en.json:', enList.length, 'English articles');
