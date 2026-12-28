import React from 'react';
import { Link } from 'react-router-dom';
import siteInfo from '../config/siteInfo.json';
import { QUOTE_ONLY_TEXT } from '../config/pricing';

const FAQS = [
  {
    q: 'Giá dịch vụ đồng hành chăm bệnh là bao nhiêu?',
    a: 'Liên hệ để được báo giá. Chi phí tùy thuộc vào số giờ mỗi ca, tình trạng người bệnh và địa điểm (tại bệnh viện hoặc tại nhà).',
  },
  {
    q: 'Kiến có trông người bệnh ban đêm không?',
    a: 'Có, ANTCARE sắp xếp theo ca (ban ngày, ban đêm hoặc nhiều ngày) và báo giá trước khi thực hiện.',
  },
  {
    q: 'Dịch vụ này khác gì điều dưỡng bệnh viện?',
    a: 'Điều dưỡng bệnh viện thực hiện chuyên môn y tế (tiêm, truyền, phát thuốc, theo dõi chỉ định). Kiến ANTCARE hỗ trợ phi y tế: túc trực bên người bệnh, hỗ trợ ăn uống, vệ sinh, di chuyển, nhắc thuốc theo đơn và báo cáo cho gia đình.',
  },
  {
    q: 'Có đặt gấp được không?',
    a: 'Bạn hãy liên hệ trực tiếp qua điện thoại hoặc Zalo để ANTCARE kiểm tra lịch Kiến phù hợp.',
  },
  {
    q: 'Gia đình nhận báo cáo thế nào?',
    a: 'Kiến cập nhật tình hình ăn uống, sinh hoạt, nghỉ ngơi của người bệnh cho gia đình qua Zalo theo thỏa thuận.',
  },
];

const DongHanhChamBenh = () => {
  const phoneClean = siteInfo.hotline.replace(/\s+/g, '');
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Đồng hành chăm bệnh tại bệnh viện và tại nhà Hà Nội',
        serviceType: 'Đồng hành chăm bệnh',
        provider: { '@id': 'https://antcare.vn/#org' },
        areaServed: 'Hà Nội và các tỉnh miền Bắc',
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: 'https://antcare.vn/' },
          { '@type': 'ListItem', position: 2, name: 'Đồng hành chăm bệnh', item: 'https://antcare.vn/dich-vu/dong-hanh-cham-benh' },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1f1a2b]">
      
      
      <main className="flex-1 max-w-[960px] mx-auto w-full px-4 sm:px-6 py-10 md:py-14">
        <nav className="text-sm text-[#5b5568] mb-4">
          <Link to="/" className="hover:underline">Trang chủ</Link> → <span className="text-[#2D1B4E] font-semibold">Đồng hành chăm bệnh</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[#2D1B4E] leading-tight mb-5">
          Đồng hành chăm bệnh: có người ở bên khi bạn hoặc người thân nằm viện
        </h1>

        <div className="bg-[#f6f1fc] border-l-4 border-[#6633B4] p-5 rounded-r-xl mb-8 leading-relaxed">
          Khi nằm viện, đặc biệt ở bệnh viện công, người bệnh cần người nhà túc trực để hỗ trợ ăn uống, vệ sinh, đi lại, lấy thuốc và kết quả. Khi gia đình không thể ở bên, Kiến ANTCARE thay bạn ở cạnh người bệnh theo ca, và báo cáo tình hình cho gia đình.
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#6633B4] mb-4">Hình thức hỗ trợ</h2>
          <ul className="list-disc pl-6 space-y-2 text-[#3a3347]">
            <li>Theo ca tại bệnh viện (ban ngày, ban đêm hoặc nhiều ngày).</li>
            <li>Theo ca tại nhà sau khi ra viện.</li>
            <li>Hỗ trợ ngày ra viện: làm thủ tục, nhận giấy tờ, đưa về nhà.</li>
          </ul>
        </section>

        <section className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-purple-100 bg-[#faf8fd]">
            <h2 className="text-xl font-bold text-[#6633B4] mb-3">Kiến làm</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[#3a3347]">
              <li>Hỗ trợ ăn uống, vệ sinh cá nhân, xoay trở, đi lại.</li>
              <li>Nhắc uống thuốc <strong>theo đơn của bác sĩ</strong>.</li>
              <li>Báo điều dưỡng khi có bất thường.</li>
              <li>Đi lấy thuốc, nhận kết quả xét nghiệm.</li>
              <li>Trò chuyện, động viên người bệnh.</li>
              <li>Cập nhật tình hình cho gia đình qua Zalo.</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl border border-red-200 bg-[#fff8f8]">
            <h2 className="text-xl font-bold text-[#b3261e] mb-3">Kiến không làm</h2>
            <p className="text-sm text-[#4a4258] leading-relaxed">
              ANTCARE cung cấp hỗ trợ phi y tế. Kiến <strong>không</strong> tiêm, truyền, thay băng, đặt sonde, tự ý cho thuốc, hoặc thực hiện bất kỳ thủ thuật y tế nào.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#6633B4] mb-3">Dành cho mọi người</h2>
          <p className="text-[#3a3347]">
            Người cao tuổi, người sống một mình, người trẻ sau phẫu thuật, và người nước ngoài tại Hà Nội (<Link to="/en/" className="text-[#6633B4] font-semibold underline">xem bản tiếng Anh</Link>).
          </p>
        </section>

        <section className="mb-10 p-6 rounded-2xl bg-[#fff4ec] border-l-4 border-[#FD711A]">
          <h2 className="text-xl font-bold text-[#2D1B4E] mb-2">Chi phí dịch vụ</h2>
          <p className="text-[#3a3347] mb-4">
            <strong>{QUOTE_ONLY_TEXT}.</strong> Chi phí tùy số giờ mỗi ca, tình trạng người bệnh và địa điểm.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={siteInfo.zalo} target="_blank" rel="noreferrer" className="bg-[#FD711A] text-white font-bold px-6 py-3 rounded-full">
              Nhắn Zalo để được báo giá
            </a>
            <a href={`tel:${phoneClean}`} className="bg-[#6633B4] text-white font-bold px-6 py-3 rounded-full">
              Gọi {siteInfo.hotline}
            </a>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#6633B4] mb-4">Câu hỏi thường gặp</h2>
          <dl className="space-y-4">
            {FAQS.map((f, i) => (
              <div key={i} className="p-4 rounded-xl border border-purple-100 bg-[#faf8fd]">
                <dt className="font-bold text-[#2D1B4E] mb-1">{f.q}</dt>
                <dd className="text-sm text-[#4a4258]">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

                </div>
  );
};

export default DongHanhChamBenh;
