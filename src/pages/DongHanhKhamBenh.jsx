import React from 'react';
import { Link } from 'react-router-dom';
import siteInfo from '../config/siteInfo.json';
import { ESCORT_PRICING, ESCORT_OVERTIME_PRICE, ESCORT_PRICING_NOTES } from '../config/pricing';

const FAQS = [
  {
    q: 'Giá dịch vụ đồng hành khám bệnh là bao nhiêu?',
    a: 'Từ 450.000đ cho gói đến 3 giờ; đến 4 giờ là 550.000đ; đến 6 giờ là 650.000đ; đến 8 giờ là 800.000đ; mỗi giờ phát sinh 100.000đ. Thời gian tính từ lúc đón, chưa gồm chi phí đi lại, viện phí, xét nghiệm, thuốc.',
  },
  {
    q: 'Kiến có đi cùng vào phòng khám với bác sĩ không?',
    a: 'Có. Kiến đi cùng vào phòng khám (khi bệnh viện và người bệnh đồng ý), hỗ trợ trao đổi thông tin, ghi lại lời dặn của bác sĩ và gửi báo cáo cho gia đình.',
  },
  {
    q: 'Nội soi gây mê có cần người đi kèm không?',
    a: 'Nhiều bệnh viện yêu cầu người bệnh có người thân đi kèm khi làm nội soi gây mê hoặc thủ thuật có an thần. Bạn nên hỏi trước bệnh viện; Kiến ANTCARE có thể đi kèm, chờ làm thủ thuật và đưa bạn về nhà an toàn.',
  },
  {
    q: 'Tôi ở xa hoặc ở nước ngoài có đặt cho người thân được không?',
    a: 'Được. Bạn đặt lịch qua Zalo trước ít nhất 1 ngày, thanh toán trước bằng chuyển khoản (nhận thanh toán từ nước ngoài) và nhận báo cáo cập nhật qua Zalo.',
  },
  {
    q: 'Kiến ANTCARE có phải nhân viên y tế không?',
    a: 'Kiến có nền tảng điều dưỡng, chăm sóc người cao tuổi và có chứng chỉ sơ cứu. Tuy nhiên ANTCARE cung cấp hỗ trợ phi y tế, không thay thế bác sĩ hay thực hiện thủ thuật y tế.',
  },
];

const DongHanhKhamBenh = () => {
  const phoneClean = siteInfo.hotline.replace(/\s+/g, '');
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Đồng hành khám bệnh tại Hà Nội và miền Bắc',
        serviceType: 'Đồng hành khám bệnh',
        provider: { '@id': 'https://antcare.vn/#org' },
        areaServed: 'Hà Nội và các tỉnh miền Bắc',
        offers: {
          '@type': 'Offer',
          priceCurrency: 'VND',
          price: '450000',
          description: 'Từ 450.000đ cho gói đến 3 giờ',
        },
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
          { '@type': 'ListItem', position: 2, name: 'Đồng hành khám bệnh', item: 'https://antcare.vn/dich-vu/dong-hanh-kham-benh' },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1f1a2b]">
      
      
      <main className="flex-1 max-w-[960px] mx-auto w-full px-4 sm:px-6 py-10 md:py-14">
        <nav className="text-sm text-[#5b5568] mb-4">
          <Link to="/" className="hover:underline">Trang chủ</Link> → <span className="text-[#2D1B4E] font-semibold">Đồng hành khám bệnh</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[#2D1B4E] leading-tight mb-5">
          Đồng hành khám bệnh: có người đi khám cùng bạn và người thân
        </h1>

        <div className="bg-[#f6f1fc] border-l-4 border-[#6633B4] p-5 rounded-r-xl mb-8 text-[#1f1a2b] leading-relaxed">
          Đồng hành khám bệnh là dịch vụ có người đi cùng bạn hoặc người thân đến bệnh viện: đón tận nhà, lấy số, làm thủ tục, bảo hiểm, dẫn đi xét nghiệm, ngồi cùng khi gặp bác sĩ, ghi lại lời dặn và đưa về nhà. Gia đình nhận báo cáo qua Zalo. Đây là hỗ trợ phi y tế.
        </div>

        <div className="flex flex-wrap gap-3 mb-10">
          <a href={`tel:${phoneClean}`} className="bg-[#6633B4] text-white font-bold px-6 py-3 rounded-full">
            Gọi {siteInfo.hotline}
          </a>
          <a href={siteInfo.zalo} target="_blank" rel="noreferrer" className="bg-[#FD711A] text-white font-bold px-6 py-3 rounded-full">
            Đặt lịch qua Zalo
          </a>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#6633B4] mb-4">Ai nên dùng dịch vụ này?</h2>
          <ul className="list-disc pl-6 space-y-2 text-[#3a3347]">
            <li>Bố mẹ, ông bà đi khám khi con cái bận hoặc ở xa.</li>
            <li>Người sống một mình cần người đi cùng đến bệnh viện.</li>
            <li>Người đi lại khó khăn, cần hỗ trợ di chuyển và làm thủ tục.</li>
            <li>Người trẻ đi khám một mình hoặc làm thủ thuật cần người đi kèm (nội soi gây mê, thủ thuật có an thần, mổ trong ngày).</li>
            <li>Phụ nữ mang thai cần người đi cùng khi khám thai.</li>
            <li>Người nước ngoài tại Hà Nội (<Link to="/en/" className="text-[#6633B4] font-semibold underline">xem bản tiếng Anh</Link>).</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#6633B4] mb-4">Kiến ANTCARE làm gì?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-xl border border-purple-100 bg-[#faf8fd]">
              <h3 className="font-bold text-[#2D1B4E] mb-2">Trước buổi khám</h3>
              <p className="text-sm text-[#4a4258]">Nhắc chuẩn bị giấy tờ, hồ sơ bệnh án cũ, lưu ý nhịn ăn xét nghiệm; đón tận nhà đúng giờ.</p>
            </div>
            <div className="p-5 rounded-xl border border-purple-100 bg-[#faf8fd]">
              <h3 className="font-bold text-[#2D1B4E] mb-2">Tại bệnh viện</h3>
              <p className="text-sm text-[#4a4258]">Lấy số, làm thủ tục đăng ký, BHYT, dẫn đi xét nghiệm/chụp chiếu, ngồi cùng khi gặp bác sĩ và ghi chép lời dặn.</p>
            </div>
            <div className="p-5 rounded-xl border border-purple-100 bg-[#faf8fd]">
              <h3 className="font-bold text-[#2D1B4E] mb-2">Sau buổi khám</h3>
              <p className="text-sm text-[#4a4258]">Hỗ trợ lấy thuốc, đưa về tận nhà an toàn và gửi báo cáo chi tiết cho gia đình qua Zalo.</p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#6633B4] mb-4">Bảng giá Đồng hành khám bệnh</h2>
          <div className="overflow-x-auto rounded-xl border border-purple-100">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#6633B4] text-white">
                  <th className="p-3.5">Thời lượng</th>
                  <th className="p-3.5">Giá</th>
                </tr>
              </thead>
              <tbody>
                {ESCORT_PRICING.map((row) => (
                  <tr key={row.duration} className="border-t border-purple-100 even:bg-[#faf8fd]">
                    <td className="p-3.5 font-medium">{row.duration}</td>
                    <td className="p-3.5 font-bold text-[#FD711A]">{row.price}</td>
                  </tr>
                ))}
                <tr className="border-t border-purple-100 even:bg-[#faf8fd]">
                  <td className="p-3.5 font-medium">Mỗi giờ phát sinh</td>
                  <td className="p-3.5 font-bold text-[#FD711A]">{ESCORT_OVERTIME_PRICE}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="mt-3 text-sm text-[#5b5568] list-disc pl-5 space-y-1">
            {ESCORT_PRICING_NOTES.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </section>

        <section className="mb-10 p-5 rounded-xl bg-[#fff8f3] border border-orange-200 flex flex-wrap gap-4 justify-between items-center">
          <div>
            <p className="font-bold text-[#2D1B4E]">Dịch vụ liên quan</p>
            <div className="flex flex-wrap gap-4 mt-1 text-sm">
              <Link to="/dich-vu/dua-nguoi-cao-tuoi-di-kham-ha-noi" className="text-[#6633B4] font-semibold underline">
                Đưa người cao tuổi đi khám tại Hà Nội →
              </Link>
              <Link to="/dich-vu/dong-hanh-cham-benh" className="text-[#6633B4] font-semibold underline">
                Đồng hành chăm bệnh →
              </Link>
            </div>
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

export default DongHanhKhamBenh;
