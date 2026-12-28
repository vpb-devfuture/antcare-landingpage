const fs = require('fs');
let app = fs.readFileSync('src/App.jsx', 'utf8');
const newRoutes = `
        <Route path="dich-vu/dong-hanh-kham-benh" element={<DongHanhKhamBenh />} />
        <Route path="dich-vu/dong-hanh-cham-benh" element={<DongHanhChamBenh />} />
        <Route path="dich-vu/dong-hanh-trai-nghiem" element={<DongHanhTraiNghiem />} />
        <Route path="kinh-nguyet/*" element={<Navigate to="/kien-thuc" replace />} />
        <Route path="son-tieu/*" element={<Navigate to="/kien-thuc" replace />} />
        <Route path="son-tieu" element={<Navigate to="/kien-thuc" replace />} />`;

if (!app.includes('element={<DongHanhKhamBenh />}')) {
  app = app.replace('<Route index element={<HomeNew />} />', '<Route index element={<HomeNew />} />' + newRoutes);
  fs.writeFileSync('src/App.jsx', app, 'utf8');
  console.log('Inserted 3 pillar routes into App.jsx');
} else {
  console.log('Routes already present');
}
