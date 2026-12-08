const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const newsPath = path.join(rootDir, 'src/data/news.json');
const newsEnPath = path.join(rootDir, 'src/data/news.en.json');

const news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));
const newsEn = JSON.parse(fs.readFileSync(newsEnPath, 'utf8'));

let countVi = 0;
let countEn = 0;

function replacePriceVi(str) {
  if (!str) return str;
  let res = str;
  // Replace 390.000đ -> 490.000đ
  res = res.replace(/390\.000đ/g, () => { countVi++; return '490.000đ'; });
  res = res.replace(/390\.000\s*VNĐ/g, () => { countVi++; return '490.000 VNĐ'; });
  res = res.replace(/390\.000\s*đồng/g, () => { countVi++; return '490.000 đồng'; });
  res = res.replace(/390k/g, () => { countVi++; return '490k'; });
  // Table cells like <td>390.000</td> or <strong>390.000</strong>
  res = res.replace(/(<td>|<td[^>]*>|<strong>)\s*390\.000\s*(<\/td>|<\/strong>)/g, (m, p1, p2) => {
    countVi++;
    return `${p1}490.000${p2}`;
  });
  // Ranges like 390.000–790
  res = res.replace(/390\.000([–\-])790/g, (m, dash) => {
    countVi++;
    return `490.000${dash}790`;
  });
  // "từ 390.000" (without đ)
  res = res.replace(/từ\s+390\.000/gi, () => {
    countVi++;
    return 'từ 490.000';
  });
  return res;
}

function replacePriceEn(str) {
  if (!str) return str;
  let res = str;
  res = res.replace(/390[.,]000đ/g, () => { countEn++; return '490.000đ'; });
  res = res.replace(/390[.,]000\s*VND/gi, () => { countEn++; return '490,000 VND'; });
  res = res.replace(/390k/gi, () => { countEn++; return '490k'; });
  res = res.replace(/(from\s+)390[.,]000/gi, (m, p1) => { countEn++; return `${p1}490,000`; });
  res = res.replace(/(<td>|<td[^>]*>|<strong>)\s*390[.,]000\s*(<\/td>|<\/strong>)/g, (m, p1, p2) => {
    countEn++;
    return `${p1}490.000${p2}`;
  });
  res = res.replace(/390[.,]000([–\-])790/g, (m, dash) => {
    countEn++;
    return `490,000${dash}790`;
  });
  // Also Vietnamese phrasing if present in EN
  res = res.replace(/390\.000đ/g, () => { countEn++; return '490.000đ'; });
  res = res.replace(/từ\s+390\.000/gi, () => { countEn++; return 'từ 490.000'; });
  return res;
}

// Test on news.list
news.list.forEach(a => {
  a.title = replacePriceVi(a.title);
  a.description = replacePriceVi(a.description);
  a.content = replacePriceVi(a.content);
  if (a.schema) {
    let schemaStr = JSON.stringify(a.schema);
    schemaStr = replacePriceVi(schemaStr);
    schemaStr = schemaStr.replace(/"price":\s*"390000"/g, () => { countVi++; return '"price": "490000"'; });
    a.schema = JSON.parse(schemaStr);
  }
});

newsEn.list.forEach(a => {
  a.title = replacePriceEn(a.title);
  a.description = replacePriceEn(a.description);
  a.content = replacePriceEn(a.content);
  if (a.schema) {
    let schemaStr = JSON.stringify(a.schema);
    schemaStr = replacePriceEn(schemaStr);
    schemaStr = schemaStr.replace(/"price":\s*"390000"/g, () => { countEn++; return '"price": "490000"'; });
    a.schema = JSON.parse(schemaStr);
  }
});

console.log(`Replaced ${countVi} occurrences in news.json`);
console.log(`Replaced ${countEn} occurrences in news.en.json`);

// Check if any 390 remains
let remainingVi = 0;
news.list.forEach(a => {
  if (/390[.,]000|390k/i.test(a.content || '') || /390[.,]000|390k/i.test(a.description || '')) {
    remainingVi++;
    console.log(`Remaining in [ID ${a.id}]:`, (a.content.match(/[^.\n]{0,30}(?:390[.,]000|390k)[^.\n]{0,30}/gi) || []));
  }
});
console.log('Articles with remaining 390 in news.json:', remainingVi);
