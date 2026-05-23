import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: { default: 'آسه پانل | تولید ساندویچ پانل', template: '%s | آسه پانل' },
  description: 'تولیدکننده تخصصی ساندویچ پانل سقفی، دیواری، سردخانه‌ای و کلین‌روم با بیش از ۲۰ سال تجربه',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

