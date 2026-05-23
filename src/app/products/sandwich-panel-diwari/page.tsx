import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ساندویچ پانل دیواری آسه | خرید، قیمت و مشخصات فنی',
  description: 'ساندویچ پانل دیواری آسه با هسته PIR/PUR. مدل استاندارد (WAP) و پیچ مخفی (SFP). ضخامت ۳۰ تا ۲۰۰ میلی‌متر.',
};

const advantages = [
  { t: 'وزن سبک',             d: 'کاهش بار مرده ساختمان' },
  { t: 'مقاومت مکانیکی بالا', d: 'دوام طولانی‌مدت' },
  { t: 'عایق‌بندی پیشرفته',   d: 'λ = 0.022 W/m.K' },
  { t: 'نصب سریع',             d: 'کاهش زمان اجرا' },
  { t: 'کاهش هزینه انرژی',    d: 'صرفه‌جویی بلندمدت' },
  { t: 'دوام سازه',            d: 'در برابر عوامل محیطی' },
];

const models = [
  {
    code: 'WAP',
    name: 'ساندویچ پانل دیواری استاندارد',
    color: '#2D4FA3',
    desc: 'مدل استاندارد برای طیف وسیعی از پروژه‌ها. ترکیبی از استحکام، عایق حرارتی و نصب آسان.',
    uses: ['دیوارهای صنعتی', 'سردخانه‌ها', 'مراکز بهداشتی', 'ساختمان‌های تجاری'],
  },
  {
    code: 'SFP',
    name: 'ساندویچ پانل دیواری پیچ مخفی',
    color: '#8B5EA4',
    desc: 'محل اتصال پیچ‌ها زیر اورلپ پنهان می‌شود؛ سطح نهایی نمایی یکپارچه‌تر و زیباتر دارد.',
    uses: ['هتل‌ها', 'مراکز خرید', 'ساختمان‌های اداری', 'پروژه‌های معماری مدرن'],
  },
];

const specs = [
  { k: 'نوع هسته',    v: 'PIR یا PUR' },
  { k: 'ورق‌ها',     v: 'گالوانیزه / آلوزینک / آلومینیوم' },
  { k: 'دانسیته',    v: '240 ± 2 kg/m³' },
  { k: 'ضخامت تولید', v: '30 تا 200 میلی‌متر' },
  { k: 'ضریب هدایت', v: 'λ = 0.022 W/m.K' },
];

export default function WallPanelPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero pt-20">
        <div className="absolute inset-0">
          <img src="/images/section-exterior.png" alt="پانل دیواری آسه"
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0D0D1A]/30 via-[#0D0D1A]/80 to-[#0D0D1A]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] via-transparent to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 md:px-16 py-20">
          <div className="flex items-center gap-2 text-[10px] font-mono text-white/40 mb-3">
            <Link href="/" className="hover:text-white transition-colors">خانه</Link>
            <span>/</span>
            <span className="text-[#2D4FA3]">پانل دیواری</span>
          </div>
          <div className="inline-block px-3 py-1 rounded-full text-[10px] font-mono border mb-4"
            style={{ borderColor: '#2D4FA350', color: '#2D4FA3' }}>
            WA ASP — Wall Aseh Panel
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-5 leading-tight max-w-2xl">
            ساندویچ پانل دیواری آسه
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-xl leading-loose mb-8">
            انتخابی سبک، مقاوم و عایق برای پروژه‌های مدرن. با هسته PIR/PUR، ساختار دو لایه فلزی،
            نصب سریع و وزن سبک.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/#contact" className="btn-blue">استعلام قیمت</Link>
            <Link href="/#contact" className="btn-secondary">دریافت مشاوره فنی</Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-[#0a0d16]">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="section-tag" style={{ color: '#2D4FA3' }}>معرفی</span>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-5">ساندویچ پانل دیواری آسه چیست؟</h2>
              <p className="text-white/55 leading-loose mb-5">
                ساندویچ پانل دیواری آسه یک پوشش ساختمانی پیش‌ساخته است که از{' '}
                <strong className="text-white">دو لایه ورق فلزی</strong> و یک{' '}
                <strong className="text-white">هسته عایق حرارتی</strong> تشکیل می‌شود.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { t: 'PUR', c: '#2D4FA3', d: 'تعادل خوب میان سبک بودن، عایق‌کاری و استحکام. گزینه اقتصادی و قابل اعتماد.' },
                  { t: 'PIR', c: '#7AB648', d: 'عملکرد بهتر در مقاومت حرارتی و شرایط بحرانی. برای پروژه‌های حساس به ایمنی.' },
                ].map(({ t, c, d }) => (
                  <div key={t} className="card p-5">
                    <div className="font-black text-lg mb-2" style={{ color: c }}>{t}</div>
                    <p className="text-xs text-white/50 leading-relaxed">{d}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img src="/images/section-exterior.png" alt="پانل دیواری نصب شده"
                className="w-full h-60 object-cover rounded-2xl mb-5" />
              <div className="card p-6">
                <h3 className="font-bold text-white mb-4 text-sm">مشخصات فنی</h3>
                <table className="w-full text-sm">
                  <tbody>
                    {specs.map(({ k, v }) => (
                      <tr key={k} className="border-b border-white/5">
                        <td className="py-2.5 text-white/45 pl-4">{k}</td>
                        <td className="py-2.5 text-white font-medium text-left">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <span className="section-tag" style={{ color: '#2D4FA3' }}>مزایا</span>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-8">چرا ساندویچ پانل دیواری آسه؟</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {advantages.map(({ t, d }) => (
              <div key={t} className="card p-5">
                <CheckCircle2 size={16} className="text-[#2D4FA3] mb-3" />
                <div className="font-bold text-white text-sm mb-1">{t}</div>
                <div className="text-xs text-white/45">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Models */}
      <section className="py-16 bg-[#0a0d16]">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <span className="section-tag" style={{ color: '#2D4FA3' }}>انواع</span>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-8">انواع ساندویچ پانل دیواری آسه</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {models.map((m) => (
              <div key={m.code} className="card p-7">
                <div
                  className="inline-block px-2.5 py-1 rounded text-[10px] font-mono border mb-4"
                  style={{ borderColor: `${m.color}40`, color: m.color }}
                >
                  {m.code}
                </div>
                <h3 className="font-black text-white text-lg mb-3">{m.name}</h3>
                <p className="text-white/55 text-sm leading-relaxed mb-5">{m.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {m.uses.map((u) => (
                    <span key={u} className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-white/50">{u}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-5 md:px-16">
          <div className="card p-8 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="section-tag" style={{ color: '#2D4FA3' }}>قیمت</span>
                <h2 className="text-2xl font-black text-white mb-4">استعلام قیمت ساندویچ پانل دیواری</h2>
                <ul className="space-y-2">
                  {['نوع هسته عایق', 'ضخامت پانل', 'جنس ورق', 'نوع پروفیل', 'حجم سفارش', 'محل پروژه'].map((i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-white/60">
                      <ArrowLeft size={12} className="text-[#2D4FA3]" />{i}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3">
                <Link href="/#contact" className="btn-blue justify-center py-4">دریافت قیمت روز</Link>
                <Link href="/#contact" className="btn-secondary justify-center py-4">مشاوره تخصصی</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

