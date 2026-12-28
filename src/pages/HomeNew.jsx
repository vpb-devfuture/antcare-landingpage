import React from 'react';
import { Link } from 'react-router-dom';
import siteInfo from '../config/siteInfo.json';
import newsData from '../data/news.json';

const FAQS = [
  {
    q: 'ANTCARE là gì?',
    a: 'ANTCARE là dịch vụ đồng hành tại Hà Nội và các tỉnh miền Bắc: đồng hành khám bệnh, đồng hành chăm bệnh và đồng hành trải nghiệm cho người cao tuổi. ANTCARE cung cấp hỗ trợ phi y tế.',
  },
  {
    q: 'Dịch vụ dành cho ai?',
    a: 'Dành cho mọi người cần người bên cạnh khi đi khám, khi ốm; riêng Đồng hành trải nghiệm dành cho người cao tuổi.',
  },
  {
    q: 'Tôi ở xa hoặc ở nước ngoài có đặt được không?',
    a: 'Được, đặt qua Zalo, thanh toán trước bằng chuyển khoản, nhận báo cáo qua Zalo.',
  },
  {
    q: 'Cần đặt trước bao lâu?',
    a: 'Ít nhất 1 ngày.',
  },
  {
    q: 'ANTCARE có làm thủ thuật y tế không?',
    a: 'Không. ANTCARE hỗ trợ phi y tế; chuyên môn y tế do bệnh viện, bác sĩ đảm nhận.',
  },
  {
    q: 'Phục vụ ở đâu?',
    a: 'Hà Nội và các tỉnh miền Bắc.',
  },
];

const HomeNew = () => {
  const latestPosts = (newsData.list || []).slice(-3).reverse();
  const phoneClean = siteInfo.hotline.replace(/\s+/g, '');

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://antcare.vn/#org',
        name: 'ANTCARE',
        alternateName: 'Kiến chăm tổ',
        slogan: 'Đồng hành cùng gia đình Việt',
        description:
          'ANTCARE là dịch vụ đồng hành tại Hà Nội và các tỉnh miền Bắc: đồng hành khám bệnh, đồng hành chăm bệnh và đồng hành trải nghiệm cho người cao tuổi. ANTCARE cung cấp hỗ trợ phi y tế.',
        url: 'https://antcare.vn/',
        telephone: `+84${phoneClean.replace(/^0/, '')}`,
        logo: 'https://antcare.vn/images/footer-logo.png',
        sameAs: [siteInfo.facebookPage, siteInfo.tiktok, siteInfo.youtube].filter(Boolean),
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: `+84${phoneClean.replace(/^0/, '')}`,
          availableLanguage: ['Vietnamese'],
          areaServed: 'Hà Nội và các tỉnh miền Bắc',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1f1a2b]">
      
      
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#f6f1fc] via-white to-[#fff8f3] border-b border-purple-100 py-14 md:py-20">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#FD711A] bg-orange-50 px-3 py-1 rounded-full mb-4">
                ANTCARE – Kiến chăm tổ
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2D1B4E] leading-tight mb-6">
                ANTCARE – Đồng hành cùng gia đình Việt
              </h1>
              <p className="text-lg sm:text-xl text-[#4a4258] leading-relaxed mb-8 bg-white/80 border-l-4 border-[#6633B4] p-5 rounded-r-xl shadow-sm">
                &ldquo;Bạn không thể ở bên người thân mọi lúc, mọi nơi. ANTCARE sẽ cùng bạn làm điều đó. Và khi chính bạn cần một người bên cạnh, ANTCARE luôn có mặt.&rdquo;
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${phoneClean}`}
                  className="inline-flex items-center justify-center bg-[#6633B4] hover:bg-[#522694] text-white font-bold px-6 py-3.5 rounded-full shadow-md transition-all"
                >
                  Gọi {siteInfo.hotline}
                </a>
                <a
                  href={siteInfo.zalo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center bg-[#FD711A] hover:bg-[#e55f0d] text-white font-bold px-6 py-3.5 rounded-full shadow-md transition-all"
                >
                  Nhắn Zalo
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ANTCARE đồng hành cùng ai? */}
        <section className="py-12 md:py-16 max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2D1B4E] mb-8 text-center">
            ANTCARE đồng hành cùng ai?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 rounded-2xl border border-purple-100 bg-[#faf8fd]">
              <h3 className="font-bold text-[#6633B4] mb-2">Bố mẹ, ông bà</h3>
              <p className="text-sm text-[#4a4258]">Khi con cái bận đi làm hoặc ở xa, không thể trực tiếp đưa đi khám hay ở bên.</p>
            </div>
            <div className="p-5 rounded-2xl border border-purple-100 bg-[#faf8fd]">
              <h3 className="font-bold text-[#6633B4] mb-2">Người sống một mình</h3>
              <p className="text-sm text-[#4a4258]">Cần người đi khám cùng, hỗ trợ thủ tục và ở bên chăm sóc khi ốm đau.</p>
            </div>
            <div className="p-5 rounded-2xl border border-purple-100 bg-[#faf8fd]">
              <h3 className="font-bold text-[#6633B4] mb-2">Người trẻ</h3>
              <p className="text-sm text-[#4a4258]">Đi khám một mình, hoặc làm thủ thuật cần người đi kèm (ví dụ nội soi có gây mê).</p>
            </div>
            <div className="p-5 rounded-2xl border border-purple-100 bg-[#fff8f3]">
              <h3 className="font-bold text-[#FD711A] mb-2">Người nước ngoài tại Hà Nội</h3>
              <p className="text-sm text-[#4a4258] mb-3">Cần người đồng hành, phiên dịch tiếng Anh khi đi khám hoặc nằm viện.</p>
              <Link to="/en/" className="text-sm font-bold text-[#6633B4] underline">
                English →
              </Link>
            </div>
          </div>
        </section>

        {/* 3 trụ dịch vụ */}
        <section className="py-12 md:py-16 bg-[#f6f1fc]/60 border-y border-purple-100">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2D1B4E] mb-8 text-center">
              3 trụ dịch vụ của ANTCARE
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Trụ 1 */}
              <div className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#6633B4] mb-3">1. Đồng hành khám bệnh</h3>
                  <p className="text-sm text-[#4a4258] leading-relaxed mb-4">
                    Kiến đón tận nhà, làm thủ tục, đi cùng vào phòng khám, ghi lại lời dặn của bác sĩ và báo cáo cho gia đình.
                  </p>
                </div>
                <div>
                  <p className="font-bold text-[#FD711A] mb-4">Giá: từ 450.000đ/3 giờ</p>
                  <Link
                    to="/dich-vu/dong-hanh-kham-benh"
                    className="inline-block w-full text-center bg-[#6633B4] hover:bg-[#522694] text-white font-bold py-2.5 rounded-full transition-colors"
                  >
                    Xem chi tiết
                  </Link>
                </div>
              </div>

              {/* Trụ 2 */}
              <div className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#6633B4] mb-3">2. Đồng hành chăm bệnh</h3>
                  <p className="text-sm text-[#4a4258] leading-relaxed mb-4">
                    Trông và hỗ trợ người bệnh theo ca tại bệnh viện hoặc tại nhà: ăn uống, vệ sinh, di chuyển, nhắc thuốc theo đơn, báo cáo cho gia đình.
                  </p>
                </div>
                <div>
                  <p className="font-bold text-[#FD711A] mb-4">Liên hệ để được báo giá</p>
                  <Link
                    to="/dich-vu/dong-hanh-cham-benh"
                    className="inline-block w-full text-center bg-[#6633B4] hover:bg-[#522694] text-white font-bold py-2.5 rounded-full transition-colors"
                  >
                    Xem chi tiết
                  </Link>
                </div>
              </div>

              {/* Trụ 3 */}
              <div className="bg-white rounded-2xl p-6 border border-orange-200 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-bold bg-orange-100 text-[#FD711A] px-2.5 py-0.5 rounded-full mb-2">
                    Dành cho người cao tuổi
                  </span>
                  <h3 className="text-xl font-bold text-[#6633B4] mb-3">3. Đồng hành trải nghiệm</h3>
                  <p className="text-sm text-[#4a4258] leading-relaxed mb-4">
                    Giờ học công nghệ và phòng tránh lừa đảo, vận động nhẹ, workshop văn hóa. Để ông bà không già đi một mình, ngay cả khi con cháu không thể ở bên.
                  </p>
                </div>
                <div>
                  <p className="font-bold text-[#FD711A] mb-4">Liên hệ để được báo giá</p>
                  <Link
                    to="/dich-vu/dong-hanh-trai-nghiem"
                    className="inline-block w-full text-center bg-[#FD711A] hover:bg-[#e55f0d] text-white font-bold py-2.5 rounded-full transition-colors"
                  >
                    Xem chi tiết
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vì sao chọn ANTCARE */}
        <section className="py-12 md:py-16 max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2D1B4E] mb-8 text-center">
            Vì sao chọn ANTCARE
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 rounded-xl border border-purple-100">
              <p className="font-semibold text-[#2D1B4E]">Kiến có nền tảng điều dưỡng, chăm sóc người cao tuổi, có chứng chỉ sơ cứu.</p>
            </div>
            <div className="p-5 rounded-xl border border-purple-100">
              <p className="font-semibold text-[#2D1B4E]">Báo cáo cho gia đình qua Zalo sau mỗi buổi.</p>
            </div>
            <div className="p-5 rounded-xl border border-purple-100">
              <p className="font-semibold text-[#2D1B4E]">Giá minh bạch, tính theo giờ hoặc theo ca, báo trước.</p>
            </div>
            <div className="p-5 rounded-xl border border-purple-100">
              <p className="font-semibold text-[#2D1B4E]">Nhận đặt và thanh toán từ xa, kể cả từ nước ngoài.</p>
            </div>
          </div>
        </section>

        {/* Quy trình 4 bước */}
        <section className="py-12 bg-[#faf8fd] border-y border-purple-100">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2D1B4E] mb-8 text-center">
              Quy trình 4 bước
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { step: 'Bước 1', title: 'Liên hệ qua điện thoại / Zalo' },
                { step: 'Bước 2', title: 'Tư vấn và báo giá' },
                { step: 'Bước 3', title: 'Kiến thực hiện' },
                { step: 'Bước 4', title: 'Báo cáo cho gia đình' },
              ].map((item) => (
                <div key={item.step} className="bg-white p-5 rounded-xl border border-purple-100 text-center">
                  <span className="inline-block text-xs font-bold uppercase text-[#FD711A] mb-1">{item.step}</span>
                  <p className="font-bold text-[#2D1B4E]">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bài viết mới */}
        <section className="py-12 md:py-16 max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2D1B4E]">Bài viết mới</h2>
            <Link to="/kien-thuc" className="text-sm font-bold text-[#6633B4] hover:underline">
              Xem tất cả →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/news/${post.slug}`}
                className="group rounded-2xl border border-purple-100 overflow-hidden hover:shadow-md transition-shadow bg-white flex flex-col"
              >
                {post.image && (
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-44 object-cover"
                    loading="lazy"
                  />
                )}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h3 className="font-bold text-[#2D1B4E] group-hover:text-[#6633B4] line-clamp-2 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#5b5568] line-clamp-2">{post.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 bg-[#f6f1fc]/60 border-t border-purple-100">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2D1B4E] mb-6 text-center">
              Câu hỏi thường gặp
            </h2>
            <dl className="space-y-4">
              {FAQS.map((f, i) => (
                <div key={i} className="bg-white p-5 rounded-xl border border-purple-100">
                  <dt className="font-bold text-[#6633B4] mb-1">{f.q}</dt>
                  <dd className="text-sm text-[#4a4258]">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

                </div>
  );
};

export default HomeNew;
