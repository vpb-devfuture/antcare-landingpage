const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

// 1. UPDATE App.jsx
const appPath = path.join(rootDir, 'src/App.jsx');
let app = fs.readFileSync(appPath, 'utf8');
app = app.replace(/Medical Escort Service for Seniors in Hanoi – from 390,000 VND \| ANTCARE/g, 'Medical Escort Service for Seniors in Hanoi – from 490,000 VND | ANTCARE');
app = app.replace(/Dịch vụ đưa người cao tuổi đi khám tại Hà Nội – từ 390\.000đ \| ANTCARE/g, 'Dịch vụ đưa người cao tuổi đi khám tại Hà Nội – từ 490.000đ | ANTCARE');
app = app.replace(/From 390,000 VND\/visit\./g, 'From 490,000 VND/visit.');
app = app.replace(/Từ 390\.000đ\/lần\./g, 'Từ 490.000đ/lần.');
fs.writeFileSync(appPath, app, 'utf8');
console.log('Updated src/App.jsx');

// 2. UPDATE MedicalEscortService.jsx
const mesPath = path.join(rootDir, 'src/pages/MedicalEscortService.jsx');
let mes = fs.readFileSync(mesPath, 'utf8');
mes = mes.replace(/Medical Escort Service for Seniors in Hanoi – from 390,000 VND \| ANTCARE/g, 'Medical Escort Service for Seniors in Hanoi – from 490,000 VND | ANTCARE');
mes = mes.replace(/Dịch vụ đưa người cao tuổi đi khám tại Hà Nội – từ 390\.000đ \| ANTCARE/g, 'Dịch vụ đưa người cao tuổi đi khám tại Hà Nội – từ 490.000đ | ANTCARE');
mes = mes.replace(/From 390,000 VND\/visit\./g, 'From 490,000 VND/visit.');
mes = mes.replace(/Từ 390\.000đ\/lần\./g, 'Từ 490.000đ/lần.');
mes = mes.replace(/tr\('390\.000đ\/lần',\s*'390,000 VND\/visit'\)/g, "tr('490.000đ/lần', '490,000 VND/visit')");
mes = mes.replace(/(<td className="[^"]*text-right">)390\.000(<\/td>)/g, '$1490.000$2');
mes = mes.replace(/Giá từ 390\.000đ cho buổi khám dưới 3 giờ/g, 'Giá từ 490.000đ cho buổi khám dưới 3 giờ');
mes = mes.replace(/Prices start from 390,000 VND for visits up to 3 hours/g, 'Prices start from 490,000 VND for visits up to 3 hours');
fs.writeFileSync(mesPath, mes, 'utf8');
console.log('Updated src/pages/MedicalEscortService.jsx');

// 3. UPDATE LandingPage.jsx
const lpPath = path.join(rootDir, 'src/pages/LandingPage.jsx');
let lp = fs.readFileSync(lpPath, 'utf8');
// In desktop table: Khám bệnh (≤ 3 giờ) row has 390.000
lp = lp.replace(/(<td className="[^"]*text-right font-medium">)390\.000(<\/td>\s*<td className="[^"]*text-right font-bold text-earth-orange-bright bg-earth-orange-bright\/5">)390\.000(<\/td>)/g,
  '$1490.000$2490.000$3');
// In mobile group 2: Khám bệnh (≤ 3 giờ) has 390.000đ
lp = lp.replace(/(Khám bệnh \(≤ 3 giờ\)[\s\S]*?<span className="font-bold text-earth-orange-bright">)390\.000đ(<\/span>)/g,
  '$1490.000đ$2');
fs.writeFileSync(lpPath, lp, 'utf8');
console.log('Updated src/pages/LandingPage.jsx');

// 4. UPDATE AboutUs.jsx
const auPath = path.join(rootDir, 'src/pages/AboutUs.jsx');
let au = fs.readFileSync(auPath, 'utf8');
au = au.replace(/"price":\s*"390000"/g, '"price": "490000"');
au = au.replace(/từ 390\.000đ\/3 giờ/g, 'từ 490.000đ/3 giờ');
au = au.replace(/Từ 390\.000đ\/3 giờ/g, 'Từ 490.000đ/3 giờ');
fs.writeFileSync(auPath, au, 'utf8');
console.log('Updated src/pages/AboutUs.jsx');

// 5. UPDATE ElderlyCareOrigin.jsx
const ecoPath = path.join(rootDir, 'src/pages/ElderlyCareOrigin.jsx');
let eco = fs.readFileSync(ecoPath, 'utf8');
eco = eco.replace(/(Khám nhanh buổi sáng \(≤ 3 giờ\)[\s\S]*?<td className="[^"]*text-right font-bold text-\[#FD711A\]">)390\.000 \/ lần(<\/td>)/g,
  '$1490.000 / lần$2');
fs.writeFileSync(ecoPath, eco, 'utf8');
console.log('Updated src/pages/ElderlyCareOrigin.jsx');

// 6. UPDATE prerender.js
const prPath = path.join(rootDir, 'scripts/prerender.js');
let pr = fs.readFileSync(prPath, 'utf8');
pr = pr.replace(/Dịch vụ đưa người cao tuổi đi khám tại Hà Nội – từ 390\.000đ \| ANTCARE/g, 'Dịch vụ đưa người cao tuổi đi khám tại Hà Nội – từ 490.000đ | ANTCARE');
pr = pr.replace(/Từ 390\.000đ\/lần\./g, 'Từ 490.000đ/lần.');
pr = pr.replace(/Giá từ 390\.000đ cho buổi khám dưới 3 giờ/g, 'Giá từ 490.000đ cho buổi khám dưới 3 giờ');
pr = pr.replace(/Chỉ từ <span className="text-\[#FD711A\] font-bold text-lg">390\.000đ\/lần<\/span>/g, 'Chỉ từ <span className="text-[#FD711A] font-bold text-lg">490.000đ/lần</span>');
pr = pr.replace(/(Khám bệnh \(≤ 3 giờ\)<\/td><td class="[^"]*">3 giờ<\/td><td class="[^"]*">)390\.000(<\/td>)/g, '$1490.000$2');
pr = pr.replace(/390\.000đ \/ lần/g, '490.000đ / lần');
fs.writeFileSync(prPath, pr, 'utf8');
console.log('Updated scripts/prerender.js');

// 7. UPDATE input_cham_soc_ha_noi.html
const inputPath = path.join(rootDir, 'scripts/input_cham_soc_ha_noi.html');
if (fs.existsSync(inputPath)) {
  let inputHtml = fs.readFileSync(inputPath, 'utf8');
  inputHtml = inputHtml.replace(/390\.000đ/g, '490.000đ');
  inputHtml = inputHtml.replace(/390\.000/g, '490.000');
  inputHtml = inputHtml.replace(/"price":\s*"390000"/g, '"price": "490000"');
  fs.writeFileSync(inputPath, inputHtml, 'utf8');
  console.log('Updated scripts/input_cham_soc_ha_noi.html');
}

// 8. UPDATE mockResponses.json
const mrPath = path.join(rootDir, 'src/data/mockResponses.json');
let mr = fs.readFileSync(mrPath, 'utf8');
mr = mr.replace(/390\.000 VNĐ \/ 4 tiếng/g, '490.000 VNĐ / 3 tiếng');
fs.writeFileSync(mrPath, mr, 'utf8');
console.log('Updated src/data/mockResponses.json');

// 9. UPDATE news.json & news.en.json
const newsPath = path.join(rootDir, 'src/data/news.json');
const newsEnPath = path.join(rootDir, 'src/data/news.en.json');
const news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));
const newsEn = JSON.parse(fs.readFileSync(newsEnPath, 'utf8'));

function replacePriceVi(str) {
  if (!str) return str;
  let res = str;
  res = res.replace(/390\.000đ/g, '490.000đ');
  res = res.replace(/390\.000\s*VNĐ/g, '490.000 VNĐ');
  res = res.replace(/390\.000\s*đồng/g, '490.000 đồng');
  res = res.replace(/390k/g, '490k');
  res = res.replace(/(<td>|<td[^>]*>|<strong>)\s*390\.000\s*(<\/td>|<\/strong>)/g, '$1490.000$2');
  res = res.replace(/390\.000([–\-])790/g, '490.000$1790');
  res = res.replace(/từ\s+390\.000/gi, 'từ 490.000');
  return res;
}

function replacePriceEn(str) {
  if (!str) return str;
  let res = str;
  res = res.replace(/390[.,]000đ/g, '490.000đ');
  res = res.replace(/390[.,]000\s*VND/gi, '490,000 VND');
  res = res.replace(/390k/gi, '490k');
  res = res.replace(/(from\s+)390[.,]000/gi, '$1490,000');
  res = res.replace(/(<td>|<td[^>]*>|<strong>)\s*390[.,]000\s*(<\/td>|<\/strong>)/g, '$1490.000$2');
  res = res.replace(/390[.,]000([–\-])790/g, '490,000$1790');
  res = res.replace(/390\.000đ/g, '490.000đ');
  res = res.replace(/từ\s+390\.000/gi, 'từ 490.000');
  return res;
}

news.list.forEach(a => {
  a.title = replacePriceVi(a.title);
  a.description = replacePriceVi(a.description);
  a.content = replacePriceVi(a.content);
  if (a.schema) {
    let schemaStr = JSON.stringify(a.schema);
    schemaStr = replacePriceVi(schemaStr);
    schemaStr = schemaStr.replace(/"price":\s*"390000"/g, '"price": "490000"');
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
    schemaStr = schemaStr.replace(/"price":\s*"390000"/g, '"price": "490000"');
    a.schema = JSON.parse(schemaStr);
  }
});

fs.writeFileSync(newsPath, JSON.stringify(news, null, 2), 'utf8');
fs.writeFileSync(newsEnPath, JSON.stringify(newsEn, null, 2), 'utf8');
console.log('Updated src/data/news.json & src/data/news.en.json');

console.log('ALL PRICE UPDATES APPLIED SUCCESSFULLY!');
