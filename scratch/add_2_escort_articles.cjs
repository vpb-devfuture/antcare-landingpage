const fs = require('fs');

function stripEscortPrices(str) {
  if (!str) return str;
  return str
    .replace(/Từ <strong>450\.000đ\/3 giờ<\/strong>\./gi, 'Liên hệ để được báo giá.')
    .replace(/từ 450\.000đ cho 3 giờ( và 550\.000đ cho 4 giờ)?/gi, 'liên hệ để được báo giá')
    .replace(/Từ 450\.000đ cho 3 giờ/gi, 'Liên hệ để được báo giá')
    .replace(/450\.000đ/g, 'Liên hệ báo giá')
    .replace(/550\.000đ/g, 'Liên hệ báo giá')
    .replace(/650\.000đ/g, 'Liên hệ báo giá')
    .replace(/800\.000đ/g, 'Liên hệ báo giá')
    .replace(/390\.000đ/g, 'Liên hệ báo giá')
    .replace(/490\.000đ/g, 'Liên hệ báo giá')
    .replace(/690\.000đ/g, 'Liên hệ báo giá')
    .replace(/790\.000đ/g, 'Liên hệ báo giá');
}

const newArticles = [
  {
    id: 379,
    slug: 'dich-vu-dong-hanh-kham-benh',
    title: 'Dịch vụ đồng hành khám bệnh (đưa người đi khám) là gì? Ai nên dùng, người đi kèm làm gì',
    description: 'Dịch vụ đồng hành khám bệnh là gì, ai nên dùng (người cao tuổi, người trẻ sống một mình, bố mẹ có con nhỏ), người đi kèm làm gì và lưu ý khi chọn đơn vị.',
    category: 'Đồng hành đi khám',
    group: 'dong-hanh-di-kham',
    date: '2026-12-29',
    author: 'ANTCARE – Kiến chăm tổ',
    image: '/images/tin-tuc/dich-vu-dong-hanh-kham-benh-la-gi.jpg',
    featured: false,
    content: `<div class="answer"><strong>Trả lời nhanh:</strong> Dịch vụ đồng hành khám bệnh, còn gọi là <strong>dịch vụ đưa người đi khám</strong> hay <strong>dẫn người đi khám</strong>, là dịch vụ thuê một người đi cùng bạn hoặc người thân đến bệnh viện. Người này đón tận nhà, lấy số, làm thủ tục, dẫn đi xét nghiệm, ngồi cùng khi gặp bác sĩ, ghi lại lời dặn và đưa về. Dịch vụ không còn chỉ dành cho người cao tuổi: <strong>người trẻ sống một mình</strong>, người cần <strong>nội soi gây mê</strong> hay làm thủ thuật, <strong>bố mẹ phải một mình đưa con nhỏ đi khám</strong>, con cái ở xa có bố mẹ cần tái khám đều đang dùng. Người đi kèm là <strong>hỗ trợ phi y tế</strong>: không được tiêm truyền, kê đơn hay làm thủ thuật.</div>

<h3>Ai nên dùng dịch vụ đồng hành khám bệnh?</h3>
<ul>
  <li><strong>Người cao tuổi:</strong> Con cái bận hoặc ở xa, cần người đưa bố mẹ đi khám, tái khám định kỳ.</li>
  <li><strong>Người trẻ sống một mình:</strong> Ốm cần đi khám, xét nghiệm, hoặc làm thủ thuật cần người đi kèm (nội soi gây mê).</li>
  <li><strong>Bố mẹ có con nhỏ:</strong> Hỗ trợ xếp hàng, lấy số, mang đồ, trông bé còn lại trong khu chờ (trẻ em vẫn cần bố mẹ/người giám hộ đi cùng).</li>
  <li><strong>Phụ nữ mang thai, người đi lại khó:</strong> Hỗ trợ di chuyển an toàn suốt buổi khám.</li>
</ul>

<h3>Người đồng hành làm gì và KHÔNG được làm gì?</h3>
<p><strong>Làm:</strong> Đón tận nhà, lấy số, làm thủ tục BHYT, dẫn đi xét nghiệm, ngồi cùng khi gặp bác sĩ, ghi lại lời dặn và gửi báo cáo cho gia đình qua Zalo.</p>
<p><strong>Không làm:</strong> Không tiêm, truyền dịch, thay băng, kê đơn hay làm bất kỳ thủ thuật y tế nào.</p>

<div class="cta">
  <h4>Cần người đưa bạn hoặc bố mẹ đi khám?</h4>
  <p>Kiến ANTCARE đón tận nhà, làm thủ tục, ghi lời dặn bác sĩ, đưa bạn về. Liên hệ để được tư vấn và báo giá.</p>
  <a class="btn" href="tel:0969032360">Gọi 0969 032 360</a>
  <a class="btn" href="https://zalo.me/0969032360">Nhắn Zalo</a>
</div>

<p>Bài liên quan: <a href="/news/noi-soi-gay-me-can-nguoi-di-kem">Nội soi gây mê một mình: có cần người đi kèm không?</a></p>
<p class="meta" style="margin-top:24px;padding-top:12px;border-top:1px dashed #e6dff2">🏷️ Từ khóa liên quan: dịch vụ đồng hành khám bệnh, dịch vụ đưa người đi khám, thuê người đưa đi khám bệnh, người đi khám cùng</p>`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          '@id': 'https://antcare.vn/news/dich-vu-dong-hanh-kham-benh/#article',
          mainEntityOfPage: 'https://antcare.vn/news/dich-vu-dong-hanh-kham-benh/',
          headline: 'Dịch vụ đồng hành khám bệnh (đưa người đi khám) là gì? Ai nên dùng, người đi kèm làm gì',
          inLanguage: 'vi',
          datePublished: '2026-12-29',
          dateModified: '2026-12-29'
        }
      ]
    }
  },
  {
    id: 380,
    slug: 'noi-soi-gay-me-can-nguoi-di-kem',
    title: 'Nội soi gây mê một mình: có cần người đi kèm không? Kinh nghiệm cho người trẻ sống một mình',
    description: 'Nội soi gây mê có cần người nhà đi cùng không? Vì sao không được tự lái xe về, người trẻ sống một mình chuẩn bị gì, và thuê người đi kèm thế nào.',
    category: 'Đồng hành đi khám',
    group: 'dong-hanh-di-kham',
    date: '2026-12-29',
    author: 'ANTCARE – Kiến chăm tổ',
    image: '/images/dua-bo-me-di-kham-benh.jpg',
    featured: false,
    content: `<div class="answer"><strong>Trả lời nhanh:</strong> Có. Khi nội soi dạ dày, đại tràng có <strong>gây mê hoặc dùng thuốc an thần</strong>, bạn nên có một người lớn đi cùng và <strong>không được tự lái xe về</strong>. Thuốc có thể làm chậm phản xạ, giảm khả năng phán đoán trong nhiều giờ sau, dù bạn cảm thấy đã tỉnh. Nếu bạn sống một mình và không nhờ được ai, hãy <strong>thuê người đồng hành</strong>: người này đi cùng bạn trước và sau thủ thuật, chờ đến khi bạn tỉnh hẳn và đưa bạn về nhà.</div>

<h3>Vì sao nội soi gây mê cần người đi kèm?</h3>
<ul>
  <li><strong>Phản xạ chậm, choáng, buồn ngủ:</strong> Không an toàn để tự lái xe máy, ô tô hoặc đi đường một mình.</li>
  <li><strong>Khó nhớ lời dặn:</strong> Ngay sau khi tỉnh, nhiều người không nhớ rõ bác sĩ dặn gì về kết quả và lịch hẹn.</li>
  <li><strong>Thủ tục nhiều bước:</strong> Làm hồ sơ, thanh toán, nhận kết quả và đưa về tận nhà an toàn.</li>
</ul>

<div class="cta">
  <h4>Sắp nội soi mà không có ai đi cùng?</h4>
  <p>Kiến ANTCARE đón bạn tận nhà, ở bên trước và sau thủ thuật, đưa bạn về an toàn. Liên hệ để được tư vấn và báo giá.</p>
  <a class="btn" href="tel:0969032360">Gọi 0969 032 360</a>
  <a class="btn" href="https://zalo.me/0969032360">Nhắn Zalo</a>
</div>

<p>Bài liên quan: <a href="/news/dich-vu-dong-hanh-kham-benh">Dịch vụ đồng hành khám bệnh là gì, ai nên dùng</a></p>
<p class="meta" style="margin-top:24px;padding-top:12px;border-top:1px dashed #e6dff2">🏷️ Từ khóa liên quan: nội soi gây mê có cần người đi kèm, dẫn người đi nội soi, sau nội soi có được lái xe không</p>`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          '@id': 'https://antcare.vn/news/noi-soi-gay-me-can-nguoi-di-kem/#article',
          mainEntityOfPage: 'https://antcare.vn/news/noi-soi-gay-me-can-nguoi-di-kem/',
          headline: 'Nội soi gây mê một mình: có cần người đi kèm không? Kinh nghiệm cho người trẻ sống một mình',
          inLanguage: 'vi',
          datePublished: '2026-12-29',
          dateModified: '2026-12-29'
        }
      ]
    }
  }
];

const data = JSON.parse(fs.readFileSync('src/data/news.json', 'utf8'));
const slugs = newArticles.map(a => a.slug);
const cleaned = (data.list || [])
  .filter(item => !slugs.includes(item.slug))
  .map(item => {
    if (item.group === 'dong-hanh-di-kham' || (item.slug && item.slug.includes('kham'))) {
      return {
        ...item,
        title: stripEscortPrices(item.title),
        description: stripEscortPrices(item.description),
        content: stripEscortPrices(item.content),
      };
    }
    return item;
  });

const updated = [...cleaned, ...newArticles];
fs.writeFileSync('src/data/news.json', JSON.stringify({ ...data, list: updated }, null, 2), 'utf8');
console.log('Updated news.json:', updated.length, 'articles (removed escort prices & added 2 new articles)');
