'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';

const HexLogo = () => (
  <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
    <polygon points="20,2 37,11 37,29 20,38 3,29 3,11"
      stroke="url(#nl)" strokeWidth="1.5" fill="none" />
    <polygon points="20,8 32,15 32,25 20,32 8,25 8,15"
      fill="url(#nl)" opacity="0.12" />
    {([0,1,2,3,4,5] as number[]).map((i) => {
      const angle = (i * 60 - 90) * Math.PI / 180;
      const r = 10;
      const colors = ['#7AB648','#2D4FA3','#8B5EA4','#A8CCE0','#2D4FA3','#7AB648'];
      return (
        <circle
          key={i}
          cx={20 + r * Math.cos(angle)}
          cy={20 + r * Math.sin(angle)}
          r="2.2"
          fill={colors[i]}
        />
      );
    })}
    <defs>
      <linearGradient id="nl" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop stopColor="#7AB648" />
        <stop offset="1" stopColor="#8B5EA4" />
      </linearGradient>
    </defs>
  </svg>
);

const productLinks = [
  { name: 'پانل سقفی', href: '/products/sandwich-panel-saqfi', tag: 'RO ASP' },
  { name: 'پانل دیواری', href: '/products/sandwich-panel-diwari', tag: 'WA ASP' },
  { name: 'پانل سردخانه', href: '/products/sardsakhane', tag: 'CS ASP' },
  { name: 'پانل کلین‌روم', href: '/products/cleanroom', tag: 'CR ASP' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={[
        'fixed top-0 inset-x-0 z-50 transition-all duration-500',
        scrolled ? 'glass-dark shadow-xl' : 'bg-transparent',
      ].join(' ')}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <HexLogo />
            <div>
              <div className="font-black text-white text-base leading-tight">آسه پانل</div>
              <div className="text-[10px] text-[#A8CCE0] leading-none">Aseh Panel Co.</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1 text-sm">
            <Link href="/" className="px-4 py-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all">
              خانه
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setProdOpen(true)}
              onMouseLeave={() => setProdOpen(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                محصولات <ChevronDown size={14} />
              </button>
              {prodOpen && (
                <div className="absolute top-full right-0 mt-1 w-56 glass-dark rounded-xl border border-white/10 overflow-hidden shadow-2xl">
                  {productLinks.map((p) => (
                    <Link
                      key={p.href}
                      href={p.href}
                      className="flex items-center justify-between px-4 py-3 hover:bg-white/5 transition-colors"
                    >
                      <span className="text-white/80 text-sm">{p.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-900/40 text-[#A8CCE0] font-mono">
                        {p.tag}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/#about" className="px-4 py-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all">
              درباره ما
            </Link>
            <Link href="/#contact" className="px-4 py-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all">
              تماس
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/#contact" className="hidden md:flex btn-primary text-sm py-2.5 px-5">
              مشاوره رایگان
            </Link>
            <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass-dark border-t border-white/8 px-5 py-4">
          <Link href="/" onClick={() => setOpen(false)} className="block py-3 text-white/80 border-b border-white/5 text-sm">
            خانه
          </Link>
          <div className="py-2 border-b border-white/5">
            <div className="text-xs text-white/40 mb-2">محصولات</div>
            {productLinks.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 py-2 pr-3 text-sm text-white/70 hover:text-white"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                {p.name}
              </Link>
            ))}
          </div>
          <Link href="/#about" onClick={() => setOpen(false)} className="block py-3 text-white/80 border-b border-white/5 text-sm">
            درباره ما
          </Link>
          <Link href="/#contact" onClick={() => setOpen(false)} className="block py-3 text-white/80 text-sm">
            تماس
          </Link>
          <Link href="/#contact" onClick={() => setOpen(false)} className="mt-4 btn-primary w-full justify-center">
            مشاوره رایگان
          </Link>
        </div>
      )}
    </header>
  );
}

