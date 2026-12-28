import React from 'react';
import { Link } from 'react-router-dom';
import siteInfo from '../config/siteInfo.json';

const AboutUsNew = () => {
  const phoneClean = siteInfo.hotline.replace(/\s+/g, '');

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1f1a2b]">
      
      
      <main className="flex-1 max-w-[920px] mx-auto w-full px-4 sm:px-6 py-10 md:py-14">
        <nav className="text-sm text-[#5b5568] mb-4">
          <Link to="/" className="hover:underline">Trang chủ</Link> → <span className="text-[#2D1B4E] font-semibold">Về ANTCARE</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[#2D1B4E] leading-tight mb-8">
          Về ANTCARE – Kiến chăm tổ
        </h1>

        <div className="space-y-6 text-[#3a3347] leading-relaxed mb-12">
          <section className="p-5 rounded-2xl bg-[#faf8fd] border border-purple-100">
            <h2 className="text-lg font-bold text-[#6633B4] mb-2">1. Khởi đầu</h2>
            <p>
              ANTCARE bắt đầu từ việc đưa người cao tuổi đi khám, khi con cái bận rộn hoặc ở xa.
            </p>
          </section>

          <section className="p-5 rounded-2xl bg-[#faf8fd] border border-purple-100">
            <h2 className="text-lg font-bold text-[#6633B4] mb-2">2. Điều chúng tôi nhận ra</h2>
            <p>
              Không chỉ người cao tuổi cần người bên cạnh. Người sống một mình, người trẻ đi khám một mình, người nước ngoài xa nhà cũng cần.
            </p>
          </section>

          <section className="p-5 rounded-2xl bg-[#f6f1fc] border-l-4 border-[#6633B4]">
            <h2 className="text-lg font-bold text-[#6633B4] mb-2">3. Sứ mệnh</h2>
            <p className="font-medium text-[#2D1B4E]">
              &ldquo;Bạn không thể ở bên người thân mọi lúc, mọi nơi. ANTCARE sẽ cùng bạn làm điều đó. Và khi chính bạn cần một người bên cạnh, ANTCARE luôn có mặt.&rdquo;
            </p>
          </section>

          <section className="p-5 rounded-2xl bg-[#faf8fd] border border-purple-100">
            <h2 className="text-lg font-bold text-[#6633B4] mb-2">4. Vì sao là &ldquo;Kiến&rdquo;</h2>
            <p>
              Những chú kiến nhỏ bé, chăm chỉ, luôn chăm lo cho tổ. Kiến của ANTCARE chăm lo cho từng người như chăm lo cho gia đình mình.
            </p>
          </section>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#2D1B4E] mb-4">3 trụ dịch vụ của ANTCARE</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/dich-vu/dong-hanh-kham-benh" className="p-5 rounded-xl border border-purple-100 hover:border-[#6633B4] transition-colors">
              <h3 className="font-bold text-[#6633B4] mb-1">Đồng hành khám bệnh</h3>
              <p className="text-sm text-[#5b5568]">Đưa đón, làm thủ tục, đi cùng vào phòng khám và báo cáo cho gia đình.</p>
            </Link>
            <Link to="/dich-vu/dong-hanh-cham-benh" className="p-5 rounded-xl border border-purple-100 hover:border-[#6633B4] transition-colors">
              <h3 className="font-bold text-[#6633B4] mb-1">Đồng hành chăm bệnh</h3>
              <p className="text-sm text-[#5b5568]">Hỗ trợ ăn uống, vệ sinh, di chuyển, nhắc thuốc theo đơn tại viện hoặc tại nhà.</p>
            </Link>
            <Link to="/dich-vu/dong-hanh-trai-nghiem" className="p-5 rounded-xl border border-orange-200 hover:border-[#FD711A] transition-colors">
              <h3 className="font-bold text-[#FD711A] mb-1">Đồng hành trải nghiệm</h3>
              <p className="text-sm text-[#5b5568]">Dành cho người cao tuổi: công nghệ, phòng tránh lừa đảo, vận động, văn hóa.</p>
            </Link>
          </div>
        </section>

        <section className="p-6 rounded-2xl bg-[#fff8f3] border border-orange-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#2D1B4E] mb-1">Cam kết của ANTCARE</h2>
            <p className="text-sm text-[#4a4258]">Hỗ trợ phi y tế • Giá minh bạch • Báo cáo cho gia đình qua Zalo</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a href={siteInfo.zalo} target="_blank" rel="noreferrer" className="bg-[#FD711A] text-white font-bold px-5 py-2.5 rounded-full text-sm">
              Nhắn Zalo
            </a>
            <a href={`tel:${phoneClean}`} className="bg-[#6633B4] text-white font-bold px-5 py-2.5 rounded-full text-sm">
              Gọi {siteInfo.hotline}
            </a>
          </div>
        </section>
      </main>

                </div>
  );
};

export default AboutUsNew;
