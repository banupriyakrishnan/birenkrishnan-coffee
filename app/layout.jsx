import { Bitter, Manrope } from 'next/font/google';
import './globals.css';

// latin-ext carries the ₹ sign
const manrope = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-manrope' });

// Slab serif headings, to match the lettering in the logo
const bitter = Bitter({ subsets: ['latin'], variable: '--font-bitter' });

export const metadata = {
  title: 'BK Coffee | Freshly roasted coffee in Chennai',
  description:
    'Freshly roasted coffee beans and filter coffee powder, roasted after you order and delivered across Chennai.',
};

export const viewport = { themeColor: '#faf3e7' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${bitter.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
