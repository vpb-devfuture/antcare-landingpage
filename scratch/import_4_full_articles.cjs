const fs = require('fs');

const html = fs.readFileSync('scratch/user_4_articles_full.html', 'utf8');

const jsonLdMatch = html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);
if (!jsonLdMatch) throw new Error('No JSON-LD found');
const jsonLd = JSON.parse(jsonLdMatch[1]);
const graph = jsonLd['@graph'];
const org = graph.find(x => x['@type'] === 'Organization');

const configs = [
  {
    slug: 'dich-vu-dong-hanh-kham-benh',
    category: 'Đồng hành đi khám',
    group: 'dong-hanh-di-kham',
    image: '/images/tin-tuc/dich-vu-dong-hanh-kham-benh-la-gi.jpg',
  },
  {
    slug: 'noi-soi-gay-me-mot-minh',
    category: 'Đồng hành đi khám',
    group: 'dong-hanh-di-kham',
    image: '/images/dua-bo-me-di-kham-benh.jpg',
  },
  {
    slug: 'co-don-tuoi-gia-dong-hanh-trai-nghiem',
    category: 'Đồng hành trải nghiệm',
    group: 'dong-hanh-trai-nghiem',
    image: '/images/dong-hanh-trai-nghiem-cung-antcare.jpg',
  },
  {
    slug: 'lua-dao-nguoi-cao-tuoi-ky-nang-phong-tranh',
    category: 'Đồng hành trải nghiệm',
    group: 'dong-hanh-trai-nghiem',
    image: '/images/hay-de-antcare-di-cung-ban.jpg',
  }
];

const articleMatches = [...html.matchAll(/<article[^>]*>([\s\S]*?)<\/article>/g)];
if (articleMatches.length !== 4) {
  throw new Error(`Expected 4 articles, got ${articleMatches.length}`);
}

const newArticles = articleMatches.map((m, idx) => {
  const cfg = configs[idx];
  let content = m[1].trim();

  // Remove first <h2>...</h2> (NewsDetail renders title)
  const h2Match = content.match(/<h2[^>]*>([\s\S]*?)<\/h2>/);
  const title = h2Match ? h2Match[1].replace(/<[^>]+>/g, '').trim() : '';
  content = content.replace(/<h2[^>]*>[\s\S]*?<\/h2>\s*/, '');

  // Replace internal anchor links
  content = content
    .replace(/href="#dong-hanh-kham-benh"/g, 'href="/news/dich-vu-dong-hanh-kham-benh"')
    .replace(/href="#noi-soi-gay-me-mot-minh"/g, 'href="/news/noi-soi-gay-me-mot-minh"')
    .replace(/href="#co-don-tuoi-gia"/g, 'href="/news/co-don-tuoi-gia-dong-hanh-trai-nghiem"')
    .replace(/href="#lua-dao-nguoi-cao-tuoi"/g, 'href="/news/lua-dao-nguoi-cao-tuoi-ky-nang-phong-tranh"');

  // Move Từ khóa: to the bottom
  let keywords = '';
  const kwMatch = content.match(/<p class="meta">Từ khóa:\s*([\s\S]*?)<\/p>/i);
  if (kwMatch) {
    keywords = kwMatch[1].trim();
    content = content.replace(kwMatch[0], '').trim();
  }
  if (keywords) {
    content += `\n<p class="meta" style="margin-top:24px;padding-top:12px;border-top:1px dashed #e6dff2">🏷️ Từ khóa liên quan: ${keywords}</p>`;
  }

  const blogPosting = graph.find(x => x['@type'] === 'BlogPosting' && x['@id'].includes(cfg.slug));
  const faqPage = graph.find(x => x['@type'] === 'FAQPage' && x['@id'].includes(cfg.slug));

  const schemaGraph = [org];
  if (blogPosting) schemaGraph.push(blogPosting);
  if (faqPage) schemaGraph.push(faqPage);

  return {
    id: 381 + idx,
    slug: cfg.slug,
    title: blogPosting ? blogPosting.headline : title,
    description: blogPosting ? blogPosting.description : '',
    category: cfg.category,
    group: cfg.group,
    date: '2026-12-31',
    author: 'ANTCARE – Kiến chăm tổ',
    image: cfg.image,
    featured: false,
    content,
    schema: {
      '@context': 'https://schema.org',
      '@graph': schemaGraph
    }
  };
});

const data = JSON.parse(fs.readFileSync('src/data/news.json', 'utf8'));
const removeSlugs = configs.map(c => c.slug).concat(['noi-soi-gay-me-can-nguoi-di-kem']);
const filtered = (data.list || []).filter(item => !removeSlugs.includes(item.slug));
const updated = [...filtered, ...newArticles];
fs.writeFileSync('src/data/news.json', JSON.stringify({ ...data, list: updated }, null, 2), 'utf8');
console.log('Imported 4 full articles! Total in news.json:', updated.length);
