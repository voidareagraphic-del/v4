import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ساندویچ پانل سقفی آسه | Roof Aseh Panel',
  description: 'ساندویچ پانل سقفی آسه پانل با هسته PUR یا PIR، عایق حرارتی مناسب، استحکام بالا و مقاومت در برابر آتش.',
};

const features = [
  'عایق حرارتی مناسب و مؤثر',
  'استحکام بسیار خوب',
  'مقاومت بسیار بالا در برابر آتش',
  'سبک بودن سازه و کاهش بار مرده',
  'نصب سریع و آسان',
  'افزایش دوام ساختمان',
  'بهبود عملکرد انرژی در بنا',
  'جایگزین مناسب برای مصالح سنتی',
  'قابلیت اجرای سقف با عملکرد چندگانه',
  'امکان تولید مدل مناسب برای نصب سلول‌های خورشیدی',
];

const specs = [
  { k: 'نوع محصول',  v: 'ساندویچ پانل سقفی' },
  { k: 'نام تجاری',  v: 'RO ASP / Roof Aseh Panel' },
  { k: 'هسته عایق',  v: 'PUR یا PIR' },
  { k: 'چگالی',      v: '240 ± 2 kg/m³' },
  { k: 'مدل‌ها',     v: 'پنج‌گام و سه‌گام' },
  { k: 'کاربرد',     v: 'سوله، انبار، سالن تولید' },
];

const apps = [
  'سوله‌های صنعتی',
  'ساختمان‌های مسکونی',
  'انبارها',
  'سالن‌های تولید',
  'پروژه‌های صنعتی و نیمه‌صنعتی',
  'سازه‌هایی با نیاز به عایق‌کاری حرارتی و وزن پایین',
];

export default function RoofPanelPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero pt-20">
        <div className="absolute inset-0">
          <img src="/images/hero-construction.png" alt="پانل سقفی آسه"
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0D0D1A]/30 via-[#0D0D1A]/80 to-[#0D0D1A]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] via-transparent to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 md:px-16 py-20">
          <div className="flex items-center gap-2 text-[10px] font-mono text-white/40 mb-3">
            <Link href="/" className="hover:text-white transition-colors">خانه</Link>
            <span>/</span>
            <span className="text-[#7AB648]">پانل سقفی</span>
          </div>
          <div className="inline-block px-3 py-1 rounded-full text-[10px] font-mono border mb-4"
            style={{ borderColor: '#7AB64850', color: '#7AB648' }}>
            RO ASP — Roof Aseh Panel
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-5 leading-tight max-w-2xl">
            ساندویچ پانل سقفی آسه
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-xl leading-loose mb-8">
            راهکاری پیشرفته برای پوشش سقف سازه‌های صنعتی و ساختمانی؛ با عایق حرارتی مناسب،
            استحکام بالا، مقاومت در برابر آتش و نصب سریع.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/#contact" className="btn-primary">استعلام قیمت</Link>
            <Link href="/#contact" className="btn-secondary">دریافت مشاوره</Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-[#0a0d16]">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="section-tag">معرفی محصول</span>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-5">
                ساندویچ پانل سقفی چیست و چه کاربردی دارد؟
              </h2>
              <p className="text-white/55 leading-loose mb-5">
                ساندویچ پانل سقفی آسه پانل با هسته‌ی{' '}
                <strong className="text-white">پلی‌یورتان (PUR)</strong> یا{' '}
                <strong className="text-white">پلی‌ایزوسیانورات (PIR)</strong> تولید می‌شود و
                گزینه‌ای مناسب برای پروژه‌هایی است که به عایق‌کاری حرارتی، دوام بالا و اجرای سریع
                نیاز دارند.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { t: 'مدل پنج‌گام', d: 'مناسب پروژه‌های صنعتی با حداکثر عملکرد', c: '#7AB648' },
                  { t: 'مدل سه‌گام',  d: 'سبک‌تر، مناسب مسکونی و تجاری',           c: '#2D4FA3' },
                ].map(({ t, d, c }) => (
                  <div key={t} className="card p-5">
                    <div className="w-8 h-1 rounded-full mb-3" style={{ background: c }} />
                    <div className="font-bold text-white text-sm mb-1">{t}</div>
                    <div className="text-xs text-white/45 leading-relaxed">{d}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img src="/images/section-panel-xray.png" alt="ساختار پانل سقفی"
                className="w-full h-64 object-cover rounded-2xl mb-5" />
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

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <span className="section-tag">مزایا</span>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-8">مزایای ساندویچ پانل سقفی آسه</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {features.map((f) => (
              <div key={f} className="card p-4 flex items-start gap-3">
                <CheckCircle2 size={14} className="text-[#7AB648] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/65 leading-snug">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-16 bg-[#0a0d16]">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="section-tag">کاربردها</span>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-6">
                ساندویچ پانل سقفی برای چه پروژه‌هایی مناسب است؟
              </h2>
              <ul className="space-y-3">
                {apps.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-white/65 text-sm">
                    <ArrowLeft size={13} className="text-[#7AB648] flex-shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <img src="/images/hero-construction.png" alt="کاربرد پانل سقفی"
              className="w-full h-72 object-cover rounded-2xl" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
            برای انتخاب بهترین ساندویچ پانل سقفی، با آسه پانل مشورت کنید
          </h2>
          <p className="text-white/50 mb-8">
            کارشناسان آسه پانل آماده‌اند تا با بررسی نیاز پروژه، بهترین راهکار فنی را پیشنهاد دهند.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/#contact" className="btn-primary">دریافت قیمت</Link>
            <Link href="/#contact" className="btn-secondary">مشاوره تخصصی</Link>
            <Link href="/#products" className="btn-secondary">مشاهده سایر محصولات</Link>
          </div>
        </div>
      </section>
    </>
  );
}

