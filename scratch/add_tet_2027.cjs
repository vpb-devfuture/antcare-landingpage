const fs = require('fs');

const html = fs.readFileSync('scratch/user_tet_2027.html', 'utf8');

// Extract JSON-LD
const jsonLdMatch = html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);
if (!jsonLdMatch) throw new Error('No JSON-LD found');

let jsonLdText = jsonLdMatch[1];
// Update pricing in JSON-LD
jsonLdText = jsonLdText
  .replace(/390\.000đ/g, '450.000đ')
  .replace(/490\.000đ/g, '550.000đ')
  .replace(/690\.000đ/g, '750.000đ')
  .replace(/790\.000đ/g, '950.000đ');

const jsonLd = JSON.parse(jsonLdText);
const graph = jsonLd['@graph'];

const org = graph.find(x => x['@type'] === 'Organization');

const slugs = [
  'kham-suc-khoe-cho-bo-me-truoc-tet',
  'bo-me-nam-vien-dip-tet',
  'con-o-xa-ve-tet-dua-bo-me-di-kham'
];

// Extract <article> blocks
const articleMatches = [...html.matchAll(/<article[^>]*>([\s\S]*?)<\/article>/g)];
if (articleMatches.length !== 3) {
  throw new Error(`Expected 3 articles, got ${articleMatches.length}`);
}

const newArticles = articleMatches.map((m, idx) => {
  const slug = slugs[idx];
  let content = m[1].trim();

  // Remove the first <h2>...</h2> since the NewsDetail page renders title
  const h2Match = content.match(/<h2[^>]*>([\s\S]*?)<\/h2>/);
  const title = h2Match ? h2Match[1].replace(/<[^>]+>/g, '').trim() : '';
  content = content.replace(/<h2[^>]*>[\s\S]*?<\/h2>\s*/, '');

  // Replace internal anchor links
  content = content
    .replace(/href="#kham-truoc-tet"/g, 'href="/news/kham-suc-khoe-cho-bo-me-truoc-tet"')
    .replace(/href="#bo-me-nam-vien-dip-tet"/g, 'href="/news/bo-me-nam-vien-dip-tet"')
    .replace(/href="#con-o-xa-ve-tet"/g, 'href="/news/con-o-xa-ve-tet-dua-bo-me-di-kham"');

  // Update pricing in content
  content = content
    .replace(/390\.000đ/g, '450.000đ')
    .replace(/490\.000đ/g, '550.000đ')
    .replace(/690\.000đ/g, '750.000đ')
    .replace(/790\.000đ/g, '950.000đ');

  // Move Từ khóa: to the bottom
  let keywords = '';
  const metaMatch = content.match(/<p class="meta">([\s\S]*?)<\/p>/);
  if (metaMatch) {
    const metaText = metaMatch[1];
    const kwMatch = metaText.match(/Từ khóa:\s*([^|<]+)/i);
    if (kwMatch) {
      keywords = kwMatch[1].trim();
    }
    // Remove Từ khóa from top meta
    const cleanedMeta = metaText
      .replace(/\|\s*Từ khóa:[^|<]+/i, '')
      .replace(/Từ khóa:[^|<]+\|\s*/i, '')
      .trim();
    content = content.replace(metaMatch[0], `<p class="meta">${cleanedMeta}</p>`);
  }

  if (keywords) {
    content += `\n<p class="meta" style="margin-top:24px;padding-top:12px;border-top:1px dashed #e6dff2">🏷️ Từ khóa liên quan: ${keywords}</p>`;
  }

  const blogPosting = graph.find(x => x['@type'] === 'BlogPosting' && x['@id'].includes(slug));
  const faqPage = graph.find(x => x['@type'] === 'FAQPage' && x['@id'].includes(slug));

  const schemaGraph = [org];
  if (blogPosting) schemaGraph.push(blogPosting);
  if (faqPage) schemaGraph.push(faqPage);

  return {
    id: 376 + idx,
    slug,
    title: blogPosting ? blogPosting.headline : title,
    description: blogPosting ? blogPosting.description : '',
    category: 'Đồng hành đi khám',
    group: 'dong-hanh-di-kham',
    date: '2026-12-24',
    author: 'ANTCARE – Kiến chăm tổ',
    image: '/images/products/cham-soc-nguoi-cao-tuoi-ha-noi.jpg',
    featured: false,
    content,
    schema: {
      '@context': 'https://schema.org',
      '@graph': schemaGraph
    }
  };
});

function updateNewsFile(filePath) {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const list = Array.isArray(data) ? data : data.list;
  const filtered = list.filter(item => !slugs.includes(item.slug));
  const updated = [...filtered, ...newArticles];
  const out = Array.isArray(data) ? updated : { ...data, list: updated };
  fs.writeFileSync(filePath, JSON.stringify(out, null, 2), 'utf8');
  console.log(`Updated ${filePath}: total ${updated.length} articles`);
}

updateNewsFile('src/data/news.json');
updateNewsFile('src/data/news.en.json');
