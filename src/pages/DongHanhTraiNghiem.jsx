import React from 'react';
import { Link } from 'react-router-dom';
import siteInfo from '../config/siteInfo.json';

const FAQS = [
  {
    q: 'Dịch vụ dành cho độ tuổi nào?',
    a: 'Dành riêng cho người cao tuổi (thường từ 60 tuổi trở lên), phù hợp cả với ông bà sống cùng con cháu hoặc sống một mình.',
  },
  {
    q: 'Bố mẹ chưa biết dùng điện thoại thông minh có học được không?',
    a: 'Được. Kiến hướng dẫn từng bước chậm rãi theo tốc độ của ông bà, từ những thao tác cơ bản nhất như gọi video Zalo, đọc tin nhắn, chỉnh cỡ chữ lớn.',
  },
  {
    q: 'Nội dung phòng tránh lừa đảo gồm những gì?',
    a: 'Nhận diện các chiêu giả công an, tòa án, ngân hàng, giả bệnh viện báo con cháu cấp cứu, trúng thưởng, link lạ và quy tắc: Không chuyển tiền, không đọc mã OTP, không bấm link lạ. Dừng lại và gọi cho con.',
  },
  {
    q: 'Con ở xa đăng ký cho bố mẹ thế nào?',
    a: 'Bạn chỉ cần nhắn Zalo cho ANTCARE, trao đổi nhu cầu và lịch phù hợp. Sau mỗi buổi, gia đình nhận ảnh và vài dòng cảm nhận qua Zalo.',
  },
  {
    q: 'Tổ chức muốn mời ANTCARE làm workshop thì liên hệ ra sao?',
    a: 'Viện dưỡng lão, câu lạc bộ hưu trí, tổ dân phố hoặc doanh nghiệp có thể liên hệ qua Zalo hoặc hotline của ANTCARE để nhận lịch và báo giá.',
  },
];

const DongHanhTraiNghiem = () => {
  const phoneClean = siteInfo.hotline.replace(/\s+/g, '');
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Đồng hành trải nghiệm cho người cao tuổi',
        serviceType: 'Đồng hành trải nghiệm',
        provider: { '@id': 'https://antcare.vn/#org' },
        areaServed: 'Hà Nội và các tỉnh miền Bắc',
        audience: {
          '@type': 'PeopleAudience',
          suggestedMinAge: 60,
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
          { '@type': 'ListItem', position: 2, name: 'Đồng hành trải nghiệm', item: 'https://antcare.vn/dich-vu/dong-hanh-trai-nghiem' },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1f1a2b]">
      
      
      <main className="flex-1 max-w-[960px] mx-auto w-full px-4 sm:px-6 py-10 md:py-14">
        <nav className="text-sm text-[#5b5568] mb-4">
          <Link to="/" className="hover:underline">Trang chủ</Link> → <span className="text-[#2D1B4E] font-semibold">Đồng hành trải nghiệm</span>
        </nav>

        <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#FD711A] bg-orange-50 px-3 py-1 rounded-full mb-3">
          Dành cho người cao tuổi
        </span>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[#2D1B4E] leading-tight mb-5">
          Đồng hành trải nghiệm: đừng để bố mẹ già đi một mình
        </h1>

        <div className="bg-[#fff8f3] border-l-4 border-[#FD711A] p-5 rounded-r-xl mb-10 leading-relaxed">
          Con cháu đi làm, ở xa, ông bà ở nhà một mình với chiếc tivi và những cuộc gọi vội. ANTCARE mang đến cho ông bà những giờ trải nghiệm thật: học dùng điện thoại để gọi video cho con cháu, biết cách nhận ra cuộc gọi lừa đảo, vận động cho khỏe, làm hoa giấy, gói bánh cùng bạn bè. Để ông bà vẫn vui, vẫn khỏe, vẫn kết nối, ngay cả khi con cháu không thể ở bên.
        </div>

        <section className="mb-10 space-y-6">
          <h2 className="text-2xl font-bold text-[#6633B4]">3 nhóm trải nghiệm</h2>

          {/* Nhóm 1 */}
          <div className="p-6 rounded-2xl border border-purple-100 bg-[#faf8fd]">
            <h3 className="text-xl font-bold text-[#2D1B4E] mb-3">1. Trải nghiệm công nghệ và phòng tránh lừa đảo</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[#3a3347]">
              <li>Dùng điện thoại thông minh: gọi video Zalo, chụp và gửi ảnh cho con cháu, đọc tin nhắn, cỡ chữ lớn, gọi khẩn cấp.</li>
              <li>Ứng dụng hữu ích: VNeID, đặt lịch khám, xem YouTube, nghe nhạc, đọc báo.</li>
              <li>
                <strong>Phòng tránh lừa đảo:</strong> nhận diện các chiêu thường gặp nhắm vào người cao tuổi: giả công an, tòa án, ngân hàng; giả bệnh viện báo &ldquo;con cháu cấp cứu, cần chuyển tiền gấp&rdquo;; trúng thưởng, quà tặng; đường link lạ, yêu cầu cài ứng dụng, đọc mã OTP. Thực hành quy tắc: <strong>&ldquo;Không chuyển tiền, không đọc mã OTP, không bấm link lạ. Dừng lại và gọi cho con.&rdquo;</strong>
              </li>
              <li>Kiến cùng ông bà cài đặt điện thoại an toàn hơn (theo đồng ý của gia đình): danh bạ khẩn cấp, chặn số lạ, tắt cài ứng dụng ngoài kho.</li>
            </ul>
            <p className="mt-3 text-xs text-[#5b5568] italic">
              Lưu ý: Giúp ông bà cảnh giác hơn, không thể loại bỏ hoàn toàn rủi ro bị lừa đảo.
            </p>
          </div>

          {/* Nhóm 2 */}
          <div className="p-6 rounded-2xl border border-purple-100 bg-[#faf8fd]">
            <h3 className="text-xl font-bold text-[#2D1B4E] mb-3">2. Trải nghiệm vận động</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[#3a3347]">
              <li>Bài tập vận động nhẹ, thăng bằng, đi lại an toàn, giãn cơ, phù hợp sức khỏe từng người.</li>
            </ul>
            <p className="mt-3 text-xs text-[#5b5568] italic">
              Lưu ý: Hoạt động rèn luyện sức khỏe chung, không phải trị liệu. Người có bệnh tim mạch, xương khớp nên hỏi ý kiến bác sĩ trước khi tham gia.
            </p>
          </div>

          {/* Nhóm 3 */}
          <div className="p-6 rounded-2xl border border-purple-100 bg-[#faf8fd]">
            <h3 className="text-xl font-bold text-[#2D1B4E] mb-3">3. Trải nghiệm văn hóa</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[#3a3347]">
              <li>Workshop làm hoa giấy, gói bánh chưng, làm bánh truyền thống, đồ thủ công theo mùa (Tết, Trung thu…).</li>
              <li>Kết nối bạn bè cùng tuổi, có sản phẩm mang về tặng con cháu.</li>
            </ul>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-[#6633B4] mb-4">Hình thức tham gia</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-xl border border-purple-100">
              <h3 className="font-bold text-[#2D1B4E] mb-1">1 kèm 1 tại nhà</h3>
              <p className="text-sm text-[#4a4258]">Kiến đến nhà, học theo tốc độ của ông bà.</p>
            </div>
            <div className="p-5 rounded-xl border border-purple-100">
              <h3 className="font-bold text-[#2D1B4E] mb-1">Nhóm nhỏ</h3>
              <p className="text-sm text-[#4a4258]">Lớp, workshop theo lịch.</p>
            </div>
            <div className="p-5 rounded-xl border border-purple-100">
              <h3 className="font-bold text-[#2D1B4E] mb-1">Cho tổ chức</h3>
              <p className="text-sm text-[#4a4258]">Viện dưỡng lão, câu lạc bộ hưu trí, tổ dân phố, ngày hội gia đình của doanh nghiệp.</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-[#4a4258]">
            <strong>Sau mỗi buổi:</strong> gia đình nhận ảnh và vài dòng cảm nhận qua Zalo.
          </p>
        </section>

        <section className="mb-10 p-6 rounded-2xl bg-[#f6f1fc] border-l-4 border-[#6633B4]">
          <p className="font-bold text-[#2D1B4E] mb-3">Liên hệ để nhận lịch và báo giá.</p>
          <div className="flex flex-wrap gap-3">
            <a href={siteInfo.zalo} target="_blank" rel="noreferrer" className="bg-[#FD711A] text-white font-bold px-6 py-3 rounded-full">
              Đăng ký cho bố mẹ qua Zalo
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

export default DongHanhTraiNghiem;
