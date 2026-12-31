const fs = require('fs');

const newArticles = [
  {
    id: 381,
    slug: 'dich-vu-dong-hanh-kham-benh',
    title: 'Dịch vụ đồng hành khám bệnh (đưa người đi khám) tại Hà Nội: khi bạn không thể, hoặc không nên, đi khám một mình',
    description: 'Dịch vụ đồng hành khám bệnh, đưa người đi khám tại Hà Nội cho bố mẹ, người trẻ sống một mình, người nội soi gây mê. Người đi kèm làm gì và lưu ý khi chọn.',
    category: 'Đồng hành đi khám',
    group: 'dong-hanh-di-kham',
    date: '2026-12-31',
    author: 'ANTCARE – Kiến chăm tổ',
    image: '/images/tin-tuc/dich-vu-dong-hanh-kham-benh-la-gi.jpg',
    featured: false,
    content: `<div class="answer"><strong>Trả lời nhanh:</strong> Dịch vụ đồng hành khám bệnh, còn gọi là <strong>dịch vụ đưa người đi khám</strong> hay <strong>dẫn người đi khám</strong>, là dịch vụ có một người đi cùng bạn hoặc người thân trong suốt buổi khám. Người đó đón tận nhà, lấy số, làm thủ tục, dẫn đi xét nghiệm, chờ cùng, ngồi cạnh khi gặp bác sĩ, ghi lại lời dặn và đưa về. Dịch vụ không chỉ dành cho người cao tuổi: <strong>người trẻ sống một mình</strong> khi ốm, người cần <strong>nội soi dạ dày, nội soi đại tràng gây mê</strong>, bố mẹ phải một mình đưa con nhỏ đi khám, người ở tỉnh lên Hà Nội khám đều đang dùng. Đây là <strong>hỗ trợ phi y tế</strong>: người đi kèm không tiêm truyền, không kê đơn, không làm thủ thuật.</div>
<h3>Ai nên dùng dịch vụ đồng hành khám bệnh?</h3>
<ul>
  <li><strong>Bố mẹ, ông bà:</strong> Con bận hoặc ở xa; bố mẹ ngại đi một mình, quên lời dặn, lạc giữa các khoa.</li>
  <li><strong>Người trẻ sống một mình:</strong> Ốm sốt không ai đưa đi, mệt khi phải tự xếp hàng, chờ kết quả.</li>
  <li><strong>Người cần nội soi dạ dày, nội soi đại tràng gây mê:</strong> Cơ sở yêu cầu có người đi kèm; không được tự lái xe về.</li>
  <li><strong>Bố mẹ có con nhỏ:</strong> Hỗ trợ lấy số, xếp hàng, mang đồ, trông bé còn lại ở khu chờ (trẻ em vẫn cần bố mẹ/người giám hộ đi cùng).</li>
</ul>
<div class="cta">
  <h4>Đừng đi khám một mình nữa</h4>
  <p>Kiến ANTCARE đón tận nhà, ở bên bạn hoặc người thân suốt buổi khám, ghi lời dặn bác sĩ và đưa về. Liên hệ để được tư vấn và báo giá.</p>
  <a class="btn" href="tel:0969032360">Gọi 0969 032 360</a>
  <a class="btn" href="https://zalo.me/0969032360">Nhắn Zalo</a>
</div>
<p>Bài liên quan: <a href="/news/noi-soi-gay-me-mot-minh">Nội soi dạ dày, đại tràng gây mê một mình: chuẩn bị gì, ai đưa về?</a> · <a href="/news/co-don-tuoi-gia-dong-hanh-trai-nghiem">Cô đơn tuổi già: khi con không thể ở bên bố mẹ</a></p>
<p class="meta" style="margin-top:24px;padding-top:12px;border-top:1px dashed #e6dff2">🏷️ Từ khóa liên quan: dịch vụ đồng hành khám bệnh, dịch vụ đưa người đi khám, thuê người đi khám cùng, đưa bố mẹ đi khám</p>`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          '@id': 'https://antcare.vn/news/dich-vu-dong-hanh-kham-benh/#article',
          mainEntityOfPage: 'https://antcare.vn/news/dich-vu-dong-hanh-kham-benh/',
          headline: 'Dịch vụ đồng hành khám bệnh (đưa người đi khám) tại Hà Nội: khi bạn không thể, hoặc không nên, đi khám một mình',
          inLanguage: 'vi',
          datePublished: '2026-12-31',
          dateModified: '2026-12-31'
        }
      ]
    }
  },
  {
    id: 382,
    slug: 'noi-soi-gay-me-mot-minh',
    title: 'Nội soi dạ dày, nội soi đại tràng gây mê một mình: có được không, cần chuẩn bị gì, ai đưa về?',
    description: 'Nội soi dạ dày, đại tràng gây mê một mình được không? Vì sao cần người đi kèm, không tự lái xe, cần chuẩn bị gì và thuê người đi cùng thế nào.',
    category: 'Đồng hành đi khám',
    group: 'dong-hanh-di-kham',
    date: '2026-12-31',
    author: 'ANTCARE – Kiến chăm tổ',
    image: '/images/dua-bo-me-di-kham-benh.jpg',
    featured: false,
    content: `<div class="answer"><strong>Trả lời nhanh:</strong> Không nên đi nội soi gây mê một mình. Khi <strong>nội soi dạ dày hoặc nội soi đại tràng có gây mê, thuốc an thần</strong>, bạn cần một người lớn đi cùng và <strong>không được tự lái xe về</strong>, vì thuốc làm chậm phản xạ và phán đoán trong nhiều giờ sau, dù bạn cảm thấy đã tỉnh. Một buổi nội soi gây mê thường mất <strong>3–4 giờ</strong> tính cả thủ tục, chờ đợi và hồi tỉnh. Nếu bạn sống một mình và không nhờ được ai, hãy <strong>thuê người đồng hành khám bệnh</strong>.</div>
<h3>Vì sao nội soi gây mê cần người đi kèm?</h3>
<ul>
  <li>Phản xạ và phán đoán chưa trở lại bình thường sau thuốc an thần.</li>
  <li>Choáng, buồn ngủ, mệt có thể kéo dài vài giờ.</li>
  <li>Khó nhớ lời bác sĩ dặn ngay sau khi tỉnh.</li>
</ul>
<div class="cta">
  <h4>Sắp nội soi mà không có ai đi cùng?</h4>
  <p>Đừng hoãn thêm nữa. Kiến ANTCARE đón bạn tận nhà, ở bên trước và sau thủ thuật, đưa bạn về an toàn. Liên hệ để được tư vấn và báo giá.</p>
  <a class="btn" href="tel:0969032360">Gọi 0969 032 360</a>
  <a class="btn" href="https://zalo.me/0969032360">Nhắn Zalo</a>
</div>
<p>Bài liên quan: <a href="/news/dich-vu-dong-hanh-kham-benh">Dịch vụ đồng hành khám bệnh (đưa người đi khám) tại Hà Nội</a></p>
<p class="meta" style="margin-top:24px;padding-top:12px;border-top:1px dashed #e6dff2">🏷️ Từ khóa liên quan: nội soi dạ dày gây mê, nội soi đại tràng gây mê, nội soi gây mê có cần người đi kèm, sau nội soi có được lái xe không</p>`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          '@id': 'https://antcare.vn/news/noi-soi-gay-me-mot-minh/#article',
          mainEntityOfPage: 'https://antcare.vn/news/noi-soi-gay-me-mot-minh/',
          headline: 'Nội soi dạ dày, nội soi đại tràng gây mê một mình: có được không, cần chuẩn bị gì, ai đưa về?',
          inLanguage: 'vi',
          datePublished: '2026-12-31',
          dateModified: '2026-12-31'
        }
      ]
    }
  },
  {
    id: 383,
    slug: 'co-don-tuoi-gia-dong-hanh-trai-nghiem',
    title: 'Cô đơn tuổi già: khi con cái không thể ở bên, ai cùng bố mẹ vui sống, học hỏi và khỏe mạnh?',
    description: 'Cô đơn tuổi già khi con bận, ở xa: dấu hiệu cần để ý, vì sao ông bà cần học hỏi, vận động, kết nối, và Đồng hành trải nghiệm ANTCARE giúp gì.',
    category: 'Đồng hành trải nghiệm',
    group: 'dong-hanh-trai-nghiem',
    date: '2026-12-31',
    author: 'ANTCARE – Kiến chăm tổ',
    image: '/images/dong-hanh-trai-nghiem-cung-antcare.jpg',
    featured: false,
    content: `<div class="answer"><strong>Trả lời nhanh:</strong> Cô đơn tuổi già không chỉ là cảm giác buồn. Các bác sĩ coi đây là <strong>vấn đề sức khỏe</strong>: có thể dẫn đến mất ngủ, chán ăn, sụt cân, trầm cảm, và làm người cao tuổi thu mình, ít vận động, dễ té ngã. Điều giúp nhất là cho ông bà <strong>những giờ được kết nối, học điều mới, vận động và làm ra sản phẩm có ý nghĩa</strong>: học dùng điện thoại để gọi video cho con cháu, biết tránh cuộc gọi lừa đảo, tập thăng bằng và khỏe chân, làm hoa giấy, gói bánh cùng bạn bè. <strong>Đồng hành trải nghiệm</strong> của ANTCARE mang những giờ như thế đến cho ông bà, ngay cả khi con cháu không thể ở bên.</div>
<h3>Đồng hành trải nghiệm ANTCARE gồm những gì?</h3>
<ul>
  <li><strong>Workshop Công nghệ:</strong> Học dùng điện thoại, laptop, gọi video Zalo, an toàn trên không gian mạng, phòng tránh cuộc gọi lừa đảo.</li>
  <li><strong>Workshop Vận động:</strong> Bài tập cân bằng giúp giảm nguy cơ té ngã, bài tập nâng cơ, khỏe chân (do huấn luyện viên được đào tạo về chăm sóc người cao tuổi, có chứng chỉ hướng dẫn vận động phụ trách).</li>
  <li><strong>Workshop Thủ công truyền thống:</strong> Làm hoa giấy, gói bánh, đồ handmade tặng con cháu.</li>
</ul>
<div class="cta">
  <h4>Đừng để bố mẹ già đi một mình</h4>
  <p>Đăng ký Đồng hành trải nghiệm cho bố mẹ: công nghệ, vận động, thủ công truyền thống. Liên hệ để nhận lịch và báo giá.</p>
  <a class="btn" href="tel:0969032360">Gọi 0969 032 360</a>
  <a class="btn" href="https://zalo.me/0969032360">Đăng ký qua Zalo</a>
</div>
<p>Bài liên quan: <a href="/news/lua-dao-nguoi-cao-tuoi-ky-nang-phong-tranh">Lừa đảo người cao tuổi qua điện thoại: thủ đoạn và cách trang bị kỹ năng cho bố mẹ</a></p>
<p class="meta" style="margin-top:24px;padding-top:12px;border-top:1px dashed #e6dff2">🏷️ Từ khóa liên quan: cô đơn tuổi già, người già cô đơn, workshop cho người cao tuổi, người cao tuổi học điện thoại</p>`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          '@id': 'https://antcare.vn/news/co-don-tuoi-gia-dong-hanh-trai-nghiem/#article',
          mainEntityOfPage: 'https://antcare.vn/news/co-don-tuoi-gia-dong-hanh-trai-nghiem/',
          headline: 'Cô đơn tuổi già: khi con cái không thể ở bên, ai cùng bố mẹ vui sống, học hỏi và khỏe mạnh?',
          inLanguage: 'vi',
          datePublished: '2026-12-31',
          dateModified: '2026-12-31'
        }
      ]
    }
  },
  {
    id: 384,
    slug: 'lua-dao-nguoi-cao-tuoi-ky-nang-phong-tranh',
    title: 'Lừa đảo người cao tuổi qua điện thoại: thủ đoạn mới nhất và cách trang bị kỹ năng cho bố mẹ',
    description: 'Lừa đảo người cao tuổi qua điện thoại: giả công an, giả bệnh viện, quà Tết, BHXH, giả giọng AI. Cách trang bị kỹ năng cho bố mẹ, làm gì khi bị lừa.',
    category: 'Đồng hành trải nghiệm',
    group: 'dong-hanh-trai-nghiem',
    date: '2026-12-31',
    author: 'ANTCARE – Kiến chăm tổ',
    image: '/images/hay-de-antcare-di-cung-ban.jpg',
    featured: false,
    content: `<div class="answer"><strong>Trả lời nhanh:</strong> Người cao tuổi đang là mục tiêu chính của nhiều nhóm lừa đảo qua điện thoại. Các chiêu phổ biến: <strong>giả công an, viện kiểm sát</strong> báo "liên quan vụ án"; <strong>giả nhân viên y tế</strong> báo con cháu tai nạn cần chuyển tiền cấp cứu; <strong>giả cán bộ phường</strong> báo nhận quà Tết; <strong>giả BHXH</strong>. Cách bảo vệ bố mẹ hiệu quả nhất là quy tắc: <strong>"Không chuyển tiền, không đọc mã OTP, không bấm link lạ. Dừng lại và gọi cho con."</strong></div>
<h3>Quy tắc vàng dạy bố mẹ: "3 KHÔNG, 1 GỌI"</h3>
<ul>
  <li><strong>KHÔNG chuyển tiền</strong> theo yêu cầu qua điện thoại.</li>
  <li><strong>KHÔNG đọc mã OTP</strong> cho bất kỳ ai.</li>
  <li><strong>KHÔNG bấm link lạ, không cài ứng dụng</strong> theo hướng dẫn qua điện thoại.</li>
  <li><strong>GỌI cho con</strong> trước khi làm bất cứ điều gì.</li>
</ul>
<div class="cta">
  <h4>Trang bị cho bố mẹ kỹ năng phòng tránh lừa đảo</h4>
  <p>Đăng ký Workshop Công nghệ cho bố mẹ: học dùng điện thoại, an toàn mạng, nhận diện cuộc gọi lừa đảo. Liên hệ để nhận lịch và báo giá.</p>
  <a class="btn" href="tel:0969032360">Gọi 0969 032 360</a>
  <a class="btn" href="https://zalo.me/0969032360">Đăng ký qua Zalo</a>
</div>
<p>Bài liên quan: <a href="/news/co-don-tuoi-gia-dong-hanh-trai-nghiem">Cô đơn tuổi già: khi con cái không thể ở bên</a></p>
<p class="meta" style="margin-top:24px;padding-top:12px;border-top:1px dashed #e6dff2">🏷️ Từ khóa liên quan: lừa đảo người cao tuổi, lừa đảo người già qua điện thoại, dạy bố mẹ phòng tránh lừa đảo</p>`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          '@id': 'https://antcare.vn/news/lua-dao-nguoi-cao-tuoi-ky-nang-phong-tranh/#article',
          mainEntityOfPage: 'https://antcare.vn/news/lua-dao-nguoi-cao-tuoi-ky-nang-phong-tranh/',
          headline: 'Lừa đảo người cao tuổi qua điện thoại: thủ đoạn mới nhất và cách trang bị kỹ năng cho bố mẹ',
          inLanguage: 'vi',
          datePublished: '2026-12-31',
          dateModified: '2026-12-31'
        }
      ]
    }
  }
];

const data = JSON.parse(fs.readFileSync('src/data/news.json', 'utf8'));
const removeSlugs = ['dich-vu-dong-hanh-kham-benh', 'noi-soi-gay-me-can-nguoi-di-kem', 'noi-soi-gay-me-mot-minh', 'co-don-tuoi-gia-dong-hanh-trai-nghiem', 'lua-dao-nguoi-cao-tuoi-ky-nang-phong-tranh'];
const filtered = (data.list || []).filter(item => !removeSlugs.includes(item.slug));
const updated = [...filtered, ...newArticles];
fs.writeFileSync('src/data/news.json', JSON.stringify({ ...data, list: updated }, null, 2), 'utf8');
console.log('Updated news.json:', updated.length, 'articles');
