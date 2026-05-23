import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Layers, Shield, Snowflake, Wind, Phone, Mail, MapPin, Clock, ArrowLeft } from 'lucide-react';

/* ── tiny helpers (no CSS custom props / no "as any") ─────────────────── */

interface TagProps {
  color?: string;
  children: React.ReactNode;
}
function Tag({ color = '#7AB648', children }: TagProps) {
  return (
    <span className="section-tag" style={{ color }}>
      {children}
    </span>
  );
}

interface BadgeProps { children: React.ReactNode; color: string; }
function Badge({ children, color }: BadgeProps) {
  return (
    <span
      className="inline-block px-3 py-1 rounded-full text-[10px] font-mono border mb-4"
      style={{ borderColor: `${color}50`, color }}
    >
      {children}
    </span>
  );
}

/* ── Hero ─────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/hero-corridor.png" alt="سردخانه صنعتی آسه پانل"
          className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#0D0D1A]/40 via-[#0D0D1A]/65 to-[#0D0D1A]/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] via-transparent to-[#0D0D1A]/50" />
      </div>
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 md:px-16 pt-28 pb-20 w-full">
        <div className="max-w-2xl">
          <Tag>بیش از ۲۰ سال تجربه</Tag>

          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-5">
            <span className="block text-white">ساندویچ پانل آسه؛</span>
            <span
              className="block"
              style={{
                background: 'linear-gradient(90deg,#7AB648,#A8CCE0,#2D4FA3)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              راهکار مطمئن برای ساخت‌وساز
            </span>
          </h1>

          <p className="text-white/60 text-base md:text-lg leading-loose mb-10 max-w-xl">
            آسه پانل با تکیه بر تجربه‌ی بیش از ۲۰ ساله‌ی مجموعه آسه تجارت آسیا، تولیدکننده تخصصی
            انواع ساندویچ پانل سقفی، دیواری، سردخانه‌ای و کلین‌روم است.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/#contact" className="btn-primary">مشاوره و استعلام قیمت</Link>
            <Link href="/#products" className="btn-secondary">مشاهده محصولات</Link>
          </div>

          <div className="mt-14 inline-flex rounded-2xl overflow-hidden glass-dark border border-white/10">
            {[
              { n: '۲۰+', l: 'سال تجربه' },
              { n: '۵۰۰+', l: 'پروژه' },
              { n: '۸۰۰K', l: 'm² سالانه' },
            ].map((s, i) => (
              <div key={s.l} className={['px-7 py-5 text-center', i < 2 ? 'border-l border-white/10' : ''].join(' ')}>
                <div className="text-2xl font-black text-[#A8CCE0]">{s.n}</div>
                <div className="text-xs text-white/45">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Brand Intro ──────────────────────────────────────────────────────── */
function BrandIntro() {
  return (
    <section className="py-20 bg-[#0a0d16]">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <Tag>آسه پانل</Tag>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-5 leading-tight">
              تخصص در تولید ساندویچ پانل با رویکردی نوآورانه
            </h2>
            <p className="text-white/55 text-base leading-loose mb-6">
              آسه پانل، واحد تخصصی تولید ساندویچ پانل در مجموعه{' '}
              <strong className="text-white">آسه تجارت آسیا</strong> است؛ مجموعه‌ای با بیش از دو
              دهه سابقه در صنعت برودت و تهویه مطبوع.
            </p>
            <p className="text-white/55 text-base leading-loose mb-8">
              ما در آسه پانل، صرفاً تولیدکننده نیستیم؛ بلکه برای هر پروژه، راهکاری متناسب با
              شرایط اقلیمی، الزامات فنی، استانداردهای ایمنی و نیاز واقعی کارفرما ارائه می‌دهیم.
            </p>
            <div className="flex gap-3 flex-wrap">
              {['Bitzer', 'Copeland', 'Danfoss', 'Embraco'].map((b) => (
                <span key={b} className="px-3 py-1.5 rounded-lg glass text-xs text-white/60 border border-white/10">{b}</span>
              ))}
            </div>
          </div>

          <div className="relative">
            <img src="/images/section-panel-xray.png" alt="ساختار ساندویچ پانل"
              className="w-full h-72 object-cover rounded-2xl" />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#0a0d16] via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 glass-dark rounded-xl p-4 border border-white/10">
              <div className="flex gap-4 text-xs text-white/60">
                <span>✓ هسته PUR / PIR</span>
                <span>✓ ورق گالوانیزه</span>
                <span>✓ خط تولید پیوسته</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Why ASEH ─────────────────────────────────────────────────────────── */
function WhyAseh() {
  const advantages = [
    'وزن سبک و نصب آسان',
    'استحکام بالا و دوام طولانی‌مدت',
    'عایق حرارتی مؤثر و پایدار',
    'مقاومت مناسب در برابر آتش',
    'عدم تغییر رنگ در برابر UV',
    'مقاومت در برابر شرایط نامساعد جوی',
    'سطح بهداشتی برای محیط‌های حساس',
    'سازگار با محیط زیست',
    'تنوع در طرح، رنگ و کاربرد',
    'قابلیت اجرای سازه‌های هوابند',
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/hero-manufacturing.png" alt="" className="w-full h-full object-cover opacity-[0.08]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D1A] via-[#0D0D1A]/92 to-[#0D0D1A]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-5 md:px-16">
        <div className="text-center mb-12">
          <Tag>مزایا</Tag>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">چرا ساندویچ پانل آسه انتخاب مناسبی است؟</h2>
          <p className="text-white/50 max-w-2xl mx-auto text-base leading-relaxed">
            با افزایش هزینه انرژی و سخت‌گیرانه‌تر شدن استانداردهای ایمنی، آسه پانل با خط تولید
            پیوسته و سیستم‌های کنترل تمام‌اتوماتیک، کیفیت یکنواخت و عملکرد مطمئن را ارائه می‌دهد.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {advantages.map((a) => (
            <div key={a} className="card p-4 flex items-start gap-3">
              <CheckCircle2 size={15} className="text-[#7AB648] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-white/70 leading-snug">{a}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Products ─────────────────────────────────────────────────────────── */
function Products() {
  const prods = [
    {
      icon: Layers, color: '#7AB648', name: 'ساندویچ پانل سقفی', tag: 'RO ASP',
      href: '/products/sandwich-panel-saqfi',
      desc: 'با هسته PUR یا PIR. مناسب سوله، انبار و کارخانه. مدل پنج‌گام و سه‌گام.',
      features: ['عایق حرارتی بالا', 'استحکام زیاد', 'مقاومت آتش', 'نصب سریع'],
    },
    {
      icon: Shield, color: '#2D4FA3', name: 'ساندویچ پانل دیواری', tag: 'WA ASP',
      href: '/products/sandwich-panel-diwari',
      desc: 'مدل استاندارد (WAP) و پیچ مخفی (SFP). ضخامت ۳۰ تا ۲۰۰ میلی‌متر.',
      features: ['نمای زیبا', 'وزن سبک', 'پیچ مخفی اختیاری', 'دوام بالا'],
    },
    {
      icon: Snowflake, color: '#A8CCE0', name: 'ساندویچ پانل سردخانه', tag: 'CS ASP',
      href: '/products/sardsakhane',
      desc: 'هوابند کامل. ضخامت ۸۰ تا ۲۰۰ میل. برای سردخانه زیرصفر تا +۱۵°C.',
      features: ['هوابندی کامل', 'راندمان بالا', 'فاق و زبانه', 'مقاوم رطوبت'],
    },
    {
      icon: Wind, color: '#8B5EA4', name: 'ساندویچ پانل کلین‌روم', tag: 'CR ASP',
      href: '/products/cleanroom',
      desc: 'سطح HACCP. بدون درز. مقاوم شستشو شیمیایی. برای دارویی و غذایی.',
      features: ['استاندارد HACCP', 'ضدباکتری', 'قابل شستشو', 'بدون درز'],
    },
  ];

  return (
    <section id="products" className="py-20 bg-[#0a0d16]">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <Tag>محصولات</Tag>
            <h2 className="text-3xl md:text-4xl font-black text-white">انواع ساندویچ پانل آسه پانل</h2>
          </div>
          <p className="text-white/45 text-sm max-w-sm">
            هر محصول با توجه به نوع پروژه و نیاز فنی طراحی و تولید می‌شود.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {prods.map((p) => {
            const Icon = p.icon;
            return (
              <Link key={p.href} href={p.href} className="card p-7 group flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${p.color}18` }}
                  >
                    <Icon size={22} style={{ color: p.color }} />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono mb-1" style={{ color: p.color }}>{p.tag}</div>
                    <h3 className="text-lg font-black text-white leading-snug">{p.name}</h3>
                  </div>
                </div>
                <p className="text-white/50 text-sm leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.features.map((f) => (
                    <span key={f} className="text-[11px] px-2.5 py-1 rounded-full border border-white/10 text-white/50">{f}</span>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-sm font-bold group-hover:gap-3 transition-all" style={{ color: p.color }}>
                  مشاهده محصول <ArrowLeft size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Applications ─────────────────────────────────────────────────────── */
function Applications() {
  const apps = [
    { fa: 'سردخانه‌های صنعتی', img: '/images/section-coldroom.png' },
    { fa: 'کارخانه و سوله',    img: '/images/hero-manufacturing.png' },
    { fa: 'مراکز بهداشتی',     img: '/images/section-panel-xray.png' },
    { fa: 'پروژه‌های عمرانی',  img: '/images/hero-construction.png' },
    { fa: 'ساختمان پیش‌ساخته', img: '/images/section-exterior.png' },
    { fa: 'فضاهای هوابند',     img: '/images/hero-corridor.png' },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="text-center mb-12">
          <Tag>کاربردها</Tag>
          <h2 className="text-3xl md:text-4xl font-black text-white">ساندویچ پانل آسه مناسب چه پروژه‌هایی است؟</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {apps.map((a) => (
            <div key={a.fa} className="relative rounded-2xl overflow-hidden h-40 group cursor-default">
              <img src={a.img} alt={a.fa}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A]/88 via-[#0D0D1A]/20 to-transparent" />
              <div className="absolute bottom-4 right-4 font-bold text-white text-sm">{a.fa}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Quality ──────────────────────────────────────────────────────────── */
function Quality() {
  return (
    <section className="py-20 bg-[#0a0d16]">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <Tag color="#2D4FA3">کیفیت</Tag>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-5 leading-tight">
              کیفیت ساخت در آسه پانل چگونه تضمین می‌شود؟
            </h2>
            <p className="text-white/55 leading-loose mb-6">
              آسه پانل با بهره‌گیری از{' '}
              <strong className="text-white">خط تولید پیوسته (Continuous)</strong> و کنترل خودکار
              فرآیند تولید، محصولی با کیفیت یکنواخت و قابل اعتماد ارائه می‌دهد.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { t: 'تعهد',      d: 'در قبال کیفیت محصول', c: '#7AB648' },
                { t: 'شفافیت',    d: 'در ارائه اطلاعات فنی', c: '#2D4FA3' },
                { t: 'مسئولیت',   d: 'در همراهی با پروژه',   c: '#8B5EA4' },
              ].map(({ t, d, c }) => (
                <div key={t} className="card p-4 text-center">
                  <div className="text-lg font-black mb-1" style={{ color: c }}>{t}</div>
                  <div className="text-xs text-white/40 leading-snug">{d}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src="/images/hero-construction.png" alt="خط تولید آسه پانل"
              className="w-full h-80 object-cover rounded-2xl" />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#0a0d16] via-transparent to-transparent" />
            <div className="absolute top-5 right-5 glass-dark rounded-xl px-4 py-3 border border-white/10">
              <div className="text-[#7AB648] font-black text-lg">ISO 9001</div>
              <div className="text-xs text-white/40">تضمین کیفیت</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── About ────────────────────────────────────────────────────────────── */
function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="text-center mb-12">
          <Tag color="#8B5EA4">درباره ما</Tag>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">تجربه‌ای که به تولید رسیده است</h2>
          <p className="text-white/50 max-w-3xl mx-auto text-base leading-loose">
            داستان آسه پانل از جایی شروع می‌شود که بسیاری از پروژه‌های صنعتی با آن درگیرند:
            انتخاب تجهیزات و مصالحی که واقعاً قابل اعتماد باشند.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            {
              t: 'از تأمین تجهیزات...',
              c: '#7AB648',
              d: 'مجموعه آسه تجارت آسیا فعالیت خود را بیش از دو دهه پیش در حوزه تأمین تجهیزات و قطعات صنعت برودت و تهویه مطبوع آغاز کرد.',
            },
            {
              t: '...تا راهکار مهندسی',
              c: '#2D4FA3',
              d: 'با همین نگاه، فعالیت‌ها به‌تدریج فراتر از تأمین تجهیزات رفت و حوزه‌هایی مانند مشاوره مهندسی، خدمات فنی و تعمیرات تخصصی را نیز دربر گرفت.',
            },
            {
              t: 'آسه پانل امروز',
              c: '#8B5EA4',
              d: 'آسه پانل با هدف تکمیل زنجیره خدمات و پاسخ‌گویی دقیق‌تر به نیاز پروژه‌های ساختمانی، صنعتی و سردخانه‌ای راه‌اندازی شد.',
            },
          ].map(({ t, c, d }) => (
            <div key={t} className="card p-7">
              <div className="w-10 h-1.5 rounded-full mb-4" style={{ background: c }} />
              <h3 className="font-black text-white text-lg mb-3 leading-snug">{t}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{d}</p>
            </div>
          ))}
        </div>

        <div className="relative rounded-2xl overflow-hidden">
          <img src="/images/section-exterior.png" alt="" className="w-full h-52 object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(45,79,163,0.9),rgba(139,94,164,0.85))' }} />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-3">آسه پانل؛ شریک فنی پروژه‌های شما</h3>
            <p className="text-white/75 max-w-xl text-sm leading-relaxed mb-5">
              ما باور داریم موفقیت یک پروژه فقط به محصول وابسته نیست؛ بلکه به انتخاب راهکار درست،
              مشاوره فنی دقیق و پشتیبانی قابل اعتماد نیز بستگی دارد.
            </p>
            <Link href="/#contact" className="btn-primary">ارتباط با کارشناسان ما</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Contact ──────────────────────────────────────────────────────────── */
function Contact() {
  const infoItems = [
    { icon: Phone,  label: 'تلفن تماس',   val: '(تکمیل می‌شود)' },
    { icon: Mail,   label: 'ایمیل',        val: 'info@asehpanel.com' },
    { icon: MapPin, label: 'آدرس',         val: 'تهران، ایران' },
    { icon: Clock,  label: 'ساعات کاری',   val: 'شنبه تا چهارشنبه ۸–۱۷' },
  ];

  return (
    <section id="contact" className="py-20 bg-[#0a0d16]">
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="text-center mb-12">
          <Tag>تماس با ما</Tag>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
            برای شروع یک همکاری فنی با ما در ارتباط باشید
          </h2>
          <p className="text-white/50">
            اگر به دنبال انتخاب مناسب‌ترین ساندویچ پانل هستید، کارشناسان آسه پانل آماده پاسخ‌گویی هستند.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-4">
            {infoItems.map(({ icon: Icon, label, val }) => (
              <div key={label} className="card px-5 py-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#7AB648]/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-[#7AB648]" />
                </div>
                <div>
                  <div className="text-[11px] text-white/40 mb-0.5">{label}</div>
                  <div className="text-sm text-white font-medium">{val}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3 glass-dark rounded-2xl p-7 border border-white/8">
            <h3 className="font-bold text-white mb-5">فرم درخواست مشاوره</h3>
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-white/45 mb-1.5">نام و نام خانوادگی</label>
                  <input className="form-input" placeholder="علی احمدی" />
                </div>
                <div>
                  <label className="block text-xs text-white/45 mb-1.5">شماره تماس</label>
                  <input className="form-input" placeholder="09xx xxx xxxx" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/45 mb-1.5">نوع پانل مورد نیاز</label>
                <select className="form-input">
                  <option value="">انتخاب کنید...</option>
                  <option>پانل سقفی</option>
                  <option>پانل دیواری استاندارد</option>
                  <option>پانل دیواری پیچ مخفی</option>
                  <option>پانل سردخانه</option>
                  <option>پانل کلین‌روم</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-white/45 mb-1.5">متراژ تقریبی (m²)</label>
                <input className="form-input" placeholder="مثال: ۲۰۰۰" />
              </div>
              <div>
                <label className="block text-xs text-white/45 mb-1.5">توضیحات</label>
                <textarea rows={3} className="form-input resize-none" placeholder="شرایط پروژه، اقلیم، بازه زمانی..." />
              </div>
              <button className="btn-primary w-full justify-center py-3.5">
                دریافت مشاوره رایگان توسط کارشناس فنی
              </button>
              <p className="text-center text-xs text-white/30">
                کارشناسان ما در کوتاه‌ترین زمان با شما تماس می‌گیرند.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Page ─────────────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <WhyAseh />
      <Products />
      <Applications />
      <Quality />
      <About />
      <Contact />
    </>
  );
}

