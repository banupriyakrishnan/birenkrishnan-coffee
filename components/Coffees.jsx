import { coffees, rupees, samplePrices } from '@/data/shop';
import { OrderButton } from './Order';

export default function Coffees() {
  return (
    <section id="coffees" className="bg-sand py-16 md:py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 className="text-3xl md:text-[2.75rem] md:leading-tight">Our coffees</h2>
          {samplePrices && <p className="text-sm text-mocha">Sample prices, shown for layout.</p>}
        </div>
        <ul className="mt-9 grid gap-6 md:grid-cols-3">
          {coffees.map((c, i) => (
            <li key={c.name} className="reveal group flex flex-col overflow-hidden rounded-2xl bg-milk shadow-lg shadow-mocha/15 transition-shadow duration-300 hover:shadow-2xl hover:shadow-mocha/30">
              <div className="overflow-hidden">
                <img
                  src={c.image}
                  alt={`Pack of BK Coffee ${c.name}`}
                  width="864"
                  height="1152"
                  loading="lazy"
                  className="aspect-[5/6] w-full object-cover object-[50%_60%] transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-2xl font-bold">{c.name}</h3>
                <p className="mt-1.5 mb-5 text-mocha">{c.taste}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                  <p className="text-2xl font-extrabold whitespace-nowrap">
                    {rupees(c.price)} <span className="text-sm font-medium text-mocha">{c.weight}</span>
                  </p>
                  <OrderButton coffee={i} aria-label={`Order now: ${c.name}`} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
