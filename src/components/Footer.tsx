import Link from 'next/link';

const HexLogo = () => (
  <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
    <polygon points="20,2 37,11 37,29 20,38 3,29 3,11"
      stroke="url(#fl)" strokeWidth="1.5" fill="none" />
    {([0,1,2,3,4,5] as number[]).map((i) => {
      const angle = (i * 60 - 90) * Math.PI / 180;
      const r = 10;
      const colors = ['#7AB648','#2D4FA3','#8B5EA4','#A8CCE0','#2D4FA3','#7AB648'];
      return <circle key={i} cx={20 + r * Math.cos(angle)} cy={20 + r * Math.sin(angle)} r="2" fill={colors[i]} />;
    })}
    <defs>
      <linearGradient id="fl" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop stopColor="#7AB648" /><stop offset="1" stopColor="#8B5EA4" />
      </linearGradient>
    </defs>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-[#070a10] border-t border-white/5">
      <div className="tri-bar" />
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <HexLogo />
              <div className="font-black text-white">آسه پانل</div>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              واحد تخصصی تولید ساندویچ پانل در مجموعه آسه تجارت آسیا، با بیش از ۲۰ سال تجربه در صنعت.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-4">محصولات</h4>
            <ul className="space-y-2.5">
              {[
                ['پانل سقفی', '/products/sandwich-panel-saqfi'],
                ['پانل دیواری', '/products/sandwich-panel-diwari'],
                ['پانل سردخانه', '/products/sardsakhane'],
                ['پانل کلین‌روم', '/products/cleanroom'],
              ].map(([name, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-white/40 hover:text-[#7AB648] transition-colors">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-4">تماس سریع</h4>
            <ul className="space-y-2.5 text-sm text-white/40">
              <li>info@asehpanel.com</li>
              <li>تهران، ایران</li>
              <li className="flex flex-wrap gap-2 pt-2">
                {['EN 14509', 'ISO 9001', 'HACCP'].map((c) => (
                  <span key={c} className="px-2 py-0.5 rounded text-[10px] border border-white/15">{c}</span>
                ))}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8 pt-6 text-center text-xs text-white/25">
          © ۱۴۰۳ آسه پانل — تمامی حقوق محفوظ است
        </div>
      </div>
    </footer>
  );
}

