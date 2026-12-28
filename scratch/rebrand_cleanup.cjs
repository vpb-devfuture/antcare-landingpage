const fs = require('fs');

const UNDERWEAR_REGEX = /(kinh-nguyet|son-tieu|tieu-son|quan-lot|quan-kinh-nguyet|coc-nguyet-san|bang-ve-sinh|kegel|bim)/i;

function cleanVietnameseContent(str) {
  if (!str) return str;
  return str
    .replace(/390\.000đ/g, '450.000đ')
    .replace(/390\.000 đ/g, '450.000đ')
    .replace(/390k/gi, '450.000đ')
    .replace(/490\.000đ/g, '550.000đ')
    .replace(/690\.000đ/g, '650.000đ')
    .replace(/790\.000đ/g, '800.000đ')
    .replace(/750\.000đ/g, '650.000đ')
    .replace(/950\.000đ/g, '800.000đ')
    .replace(/Trợ lý Sức khỏe/gi, 'Đồng hành chăm bệnh')
    .replace(/An tâm Nhà cửa/gi, 'Đồng hành trải nghiệm')
    .replace(/Chuẩn quốc tế/gi, 'Chuyên nghiệp')
    .replace(/100% nhân sự y tế/gi, 'Nhân sự nền tảng điều dưỡng, sơ cứu');
}

// 1. Clean src/data/news.json
const viData = JSON.parse(fs.readFileSync('src/data/news.json', 'utf8'));
const cleanedViList = (viData.list || [])
  .filter(item => !UNDERWEAR_REGEX.test(item.slug || '') && !UNDERWEAR_REGEX.test(item.group || ''))
  .map(item => {
    const updated = {
      ...item,
      title: cleanVietnameseContent(item.title),
      description: cleanVietnameseContent(item.description),
      content: cleanVietnameseContent(item.content),
    };
    if (updated.schema) {
      updated.schema = JSON.parse(cleanVietnameseContent(JSON.stringify(updated.schema)));
    }
    return updated;
  });

let cleanedFeatured = viData.featured;
if (cleanedFeatured && (UNDERWEAR_REGEX.test(cleanedFeatured.slug || '') || UNDERWEAR_REGEX.test(cleanedFeatured.group || ''))) {
  cleanedFeatured = cleanedViList[cleanedViList.length - 1] || null;
}

fs.writeFileSync('src/data/news.json', JSON.stringify({ featured: cleanedFeatured, list: cleanedViList }, null, 2), 'utf8');
console.log('news.json cleaned:', cleanedViList.length, 'articles');

// 2. Clean src/data/news.en.json (keep only healthcare/Hanoi guides, update 3 hours -> 5 hours)
const enData = JSON.parse(fs.readFileSync('src/data/news.en.json', 'utf8'));
const cleanedEnList = (enData.list || [])
  .filter(item => !UNDERWEAR_REGEX.test(item.slug || '') && item.id >= 370)
  .map(item => {
    let str = JSON.stringify(item);
    str = str.replace(/US\$50 for up to 3 hours/g, 'US$50 for up to 5 hours');
    str = str.replace(/US\$50 \/ 3 hours/g, 'US$50 / 5 hours');
    str = str.replace(/for 3 hours/g, 'for 5 hours');
    str = str.replace(/and makes reusable period and incontinence underwear\./g, 'in Hanoi and Northern Vietnam.');
    return JSON.parse(str);
  });

const enFeatured = cleanedEnList.find(x => x.slug === 'hospital-stay-and-patient-care-in-vietnam-for-foreigners') || cleanedEnList[0];
fs.writeFileSync('src/data/news.en.json', JSON.stringify({ featured: enFeatured, list: cleanedEnList }, null, 2), 'utf8');
console.log('news.en.json cleaned:', cleanedEnList.length, 'articles');

// 3. Update EnglishLanding.jsx slogan
let enLanding = fs.readFileSync('src/pages/EnglishLanding.jsx', 'utf8');
if (!enLanding.includes('Someone by your side in Hanoi')) {
  enLanding = enLanding.replace(
    /Hospital Escort & Patient Care in Hanoi for Foreigners/g,
    'Hospital Escort & Patient Care in Hanoi for Foreigners'
  );
  enLanding = enLanding.replace(
    '"name": "ANTCARE",',
    '"name": "ANTCARE",\n        "slogan": "Someone by your side in Hanoi",'
  );
  fs.writeFileSync('src/pages/EnglishLanding.jsx', enLanding, 'utf8');
  console.log('Updated EnglishLanding.jsx slogan');
}
