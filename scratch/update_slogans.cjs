const fs = require('fs');

// 1. LandingPage.jsx
let lp = fs.readFileSync('src/pages/LandingPage.jsx', 'utf8');
lp = lp.replace(/Nhẹ nhàng mỗi ngày, an tâm mọi lúc/g, 'Đồng hành cùng gia đình bạn mỗi ngày');
fs.writeFileSync('src/pages/LandingPage.jsx', lp, 'utf8');

// 2. translation.json
let tr = fs.readFileSync('src/locales/vi/translation.json', 'utf8');
tr = tr.replace(/Dịch vụ Chăm sóc sức khỏe/g, 'Dịch vụ Đồng hành');
fs.writeFileSync('src/locales/vi/translation.json', tr, 'utf8');

// 3. EnglishLanding.jsx
let en = fs.readFileSync('src/pages/EnglishLanding.jsx', 'utf8');
if (!en.includes('Someone by your side in Hanoi')) {
  en = en.replace('"name": "ANTCARE",', '"name": "ANTCARE",\n        "slogan": "Someone by your side in Hanoi",');
  en = en.replace(/ANTCARE\s*[–-]\s*HANOI/gi, 'ANTCARE – Someone by your side in Hanoi');
  fs.writeFileSync('src/pages/EnglishLanding.jsx', en, 'utf8');
}
console.log('Updated LandingPage.jsx, translation.json, EnglishLanding.jsx');
