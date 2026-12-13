import { shop } from '@/data/shop';

// bean, flame, delivery box
const icons = [
  'M12 3c5 0 8 4 8 9s-3 9-8 9-8-4-8-9 3-9 8-9zM12 3c-4 5 4 13 0 18',
  'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-4 1-8z',
  'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
];

export default function TrustStrip() {
  const points = [
    shop.region ? `Beans from ${shop.region}` : 'Whole beans and filter powder',
    shop.roastDay ? `Roasted every ${shop.roastDay}` : 'Roasted in small batches',
    shop.city ? `Delivered across ${shop.city}` : 'Delivered to your door',
  ];

  return (
    <section aria-label="Why people trust our coffee" className="bg-latte text-espresso">
      <ul className="wrap flex flex-col justify-between gap-2 py-5 font-semibold sm:flex-row sm:gap-6">
        {points.map((p, i) => (
          <li key={p} className="flex items-center gap-2.5">
            <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              <path d={icons[i]} />
            </svg>
            {p}
          </li>
        ))}
      </ul>
    </section>
  );
}
