import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Thermometer } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ساندویچ پانل سردخانه آسه | پایداری دمایی و کاهش هزینه انرژی',
  description: 'ساندویچ پانل سردخانه آسه با هوابندی کامل، ضخامت ۸۰-۲۰۰ میل. مناسب سردخانه زیرصفر، بالای صفر و تونل انجماد.',
};

const advantages = [
  { t: 'عایق حرارتی بی‌رقیب',      d: 'هسته تزریقی PUR/PIR با دانسیته بالا، U-Value را به حداقل می‌رساند.', c: '#A8CCE0' },
  { t: 'هوابندی کامل',               d: 'طراحی فاق و زبانه (Tongue & Groove) مانع از هرگونه تبادل هوا می‌شود.', c: '#7AB648' },
  { t: 'مقاومت در برابر آتش',        d: 'مدل‌های PIR با گرید مقاومت حریق برای سردخانه‌های صنعتی.', c: '#2D4FA3' },
  { t: 'طول عمر بالای هسته',         d: 'بدون افت کیفیت فوم در سال‌ها بهره‌برداری، حتی در دمای زیر صفر.', c: '#8B5EA4' },
  { t: 'مقاومت در برابر رطوبت',      d: 'ورق گالوانیزه با پوشش رنگ کوره مخصوص در محیط‌های پر رطوبت.', c: '#A8CCE0' },
];

const specs = [
  { k: 'ضخامت تولیدی', v: '80 تا 200 میلی‌متر' },
  { k: 'نوع هسته',     v: 'PUR و PIR' },
  { k: 'عرض مفید',     v: '1000 میلی‌متر استاندارد' },
  { k: 'نوع ورق',      v: 'گالوانیزه پیش‌رنگ‌شده UV' },
  { k: 'سیستم اتصال', v: 'فاق و زبانه (T&G)' },
];

const tempRanges = [
  { label: 'سردخانه بالای صفر', temp: '+2°C تا +10°C',  thickness: '80–100 mm',  color: '#7AB648' },
  { label: 'سردخانه زیر صفر',   temp: '-18°C تا -22°C', thickness: '120–150 mm', color: '#2D4FA3' },
  { label: 'تونل انجماد',       temp: '-35°C تا -40°C', thickness: '150–200 mm', color: '#A8CCE0' },
];

const faqs = [
  {
    q: 'برای سردخانه زیر صفر، چه ضخامتی از پانل مناسب است؟',
    a: 'معمولاً برای دمای زیر صفر و تونل‌های انجماد، ضخامت‌های ۱۲۰ تا ۲۰۰ میلی‌متر توصیه می‌شود. برای محاسبه دقیق، با واحد فنی ما تماس بگیرید.',
  },
  {
    q: 'آیا نصب پانل‌های شما به تخصص خاصی نیاز دارد؟',
    a: 'بله، آب‌بندی نهایی در سردخانه‌ها بسیار حساس است. ما دستورالعمل‌های فنی نصب را به تیم اجرایی شما ارائه می‌دهیم.',
  },
  {
    q: 'تفاوت PIR و PUR در چیست؟',
    a: 'اصلی‌ترین تفاوت در مقاومت حرارتی است. PIR مقاومت بسیار بالاتری در برابر حریق دارد و برای سردخانه‌های بزرگ صنعتی پیشنهاد می‌شود.',
  },
];

export default function ColdStoragePage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero pt-20">
        <div className="absolute inset-0">
          <img src="/images/section-coldroom.png" alt="سردخانه صنعتی آسه"
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0D0D1A]/30 via-[#0D0D1A]/80 to-[#0D0D1A]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] via-transparent to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 md:px-16 py-20">
          <div className="flex items-center gap-2 text-[10px] font-mono text-white/40 mb-3">
            <Link href="/" className="hover:text-white transition-colors">خانه</Link>
            <span>/</span>
            <span className="text-[#A8CCE0]">پانل سردخانه</span>
          </div>
          <div className="inline-block px-3 py-1 rounded-full text-[10px] font-mono border mb-4"
            style={{ borderColor: '#A8CCE050', color: '#A8CCE0' }}>
            CS ASP — Cold Storage Aseh Panel
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight max-w-2xl">
            ساندویچ پانل سردخانه‌ای آسه پانل
          </h1>
          <p className="text-xl font-bold mb-4 text-[#A8CCE0]">پایداری دمایی و کاهش هزینه‌های انرژی</p>
          <p className="text-white/60 max-w-xl leading-loose mb-8">
            تنها تولیدکننده ساندویچ پانل با دانش فنی صنعت تبرید. طراحی اختصاصی برای سردخانه‌های
            زیر صفر، بالای صفر و تونل‌های انجماد.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/#contact" className="btn-primary">مشاوره رایگان با کارشناس فنی</Link>
            <Link href="/#contact" className="btn-secondary">دریافت لیست قیمت</Link>
          </div>
        </div>
      </section>

      {/* Why Specialized */}
      <section className="py-20 bg-[#0a0d16]">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="section-tag" style={{ color: '#A8CCE0' }}>چرا تخصصی؟</span>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-5">
                چرا سردخانه‌های صنعتی به پانل‌های تخصصی نیاز دارند؟
              </h2>
              <p className="text-white/55 leading-loose mb-5">
                در صنعت تبرید، ساندویچ پانل فقط یک دیواره نیست؛ بلکه{' '}
                <strong className="text-white">قلب تپنده سردخانه</strong> است. ضعیف بودن
                عایق‌بندی یا نشت هوا به معنای فشار مضاعف به کمپرسور و قبض‌های برق نجومی است.
              </p>
              <p className="text-white/55 leading-loose">
                در آسه پانل، با سابقه ۲۰ ساله در صنعت تبرید، می‌دانیم که کوچک‌ترین خطای
                مهندسی در انتخاب پانل، یعنی از دست رفتن سرمایه شما.
              </p>
            </div>
            <img src="/images/hero-corridor.png" alt="سردخانه صنعتی"
              className="w-full h-72 object-cover rounded-2xl" />
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <span className="section-tag" style={{ color: '#A8CCE0' }}>مزایا</span>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-8">مزایای رقابتی ساندویچ پانل سردخانه‌ای آسه</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {advantages.map(({ t, d, c }) => (
              <div key={t} className="card p-6">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: `${c}18` }}>
                  <CheckCircle2 size={16} style={{ color: c }} />
                </div>
                <h3 className="font-bold text-white text-sm mb-2">{t}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs + Temp Guide */}
      <section className="py-16 bg-[#0a0d16]">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <span className="section-tag" style={{ color: '#A8CCE0' }}>مشخصات</span>
              <h2 className="text-2xl font-black text-white mb-6">مشخصات فنی و تنوع تولید</h2>
              <div className="card p-6">
                <table className="w-full text-sm">
                  <tbody>
                    {specs.map(({ k, v }) => (
                      <tr key={k} className="border-b border-white/5">
                        <td className="py-3 text-white/45 pl-4">{k}</td>
                        <td className="py-3 text-white font-medium text-left">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div>
              <span className="section-tag" style={{ color: '#A8CCE0' }}>راهنمای ضخامت</span>
              <h2 className="text-2xl font-black text-white mb-6">انتخاب ضخامت بر اساس دما</h2>
              <div className="flex flex-col gap-4">
                {tempRanges.map(({ label, temp, thickness, color }) => (
                  <div key={label} className="card p-5 flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}15` }}>
                      <Thermometer size={20} style={{ color }} />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-white text-sm">{label}</div>
                      <div className="text-xs text-white/45 mt-0.5">{temp}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-white/30 mb-0.5">ضخامت</div>
                      <div className="font-mono text-sm font-bold" style={{ color }}>{thickness}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-5 md:px-16">
          <span className="section-tag" style={{ color: '#A8CCE0' }}>سوالات متداول</span>
          <h2 className="text-2xl font-black text-white mb-8">سوالات پرتکرار مشتریان</h2>
          <div className="flex flex-col gap-4">
            {faqs.map(({ q, a }) => (
              <div key={q} className="card p-6">
                <h3 className="font-bold text-white mb-3 text-sm">{q}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0a0d16]">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
            استعلام قیمت و دریافت مشاوره مهندسی
          </h2>
          <p className="text-white/50 mb-8">
            مهندسین ما بر اساس دمای کاری و اقلیم منطقه شما، بهینه‌ترین ضخامت را پیشنهاد می‌دهند.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/#contact" className="btn-primary">مشاوره رایگان با کارشناس فنی</Link>
            <Link href="/#contact" className="btn-secondary">دریافت لیست قیمت</Link>
          </div>
        </div>
      </section>
    </>
  );
}

