const fs = require('fs');

// 1. Update src/App.jsx
let app = fs.readFileSync('src/App.jsx', 'utf8');

const imports = [
  "import HomeNew from './pages/HomeNew';",
  "import DongHanhKhamBenh from './pages/DongHanhKhamBenh';",
  "import DongHanhChamBenh from './pages/DongHanhChamBenh';",
  "import DongHanhTraiNghiem from './pages/DongHanhTraiNghiem';",
  "import AboutUsNew from './pages/AboutUsNew';"
];
for (const imp of imports) {
  if (!app.includes(imp)) {
    app = app.replace("import { BrowserRouter", imp + "\nimport { BrowserRouter");
  }
}

app = app.replace(/<Route path="\/" element=\{[^}]+\} \/>/, '<Route path="/" element={<HomeNew />} />');
app = app.replace(/<Route path="index" element=\{[^}]+\} \/>/, '');
app = app.replace(/<Route path="ve-chung-toi" element=\{[^}]+\} \/>/, '<Route path="ve-chung-toi" element={<AboutUsNew />} />');
app = app.replace(/<Route path="cham-soc-nguoi-cao-tuoi" element=\{[^}]+\} \/>/, '<Route path="cham-soc-nguoi-cao-tuoi" element={<Navigate to="/" replace />} />');
app = app.replace(/<Route path="quan-lot-tham-hut" element=\{[^}]+\} \/>/, '<Route path="quan-lot-tham-hut" element={<Navigate to="/" replace />} />');

const newRoutes = `
          <Route path="dich-vu/dong-hanh-kham-benh" element={<DongHanhKhamBenh />} />
          <Route path="dich-vu/dong-hanh-cham-benh" element={<DongHanhChamBenh />} />
          <Route path="dich-vu/dong-hanh-trai-nghiem" element={<DongHanhTraiNghiem />} />
          <Route path="kinh-nguyet/*" element={<Navigate to="/kien-thuc" replace />} />
          <Route path="son-tieu/*" element={<Navigate to="/kien-thuc" replace />} />
          <Route path="son-tieu" element={<Navigate to="/kien-thuc" replace />} />`;

if (!app.includes('dich-vu/dong-hanh-kham-benh')) {
  app = app.replace('<Route path="/" element={<HomeNew />} />', '<Route path="/" element={<HomeNew />} />' + newRoutes);
}

fs.writeFileSync('src/App.jsx', app, 'utf8');
console.log('Updated src/App.jsx');

// 2. Update index.html
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace(/<title>[^<]*<\/title>/, '<title>Dịch vụ đồng hành khám bệnh, chăm bệnh tại Hà Nội | ANTCARE – Kiến chăm tổ</title>');
html = html.replace(/<meta name="description"[^>]*>/, '<meta name="description" content="ANTCARE – Kiến chăm tổ: đồng hành khám bệnh, chăm người bệnh tại viện và tại nhà, trải nghiệm cho người cao tuổi. Hà Nội và miền Bắc. Gọi 0969 032 360.">');
html = html.replace(/<meta name="keywords"[^>]*>/g, '');
fs.writeFileSync('index.html', html, 'utf8');
console.log('Updated index.html');
