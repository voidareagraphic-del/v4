import React from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ساندویچ پانل کلین‌روم | آسه پانل | HACCP',
  description: 'تولید تخصصی ساندویچ پانل کلین‌روم با قابلیت شستشو و هوابندی کامل. ایده‌آل برای صنایع دارویی، غذایی و آزمایشگاهی.',
};

const features = [
  { t: 'سطح کاملاً بهداشتی',    d: 'مطابق با استانداردهای HACCP (ضد قارچ و ضد باکتری).', c: '#8B5EA4' },
  { t: 'قابلیت شست‌وشوی مداوم', d: 'مقاوم در برابر مواد شوینده شیمیایی و رطوبت بالا.', c: '#7AB648' },
  { t: 'هوابندی دقیق',           d: 'اتصالات فاق و زبانه برای حفظ فشار مثبت/منفی هوا.', c: '#2D4FA3' },
  { t: 'هسته عایق پیشرفته',      d: 'استفاده از PIR (مقاوم در برابر آتش) برای ایمنی حداکثری.', c: '#A8CCE0' },
  { t: 'سطح بدون درز',           d: 'جلوگیری از گیر افتادن ذرات و گرد و غبار.', c: '#8B5EA4' },
];

const industries = [
  { name: 'صنایع داروسازی',   icon: '💊', desc: 'GMP-compliant. دما و رطوبت کنترل‌شده.' },
  { name: 'اتاق‌های عمل',      icon: '🏥', desc: 'استاندارد ISO 7. هوابند مطلق.' },
  { name: 'صنایع غذایی',       icon: '🥛', desc: 'HACCP کامل. شستشوی روزانه.' },
  { name: 'الکترونیک',          icon: '⚡', desc: 'کنترل ذرات معلق. آنتی‌استاتیک.' },
  { name: 'آزمایشگاه‌ها',       icon: '🔬', desc: 'فشار مثبت/منفی. ایزوله کامل.' },
];

const faqs = [
  {
    q: 'آیا پانل‌های کلین‌روم در برابر شست‌وشوی صنعتی مقاوم هستند؟',
    a: 'بله، پوشش ورق‌ها با رنگ‌های مخصوص اپوکسی یا استنلس استیل باعث می‌شود در برابر خوردگی و مواد شوینده مقاوم باشند.',
  },
  {
    q: 'ضخامت مناسب برای اتاق تمیز چیست؟',
    a: 'بسته به کلاس کلین‌روم و نیاز به کنترل دمایی، معمولاً ضخامت‌های ۴۰ تا ۸۰ میلی‌متر پیشنهاد می‌شود که با مشاوره تیم فنی آسه پانل دقیق‌تر تعیین می‌شود.',
  },
];

export default function CleanRoomPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero pt-20">
        <div className="absolute inset-0">
          <img src="/images/hero-manufacturing.png" alt="کلین روم آسه"
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0D0D1A]/30 via-[#0D0D1A]/80 to-[#0D0D1A]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] via-transparent to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 md:px-16 py-20">
          <div className="flex items-center gap-2 text-[10px] font-mono text-white/40 mb-3">
            <Link href="/" className="hover:text-white transition-colors">خانه</Link>
            <span>/</span>
            <span className="text-[#8B5EA4]">پانل کلین‌روم</span>
          </div>
          <div className="inline-block px-3 py-1 rounded-full text-[10px] font-mono border mb-4"
            style={{ borderColor: '#8B5EA450', color: '#8B5EA4' }}>
            CR ASP — Clean Room Aseh Panel
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight max-w-2xl">
            ساندویچ پانل کلین‌روم
          </h1>
          <p className="text-lg font-bold mb-4" style={{ color: '#8B5EA4' }}>
            استانداردترین راهکار برای فضاهای حساس
          </p>
          <p className="text-white/60 max-w-xl leading-loose mb-8">
            ساندویچ پانل‌های کلین‌روم آسه پانل، با ساختار سلول‌بسته و سطوح کاملاً بهداشتی،
            از هرگونه تجمع باکتری و آلودگی جلوگیری کرده و محیطی ایزوله و هوابند فراهم می‌کنند.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/#contact" className="btn-primary">دریافت مشاوره رایگان توسط کارشناس فنی</Link>
            <Link href="/#contact" className="btn-secondary">استعلام قیمت</Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#0a0d16]">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <span className="section-tag" style={{ color: '#8B5EA4' }}>مزایای فنی</span>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-8">مزایای فنی ساندویچ پانل‌های کلین‌روم آسه</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ t, d, c }) => (
              <div key={t} className="card p-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${c}15` }}>
                  <CheckCircle2 size={18} style={{ color: c }} />
                </div>
                <h3 className="font-bold text-white text-sm mb-2">{t}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{d}</p>
              </div>
            ))}
            {/* Specs card */}
            <div className="card p-6">
              <div className="w-10 h-10 rounded-xl bg-[#7AB648]/10 flex items-center justify-center mb-4">
                <span className="text-lg">⚗️</span>
              </div>
              <h3 className="font-bold text-white text-sm mb-3">مشخصات کلی</h3>
              {[
                { k: 'نوع هسته',    v: 'PUR یا PIR' },
                { k: 'ضخامت ورق',  v: '0.5 تا 0.8 mm' },
                { k: 'ضخامت پانل', v: '40 تا 100 mm' },
              ].map(({ k, v }) => (
                <div key={k} className="flex justify-between text-xs py-1.5 border-b border-white/5">
                  <span className="text-white/40">{k}</span>
                  <span className="text-white">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <span className="section-tag" style={{ color: '#8B5EA4' }}>کاربردها</span>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-8">این محصول در چه صنایعی کاربرد دارد؟</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {industries.map(({ name, icon, desc }) => (
              <div key={name} className="card p-5 text-center">
                <div className="text-3xl mb-3">{icon}</div>
                <div className="font-bold text-white text-sm mb-2 leading-snug">{name}</div>
                <div className="text-xs text-white/40 leading-snug">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality */}
      <section className="py-16 bg-[#0a0d16]">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="section-tag" style={{ color: '#8B5EA4' }}>کنترل کیفیت</span>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-5">کیفیت تضمین‌شده در آزمایشگاه آسه</h2>
              <p className="text-white/55 leading-loose mb-6">
                کلیه محصولات کلین‌روم ما قبل از خروج، در آزمایشگاه مجهز آسه تجارت آسیا تست شده
                و گواهی‌نامه یکنواختی کیفیت دریافت می‌کنند.
              </p>
              <div className="flex flex-wrap gap-3">
                {['HACCP', 'ISO 9001', 'EN 14509'].map((c) => (
                  <span key={c} className="px-3 py-1.5 rounded-lg text-xs font-bold border border-white/15 text-white/60">{c}</span>
                ))}
              </div>
            </div>
            <img src="/images/section-panel-xray.png" alt="کنترل کیفیت"
              className="w-full h-72 object-cover rounded-2xl" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-5 md:px-16">
          <span className="section-tag" style={{ color: '#8B5EA4' }}>سوالات متداول</span>
          <h2 className="text-2xl font-black text-white mb-8">سوالات متداول در مورد پانل‌های کلین‌روم</h2>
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

      {/* CTA form */}
      <section className="py-16 bg-[#0a0d16]">
        <div className="max-w-4xl mx-auto px-5 md:px-16">
          <div className="card p-8 md:p-10 text-center">
            <span className="section-tag" style={{ color: '#8B5EA4', justifyContent: 'center' }}>استعلام</span>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">
              استعلام قیمت و دریافت مشاوره مهندسی برای پروژه کلین‌روم
            </h2>
            <p className="text-white/50 mb-8">
              فرم زیر را تکمیل کنید تا کارشناس فنی آسه پانل در اسرع وقت با شما تماس بگیرد.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-right mb-4">
              <div>
                <label className="block text-xs text-white/40 mb-1.5">نام</label>
                <input className="form-input" placeholder="نام شما" />
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5">نام پروژه</label>
                <input className="form-input" placeholder="اختیاری" />
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5">شماره تماس</label>
                <input className="form-input" placeholder="09xx xxx xxxx" />
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5">متراژ تقریبی (m²)</label>
                <input className="form-input" placeholder="مثال: ۵۰۰" />
              </div>
            </div>
            <button className="btn-primary px-10 py-3.5">
              دریافت مشاوره رایگان توسط کارشناس فنی
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

