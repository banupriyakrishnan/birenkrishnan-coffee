import { shop, waLink } from '@/data/shop';
import LogoMotion from './LogoMotion';

export default function Footer() {
  const insta = shop.instagram.replace('@', '');
  const contact = [
    shop.address && ['Address', shop.address, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.address)}`],
    shop.phone && ['Phone', shop.phone, `tel:${shop.phone.replace(/[^\d+]/g, '')}`],
    shop.email && ['Email', shop.email, `mailto:${shop.email}`],
    insta && ['Instagram', `@${insta}`, `https://instagram.com/${insta}`],
    shop.whatsapp && ['WhatsApp', 'Chat with us', waLink()],
  ].filter(Boolean);

  return (
    <footer className="bg-espresso pb-[calc(3.5rem+env(safe-area-inset-bottom))] text-cream md:pb-0">
      <div className="wrap grid gap-x-12 gap-y-8 pt-14 pb-10 md:grid-cols-[1fr_1.6fr]">
        <div>
          <a href="#top" className="logo-link inline-block rounded-full">
            <LogoMotion className="w-40 md:w-48" />
          </a>
          <p className="mt-6 text-sand">Freshly roasted beans and filter coffee powder.</p>
        </div>
        <div className="grid content-start gap-x-10 gap-y-6 sm:grid-cols-2">
          {contact.map(([label, value, href]) => (
            <div key={label} className="max-w-60">
              <p className="font-bold">{label}</p>
              {href ? (
                <a href={href} className="inline-block py-1.5 text-sand underline underline-offset-4">{value}</a>
              ) : (
                <p className="py-1.5 text-sand">{value}</p>
              )}
            </div>
          ))}
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 font-semibold md:col-start-2">
          <a href="#coffees" className="py-2 hover:underline">Our coffees</a>
          <a href="#how" className="py-2 hover:underline">How it works</a>
          <a href="#faq" className="py-2 hover:underline">FAQ</a>
        </nav>
      </div>
      <div className="border-t border-cream/15">
        <p className="wrap py-5 text-sm md:pr-40 text-sand">© {new Date().getFullYear()} BK Coffee Roasters</p>
      </div>
    </footer>
  );
}
