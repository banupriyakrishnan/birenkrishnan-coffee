import { founder, shop, waLink } from '@/data/shop';

export default function Founder() {
  return (
    <section id="founder" className="bg-cream py-12 md:py-16">
      <div className="wrap grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-6 md:gap-x-10 md:gap-y-4 lg:grid-cols-[auto_1fr_auto]">
        <img
          src="/founder-pack.webp"
          alt={`${founder.name || 'Our founder'} holding a pack of BK Coffee Classic Filter Blend`}
          width="600"
          height="800"
          loading="lazy"
          className="h-auto w-32 rounded-xl shadow-lg shadow-espresso/20 md:row-span-2 md:w-44 lg:row-span-1"
        />
        <div className="max-w-md md:self-end lg:self-auto">
          <h2 className="text-2xl leading-tight md:text-4xl">{founder.name || 'Meet our founder'}</h2>
          {founder.name && <p className="mt-1 font-bold text-mocha">Founder, BK Coffee</p>}
          <p className="mt-3 text-mocha md:text-lg">{founder.message}</p>
        </div>
        {shop.whatsapp && (
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn col-span-2 border border-mocha text-mocha hover:bg-mocha hover:text-white md:col-span-1 md:self-start md:justify-self-start lg:self-auto"
          >
            Say hello on WhatsApp
          </a>
        )}
      </div>
    </section>
  );
}
