import React, { useEffect } from 'react';
import siteInfo from '../config/siteInfo.json';

const WHATSAPP_DISPLAY = '+84 968 960 048';
const WHATSAPP_URL = 'https://wa.me/84968960048';
const HOTLINE_DISPLAY = siteInfo.hotline;
const HOTLINE_TEL = siteInfo.hotline.replace(/\s+/g, '');
const HOTLINE_INTL = '+84' + HOTLINE_TEL.replace(/^0/, '');

const FAQS = [
  {
    q: 'How much does a hospital escort cost in Hanoi?',
    a: 'Hospital escort with ANTCARE starts from US$50 for up to 3 hours, including door-to-door pick-up and drop-off within Hanoi. Hospital fees, tests and medicine are paid separately at actual cost. Longer visits are priced on request.'
  },
  {
    q: 'Do you pick me up from my hotel?',
    a: 'Yes. We pick you up and take you back to your hotel, apartment or home anywhere in Hanoi.'
  },
  {
    q: 'Do your companions speak English?',
    a: 'Yes. Our companion speaks English and translates between you and the hospital staff during the whole visit.'
  },
  {
    q: 'Can you book a hospital appointment for me?',
    a: 'Yes. We help you choose a suitable hospital, book the appointment and handle registration on the day.'
  },
  {
    q: 'Can you take care of a patient in hospital or at home?',
    a: 'Yes. We provide patient care at the hospital or at home, by the day, night or several days. Contact us for a quote.'
  },
  {
    q: 'Do you provide medical treatment?',
    a: "No. We provide non-medical support only. Diagnosis and treatment are done by the hospital's doctors."
  },
  {
    q: 'How do I book?',
    a: `Message us on WhatsApp at ${WHATSAPP_DISPLAY}, or call/Zalo ${HOTLINE_DISPLAY}. Please book at least one day in advance when possible.`
  }
];

const EnglishLanding = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prevLang = document.documentElement.lang;
    document.documentElement.lang = 'en';

    const pageTitle = 'Hospital Escort & Patient Care in Hanoi for Foreigners | ANTCARE';
    const pageDesc =
      'English-speaking hospital escort in Hanoi from US$50 for 3 hours, with door-to-door pick-up. We register, translate and stay with you. Patient care at hospital or home.';
    const pageUrl = 'https://antcare.vn/en/hospital-escort-hanoi/';

    document.title = pageTitle;

    const setMeta = (attr, key, val) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', val);
    };

    setMeta('name', 'description', pageDesc);
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', pageDesc);
    setMeta('property', 'og:locale', 'en_US');
    setMeta('property', 'og:url', pageUrl);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = pageUrl;

    const hreflangs = [
      { hreflang: 'en', href: 'https://antcare.vn/en/hospital-escort-hanoi/' },
      { hreflang: 'vi', href: 'https://antcare.vn/' },
      { hreflang: 'x-default', href: 'https://antcare.vn/' }
    ];
    const addedLinks = hreflangs.map(({ hreflang, href }) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = hreflang;
      link.href = href;
      document.head.appendChild(link);
      return link;
    });

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'LocalBusiness',
          '@id': 'https://antcare.vn/en/hospital-escort-hanoi/#localbusiness',
          name: 'ANTCARE',
          url: 'https://antcare.vn/en/hospital-escort-hanoi/',
          telephone: HOTLINE_INTL,
          logo: 'https://antcare.vn/images/footer-logo.png',
          areaServed: 'Hanoi, Vietnam',
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'customer service',
            telephone: '+84968960048',
            availableLanguage: ['English', 'Vietnamese'],
            url: WHATSAPP_URL
          }
        },
        {
          '@type': 'Service',
          name: 'Hospital escort in Hanoi',
          provider: { '@id': 'https://antcare.vn/en/hospital-escort-hanoi/#localbusiness' },
          areaServed: 'Hanoi',
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: '50',
            description: 'From US$50 for up to 3 hours, door-to-door pick-up within Hanoi included'
          }
        },
        {
          '@type': 'Service',
          name: 'Patient care at hospital or at home in Hanoi',
          provider: { '@id': 'https://antcare.vn/en/hospital-escort-hanoi/#localbusiness' },
          areaServed: 'Hanoi'
        },
        {
          '@type': 'FAQPage',
          mainEntity: FAQS.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a
            }
          }))
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'en-landing-jsonld';
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => {
      document.documentElement.lang = prevLang || 'vi';
      addedLinks.forEach((l) => l.remove());
      script.remove();
    };
  }, []);

  return (
    <div className="bg-[#FEFCFB] text-[#1f1a2b]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#F6F1FC] via-white to-[#FFF4EC] border-b border-[#E6DFF2] py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6633B4]/10 text-[#6633B4] text-xs font-bold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FD711A]"></span>
            Hanoi, Vietnam • English-Speaking Companion
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#2A1B3D] leading-tight tracking-tight mb-6">
            Hospital Escort &amp; Patient Care in Hanoi for Foreigners
          </h1>

          <div className="bg-white/95 backdrop-blur-xs border border-[#E6DFF2] border-l-4 border-l-[#6633B4] rounded-2xl p-6 sm:p-7 shadow-sm mb-7">
            <p className="font-semibold text-[#1f1a2b] leading-relaxed text-base sm:text-lg">
              ANTCARE helps foreigners in Hanoi get through a hospital visit without the language barrier. Our companion picks you up at your door anywhere in Hanoi, books and registers your visit, translates between you and the doctor, guides you through tests and payment, and takes you back home. Hospital escort starts from US$50 for up to 3 hours. We also provide patient care at the hospital or at home (price on request).
            </p>
          </div>

          <div className="flex flex-wrap gap-3.5">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FD711A] hover:bg-[#e05e0f] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#FD711A]/20 transition-all hover:-translate-y-0.5"
            >
              <span className="material-symbols-outlined text-[20px]">chat</span>
              WhatsApp: {WHATSAPP_DISPLAY}
            </a>
            <a
              href={`tel:${HOTLINE_TEL}`}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#6633B4] hover:bg-[#522696] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#6633B4]/20 transition-all hover:-translate-y-0.5"
            >
              <span className="material-symbols-outlined text-[20px]">call</span>
              Call / Zalo: {HOTLINE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-12">
        {/* Our Services */}
        <section>
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FD711A]">What we do</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1B3D] mt-1">Our services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E6DFF2] rounded-3xl p-6 sm:p-7 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#6633B4] to-[#8C52E0]"></div>
              <div className="flex items-center justify-between gap-3 mb-4 pt-1">
                <div className="w-11 h-11 rounded-2xl bg-[#6633B4]/10 text-[#6633B4] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]">local_hospital</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#F6F1FC] text-[#6633B4] text-xs font-bold">
                  From US$50 / 3 hours
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#1f1a2b] mb-4">
                1. Hospital escort — from US$50 / 3 hours
              </h3>
              <ul className="space-y-2.5 text-slate-700 text-sm sm:text-base leading-relaxed">
                <li className="flex items-start gap-2.5"><span className="text-[#6633B4] font-bold">✓</span><span>Door-to-door pick-up and drop-off anywhere in Hanoi</span></li>
                <li className="flex items-start gap-2.5"><span className="text-[#6633B4] font-bold">✓</span><span>Booking and registration at the hospital</span></li>
                <li className="flex items-start gap-2.5"><span className="text-[#6633B4] font-bold">✓</span><span>English–Vietnamese interpretation with doctors and nurses</span></li>
                <li className="flex items-start gap-2.5"><span className="text-[#6633B4] font-bold">✓</span><span>Guidance through tests, imaging, payment and pharmacy</span></li>
                <li className="flex items-start gap-2.5"><span className="text-[#6633B4] font-bold">✓</span><span>Written visit summary in English after the visit</span></li>
                <li className="flex items-start gap-2.5"><span className="text-[#FD711A] font-bold">•</span><span>Hospital fees, tests and medicine are not included and are paid at actual cost</span></li>
                <li className="flex items-start gap-2.5"><span className="text-[#FD711A] font-bold">•</span><span>Longer visits or trips outside Hanoi: price on request</span></li>
              </ul>
            </div>

            <div className="bg-white border border-[#E6DFF2] rounded-3xl p-6 sm:p-7 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FD711A] to-[#FF944D]"></div>
              <div className="flex items-center justify-between gap-3 mb-4 pt-1">
                <div className="w-11 h-11 rounded-2xl bg-[#FD711A]/10 text-[#FD711A] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]">volunteer_activism</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FFF4EC] text-[#FD711A] text-xs font-bold">
                  Price on request
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#1f1a2b] mb-4">
                2. Patient care at hospital or at home — price on request
              </h3>
              <ul className="space-y-2.5 text-slate-700 text-sm sm:text-base leading-relaxed">
                <li className="flex items-start gap-2.5"><span className="text-[#FD711A] font-bold">✓</span><span>Stay with the patient during a hospital stay</span></li>
                <li className="flex items-start gap-2.5"><span className="text-[#FD711A] font-bold">✓</span><span>Help with meals, hygiene, moving around and medication reminders</span></li>
                <li className="flex items-start gap-2.5"><span className="text-[#FD711A] font-bold">✓</span><span>Keep family members (in Vietnam or abroad) updated</span></li>
                <li className="flex items-start gap-2.5"><span className="text-[#FD711A] font-bold">✓</span><span>Day, night or multi-day care, arranged to your needs</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="pt-8 border-t border-[#E6DFF2]">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FD711A]">Simple Process</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1B3D] mt-1">How it works</h2>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
            {[
              'Message us on WhatsApp, or call/Zalo, and tell us what you need.',
              'We confirm the hospital, pick-up time and price.',
              'Our companion picks you up and stays with you during the visit or care period.',
              'You receive a summary and pay the remaining balance.'
            ].map((step, idx) => (
              <li key={idx} className="bg-[#FAF8FD] border border-[#E6DFF2] rounded-2xl p-5 flex flex-col gap-3">
                <span className={`w-9 h-9 rounded-full font-extrabold text-sm flex items-center justify-center text-white ${idx % 2 === 0 ? 'bg-[#6633B4]' : 'bg-[#FD711A]'}`}>
                  {idx + 1}
                </span>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Hospitals */}
        <section className="pt-8 border-t border-[#E6DFF2]">
          <div className="bg-white border border-[#E6DFF2] rounded-3xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#6633B4]/10 text-[#6633B4] flex items-center justify-center">
                <span className="material-symbols-outlined">domain</span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#2A1B3D]">
                Hospitals we commonly support in Hanoi
              </h2>
            </div>
            <p className="text-slate-700 leading-relaxed text-base">
              We can accompany you to public and international hospitals in Hanoi, such as Bach Mai Hospital, Viet Duc Hospital, Hanoi French Hospital, Vinmec Times City and Hong Ngoc Hospital. Tell us where you want to go, or ask us to help you choose.
            </p>
          </div>
        </section>

        {/* Important note */}
        <section className="pt-4">
          <div className="bg-[#FFF4EC] border border-[#FED7AA] border-l-4 border-l-[#FD711A] rounded-2xl p-6">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="material-symbols-outlined text-[#FD711A]">info</span>
              <h2 className="text-xl font-bold text-[#9A3412]">Important note</h2>
            </div>
            <p className="text-slate-800 leading-relaxed text-sm sm:text-base">
              ANTCARE provides non-medical support: escort, interpretation and personal care. We do not diagnose or treat. Diagnosis and treatment are provided by the hospital&apos;s doctors. In an emergency, call 115 or go to the nearest emergency department.
            </p>
          </div>
        </section>

        {/* Helpful Guides */}
        <section className="pt-8 border-t border-[#E6DFF2]">
          <div className="mb-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FD711A]">Helpful Guides</span>
            <h2 className="text-2xl font-extrabold text-[#2A1B3D] mt-1">Healthcare guides for foreigners in Hanoi</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/en/guides/how-to-see-a-doctor-in-hanoi-as-a-foreigner/" className="block bg-white border border-[#E6DFF2] hover:border-[#6633B4] rounded-2xl p-5 transition-colors">
              <h3 className="font-bold text-[#6633B4] text-base mb-2">How to See a Doctor in Hanoi as a Foreigner (2026)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Which hospital to choose, visit steps, 2026 costs, insurance and emergencies.</p>
            </a>
            <a href="/en/guides/hospital-stay-and-patient-care-in-vietnam-for-foreigners/" className="block bg-white border border-[#E6DFF2] hover:border-[#6633B4] rounded-2xl p-5 transition-colors">
              <h3 className="font-bold text-[#6633B4] text-base mb-2">Hospital Stay &amp; Patient Care in Vietnam</h3>
              <p className="text-xs text-slate-600 leading-relaxed">What to expect in public vs private hospitals, hiring a caregiver and 2026 costs.</p>
            </a>
            <a href="/en/guides/hospital-escort-and-medical-interpreter-in-hanoi/" className="block bg-white border border-[#E6DFF2] hover:border-[#6633B4] rounded-2xl p-5 transition-colors">
              <h3 className="font-bold text-[#6633B4] text-base mb-2">Hospital Escort &amp; Medical Interpreter in Hanoi</h3>
              <p className="text-xs text-slate-600 leading-relaxed">What an escort does, when you need one, pricing and how to book.</p>
            </a>
            <a href="/en/guides/hospitals-and-clinics-in-hanoi-for-foreigners/" className="block bg-white border border-[#E6DFF2] hover:border-[#6633B4] rounded-2xl p-5 transition-colors">
              <h3 className="font-bold text-[#6633B4] text-base mb-2">Hospitals &amp; Clinics in Hanoi (2026 Directory)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Addresses, phone numbers, English support and which hospital to choose.</p>
            </a>
            <a href="/en/guides/medical-emergency-in-hanoi-for-foreigners/" className="block bg-white border border-[#E6DFF2] hover:border-[#6633B4] rounded-2xl p-5 transition-colors">
              <h3 className="font-bold text-[#6633B4] text-base mb-2">Medical Emergency in Hanoi: What to Know</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Calling 115, Vietnamese phrases, 24/7 ERs, deposits and insurance notice.</p>
            </a>
            <a href="/en/guides/health-insurance-and-medical-costs-in-vietnam-for-foreigners/" className="block bg-white border border-[#E6DFF2] hover:border-[#6633B4] rounded-2xl p-5 transition-colors">
              <h3 className="font-bold text-[#6633B4] text-base mb-2">Health Insurance &amp; Medical Bills in Vietnam</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Compulsory cover, travel &amp; expat plans, direct billing and red invoices.</p>
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="pt-8 border-t border-[#E6DFF2]">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1B3D] mb-4">Frequently asked questions</h2>
          <dl className="faq">
            {FAQS.map((item) => (
              <React.Fragment key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </React.Fragment>
            ))}
          </dl>
        </section>

        <div className="pt-6 border-t border-[#E6DFF2] flex items-center justify-between text-sm text-slate-600">
          <a href="https://antcare.vn/" className="inline-flex items-center gap-1.5 text-[#6633B4] font-semibold hover:underline">
            <span className="material-symbols-outlined text-[18px]">translate</span>
            Tiếng Việt
          </a>
        </div>
      </main>
    </div>
  );
};

export default EnglishLanding;
