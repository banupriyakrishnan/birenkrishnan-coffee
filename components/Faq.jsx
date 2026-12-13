import { faqs, shop } from '@/data/shop';
import WhatsAppChat from './WhatsAppChat';

export default function Faq() {
  return (
    <section id="faq" className="bg-sand py-16 md:py-24">
      <div className="wrap">
        <h2 className="text-3xl md:text-[2.75rem] md:leading-tight">Frequently asked questions</h2>
        <p className="mt-3 max-w-xl text-lg text-mocha">Everything about choosing, ordering and paying for your coffee.</p>
        <div className="mt-9 grid items-start gap-8 lg:grid-cols-[1.7fr_1fr]">
          <div className="divide-y divide-sand overflow-hidden rounded-2xl bg-milk shadow-lg shadow-mocha/10">
            {faqs.map((f, i) => (
              // The shared name lets only one answer stay open at a time
              <details key={f.q} name="faq" open={i === 0} className="group">
                <summary className="flex list-none items-center justify-between gap-4 px-5 py-4.5 text-lg font-bold hover:bg-cream sm:px-7 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand text-mocha group-open:bg-mocha group-open:text-white">
                    <svg viewBox="0 0 20 20" className="size-3.5 group-open:rotate-180" aria-hidden="true">
                      <path d="M3 7l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.8" />
                    </svg>
                  </span>
                </summary>
                <p className="max-w-prose px-5 pb-6 text-mocha sm:px-7">{f.a}</p>
              </details>
            ))}
          </div>
          {shop.whatsapp && <WhatsAppChat />}
        </div>
      </div>
    </section>
  );
}
