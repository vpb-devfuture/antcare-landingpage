const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const rawHtml = fs.readFileSync(path.join(__dirname, 'user_en_guides.html'), 'utf8');
const newsEnPath = path.join(rootDir, 'src/data/news.en.json');
const newsPath = path.join(rootDir, 'src/data/news.json');

const newsEn = JSON.parse(fs.readFileSync(newsEnPath, 'utf8'));
const news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));

// Parse JSON-LD
const ldMatch = rawHtml.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/i);
const ldGraph = JSON.parse(ldMatch[1])['@graph'];

const guidesConfig = [
  {
    id: 370,
    articleId: 'see-a-doctor-in-hanoi',
    slug: 'how-to-see-a-doctor-in-hanoi-as-a-foreigner',
    image: '/images/products/cham-soc-nguoi-cao-tuoi-ha-noi.jpg'
  },
  {
    id: 371,
    articleId: 'hospital-stay-patient-care',
    slug: 'hospital-stay-and-patient-care-in-vietnam-for-foreigners',
    image: '/images/products/cham-soc-nguoi-cao-tuoi-ha-noi.jpg'
  },
  {
    id: 372,
    articleId: 'hospital-escort-hanoi',
    slug: 'hospital-escort-and-medical-interpreter-in-hanoi',
    image: '/images/products/cham-soc-nguoi-cao-tuoi-ha-noi.jpg'
  }
];

guidesConfig.forEach(cfg => {
  const artRegex = new RegExp(`<article id="${cfg.articleId}">([\\s\\S]*?)<\\/article>`, 'i');
  const m = rawHtml.match(artRegex);
  if (!m) throw new Error(`Missing article ${cfg.articleId}`);

  let body = m[1].trim();
  // Remove leading <h2>...</h2> because NewsDetail renders h1 from title
  body = body.replace(/^<h2[^>]*>[\s\S]*?<\/h2>/i, '').trim();

  // Extract Keywords line and move to bottom
  let keywordsText = '';
  body = body.replace(/<p class="meta">Keywords:\s*([\s\S]*?)<\/p>/i, (_, kw) => {
    keywordsText = kw.trim();
    return '';
  }).trim();

  if (keywordsText) {
    const kwBlock = `\n<div class="article-keywords" style="margin-top: 32px; padding-top: 16px; border-top: 1px dashed #e6dff2; font-size: 0.85rem; color: #6b7280; line-height: 1.6;">\n  <strong>🏷️ Related keywords:</strong> ${keywordsText}\n</div>\n`;
    if (body.includes('<section class="sources"')) {
      const idx = body.indexOf('<section class="sources"');
      body = body.slice(0, idx) + kwBlock + '\n' + body.slice(idx);
    } else {
      body += kwBlock;
    }
  }

  const blogPosting = ldGraph.find(g => g['@type'] === 'BlogPosting' && g['@id'].includes(cfg.slug));
  const faqPage = ldGraph.find(g => g['@type'] === 'FAQPage' && g['@id'].includes(cfg.slug));

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [blogPosting, faqPage]
  };

  const item = {
    id: cfg.id,
    slug: cfg.slug,
    title: blogPosting.headline,
    description: blogPosting.description,
    category: 'Medical Escort',
    group: 'en-guides',
    date: '2026-12-17',
    author: 'ANTCARE Team',
    image: cfg.image,
    featured: false,
    content: body,
    schema
  };

  newsEn.list = newsEn.list.filter(a => a.id !== cfg.id && a.slug !== cfg.slug);
  newsEn.list.push(item);

  news.list = news.list.filter(a => a.id !== cfg.id && a.slug !== cfg.slug);
  news.list.push(item);
});

fs.writeFileSync(newsEnPath, JSON.stringify(newsEn, null, 2), 'utf8');
fs.writeFileSync(newsPath, JSON.stringify(news, null, 2), 'utf8');
console.log('Successfully added 3 English guides (IDs 370, 371, 372) to news.en.json and news.json!');

