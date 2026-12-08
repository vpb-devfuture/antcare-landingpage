const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

function replaceEscortPricingText(str) {
  if (typeof str !== 'string') return str;
  let s = str;

  // 1. Specific multi-hour math and ranges FIRST (before generic 490 -> 450)
  // ID 167: 790.000đ + 100.000đ = 890.000đ -> 950.000đ + 100.000đ = 1.050.000đ
  s = s.replace(/790\.000đ\s*\+\s*100\.000đ\s*=\s*890\.000đ/g, '950.000đ + 100.000đ = 1.050.000đ');

  // Ranges 490.000–690.000đ / 490.000đ–690.000đ (4-6 giờ) -> 550.000–750.000đ
  s = s.replace(/490\.000([–\-])690\.000đ/g, '550.000$1750.000đ');
  s = s.replace(/490\.000đ([–\-])690\.000đ/g, '550.000đ$1750.000đ');

  // 2. 4-hour patterns (490.000 -> 550.000)
  // e.g. "490.000đ/4 giờ", "490.000đ (4 giờ)", "490.000đ (≤4 giờ)", "490.000đ tối đa 4 giờ", "490.000đ dưới 4 giờ"
  s = s.replace(/490\.000đ(\s*(?:\/4\s*giờ|\((?:tối đa\s*)?(?:≤\s*)?4\s*(?:giờ|h)\)|tối đa 4 giờ|dưới 4 giờ))/gi, '550.000đ$1');
  // "Gói 4 giờ 490.000đ"
  s = s.replace(/(Gói\s*4\s*giờ[:\s]*)490\.000đ/gi, '$1550.000đ');
  // Table row single line: <tr><td>Tối đa 4 giờ</td><td><strong>490.000đ</strong></td> or <tr><td>Gói 4 giờ</td><td>4 giờ</td><td><strong>490.000đ</strong></td>
  s = s.replace(/(<tr>\s*<td>(?:Tối đa\s*|Gói\s*)?4\s*giờ<\/td>(?:\s*<td>[^<]*<\/td>)*\s*<td>(?:<strong>)?)490\.000đ((?:<\/strong>)?<\/td>)/gi, '$1550.000đ$2');
  // Multiline table row in ID 171: <tr>\n<td>4 giờ</td>\n<td>4 giờ</td>\n<td>490.000đ</td>
  s = s.replace(/(<td>4 giờ<\/td>\s*<td>4 giờ<\/td>\s*<td>)490\.000đ(<\/td>)/gi, '$1550.000đ$2');
  // Multiline example row in ID 171: <td>3,5–4 giờ</td>\n<td>4 giờ</td>\n<td>490.000đ</td>
  s = s.replace(/(<td>3,5–4 giờ<\/td>\s*<td>4 giờ<\/td>\s*<td>)490\.000đ(<\/td>)/gi, '$1550.000đ$2');

  // 3. 6-hour & 8-hour patterns (690.000 -> 750.000, 790.000 -> 950.000)
  s = s.replace(/690\.000đ/g, '750.000đ');
  s = s.replace(/690\.000/g, '750.000');
  s = s.replace(/690,000/g, '750,000');

  s = s.replace(/790\.000đ/g, '950.000đ');
  s = s.replace(/790\.000/g, '950.000');
  s = s.replace(/790,000/g, '950,000');

  // 4. Remaining 3-hour / base price 490.000 -> 450.000
  s = s.replace(/490\.000đ/g, '450.000đ');
  s = s.replace(/490\.000/g, '450.000');
  s = s.replace(/490,000/g, '450,000');
  s = s.replace(/490k/gi, '450k');
  s = s.replace(/"price":\s*"490000"/g, '"price": "450000"');

  return s;
}

function deepTransformArticle(obj) {
  if (typeof obj === 'string') return replaceEscortPricingText(obj);
  if (Array.isArray(obj)) return obj.map(deepTransformArticle);
  if (obj && typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      out[k] = deepTransformArticle(v);
    }
    return out;
  }
  return obj;
}

function processNewsFile(relPath) {
  const fullPath = path.join(rootDir, relPath);
  const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  let updatedCount = 0;

  data.list = data.list.map(article => {
    // Exclude non-escort articles that happen to have 490.000 / 690.000 (ID 2 = milk prices, ID 15 = Vu Lan Trợ lý sức khỏe)
    if (article.id === 2 || article.id === 15) {
      return article;
    }
    const str = JSON.stringify(article);
    if (!/490[.,]000|690[.,]000|790[.,]000|890[.,]000|490k|490000/i.test(str)) {
      return article;
    }
    // Safety check: confirm article is related to medical escort
    if (!/đồng hành|đi khám|khám bệnh|kiến y tế/i.test(str)) {
      console.log(`[SKIP non-escort in ${relPath}] ID ${article.id} (${article.slug})`);
      return article;
    }
    const transformed = deepTransformArticle(article);
    if (JSON.stringify(transformed) !== str) {
      updatedCount++;
    }
    return transformed;
  });

  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`${relPath}: updated ${updatedCount} escort articles.`);
}

processNewsFile('src/data/news.json');
processNewsFile('src/data/news.en.json');

// Also update scripts/input_cham_soc_ha_noi.html
const inputHtmlPath = path.join(rootDir, 'scripts/input_cham_soc_ha_noi.html');
if (fs.existsSync(inputHtmlPath)) {
  const orig = fs.readFileSync(inputHtmlPath, 'utf8');
  const updated = replaceEscortPricingText(orig);
  fs.writeFileSync(inputHtmlPath, updated, 'utf8');
  console.log('scripts/input_cham_soc_ha_noi.html: updated.');
}
