import { chat, shop, waLink } from '@/data/shop';

/** Ready-made questions. Each opens WhatsApp with the message already typed. */
export default function WhatsAppChat() {
  return (
    <aside aria-label="Ask on WhatsApp" className="overflow-hidden rounded-2xl bg-espresso text-cream shadow-lg shadow-mocha/15 lg:sticky lg:top-24">
      <div className="flex items-center gap-4 p-5 pb-4 sm:px-6">
        <img src="/logo.png" alt="" width="56" height="56" loading="lazy" className="size-14 rounded-full" />
        <div>
          <h3 className="text-xl">Ask us on WhatsApp</h3>
          <p className="text-sm text-sand">{chat.greeting}</p>
        </div>
      </div>
      <ul className="divide-y divide-cream/15 border-y border-cream/15">
        {chat.questions.map((q) => (
          <li key={q.label}>
            <a
              href={waLink(q.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-13 items-center justify-between gap-3 px-5 font-semibold hover:bg-mocha sm:px-6"
            >
              {q.label}
              <svg viewBox="0 0 20 20" className="size-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" aria-hidden="true">
                <path d="M2 10h15M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
      {shop.phone && (
        <p className="px-5 py-4 text-sm text-sand sm:px-6">
          Prefer to talk? Call{' '}
          <a href={`tel:${shop.phone.replace(/[^\d+]/g, '')}`} className="font-bold whitespace-nowrap text-cream underline underline-offset-4">{shop.phone}</a>
        </p>
      )}
    </aside>
  );
}
