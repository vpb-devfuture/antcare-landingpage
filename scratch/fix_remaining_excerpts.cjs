const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const newsPath = path.join(rootDir, 'src/data/news.json');
const newsEnPath = path.join(rootDir, 'src/data/news.en.json');

const news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));
const newsEn = JSON.parse(fs.readFileSync(newsEnPath, 'utf8'));

function deepReplaceVi(obj) {
  if (typeof obj === 'string') {
    let res = obj;
    res = res.replace(/390\.000đ/g, '490.000đ');
    res = res.replace(/390\.000\s*VNĐ/g, '490.000 VNĐ');
    res = res.replace(/390\.000\s*đồng/g, '490.000 đồng');
    res = res.replace(/390k/g, '490k');
    res = res.replace(/(<td>|<td[^>]*>|<strong>)\s*390\.000\s*(<\/td>|<\/strong>)/g, '$1490.000$2');
    res = res.replace(/390\.000([–\-])790/g, '490.000$1790');
    res = res.replace(/từ\s+390\.000/gi, 'từ 490.000');
    res = res.replace(/390\.000\s*(?:cho\s+)?(?:tối\s+đa\s+)?3\s*giờ/gi, '490.000đ cho tối đa 3 giờ');
    res = res.replace(/"price":\s*"390000"/g, '"price": "490000"');
    return res;
  }
  if (Array.isArray(obj)) {
    return obj.map(deepReplaceVi);
  }
  if (obj && typeof obj === 'object') {
    const newObj = {};
    for (const [k, v] of Object.entries(obj)) {
      newObj[k] = deepReplaceVi(v);
    }
    return newObj;
  }
  return obj;
}

function deepReplaceEn(obj) {
  if (typeof obj === 'string') {
    let res = obj;
    res = res.replace(/390[.,]000đ/g, '490.000đ');
    res = res.replace(/390[.,]000\s*VND/gi, '490,000 VND');
    res = res.replace(/390k/gi, '490k');
    res = res.replace(/(from\s+)390[.,]000/gi, '$1490,000');
    res = res.replace(/(<td>|<td[^>]*>|<strong>)\s*390[.,]000\s*(<\/td>|<\/strong>)/g, '$1490.000$2');
    res = res.replace(/390[.,]000([–\-])790/g, '490,000$1790');
    res = res.replace(/390\.000đ/g, '490.000đ');
    res = res.replace(/từ\s+390\.000/gi, 'từ 490.000');
    res = res.replace(/390\.000\s*(?:cho\s+)?(?:tối\s+đa\s+)?3\s*giờ/gi, '490.000đ cho tối đa 3 giờ');
    res = res.replace(/"price":\s*"390000"/g, '"price": "490000"');
    return res;
  }
  if (Array.isArray(obj)) {
    return obj.map(deepReplaceEn);
  }
  if (obj && typeof obj === 'object') {
    const newObj = {};
    for (const [k, v] of Object.entries(obj)) {
      newObj[k] = deepReplaceEn(v);
    }
    return newObj;
  }
  return obj;
}

const updatedNews = deepReplaceVi(news);
const updatedNewsEn = deepReplaceEn(newsEn);

fs.writeFileSync(newsPath, JSON.stringify(updatedNews, null, 2), 'utf8');
fs.writeFileSync(newsEnPath, JSON.stringify(updatedNewsEn, null, 2), 'utf8');

console.log('Successfully applied deep replacement across all news and news.en fields!');
