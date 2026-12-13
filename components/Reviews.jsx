import { exampleReviews, reviews } from '@/data/shop';
import BeansVideo from './BeansVideo';

const STAR = 'M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z';

function Stars({ value }) {
  const row = (colour) => (
    <svg viewBox="0 0 100 20" className={`h-5 w-25 ${colour}`} fill="currentColor" aria-hidden="true">
      {[0, 20, 40, 60, 80].map((x) => <path key={x} d={STAR} transform={`translate(${x})`} />)}
    </svg>
  );
  return (
    <div role="img" aria-label={`${value} out of 5 stars`} className="relative w-25">
      {row('text-latte/45')}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${value * 20}%` }}>{row('text-[#b8741a]')}</div>
    </div>
  );
}

export default function Reviews() {
  const examples = !reviews.length;
  if (examples && process.env.NODE_ENV === 'production') return null;
  const shown = examples ? exampleReviews : reviews.slice(0, 3);

  return (
    <section id="reviews" className="relative overflow-hidden bg-espresso py-16 text-cream md:py-24">
      <BeansVideo shade="bg-espresso/20" />
      <div className="wrap relative">
        <h2 className="text-3xl md:text-[2.75rem] md:leading-tight">What our customers say</h2>
        <ul className="mt-9 grid gap-6 md:grid-cols-3">
          {shown.map((r) => (
            <li key={r.name + r.text} className="flex flex-col gap-4 rounded-2xl bg-cream p-7 text-espresso">
              {r.stars && <Stars value={r.stars} />}
              {r.title && <h3 className="text-xl leading-snug">{r.title}</h3>}
              <blockquote>“{r.text}”</blockquote>
              <p className="mt-auto font-bold">
                {r.name}
                {r.city && <span className="font-medium text-mocha">, {r.city}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
