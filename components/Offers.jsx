import { coffees, offers, rupees, showOffers } from '@/data/shop';
import BeansVideo from './BeansVideo';
import { OrderButton } from './Order';

export default function Offers() {
  if (!showOffers) return null;
  const { first, packs } = offers;
  const full = coffees[0].price * packs.min;
  const tickets = [
    { id: 'first', percent: first.percent, title: 'Your first order', text: 'New to BK Coffee? Take this off any coffee, any grind.', action: 'Claim offer' },
    {
      id: 'packs',
      percent: packs.percent,
      title: `${packs.min} packs or more`,
      text: `${packs.min} packs of ${coffees[0].name} come to ${rupees(full - Math.round((full * packs.percent) / 100))} instead of ${rupees(full)}.`,
      action: `Order ${packs.min} packs`,
    },
  ];

  return (
    <section id="offers" className="relative overflow-hidden bg-espresso py-16 text-cream md:py-20">
      <BeansVideo shade="bg-espresso/20" />
      <div className="wrap relative">
        <h2 className="text-3xl md:text-[2.75rem] md:leading-tight">Save on your coffee</h2>
        <ul className="mt-9 grid gap-6 lg:grid-cols-2">
          {tickets.map((t) => (
            <li key={t.id} className="ticket reveal flex text-cream">
              <p className="grid w-28 text-espresso shrink-0 golden place-content-center text-center font-display leading-none font-extrabold sm:w-40">
                <span className="text-4xl sm:text-6xl">{t.percent}%</span>
                <span className="mt-1 text-xl sm:text-2xl">off</span>
              </p>
              <div className="brown-sheen flex flex-1 flex-col items-start p-5 pl-6 sm:p-7 sm:pl-9">
                <h3 className="text-xl sm:text-2xl">{t.title}</h3>
                <p className="mt-1.5 mb-5 text-sand">{t.text}</p>
                <OrderButton offer={t.id} className="btn-gold mt-auto">{t.action}</OrderButton>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-sand">One offer per order. If both fit, you get the bigger one.</p>
      </div>
    </section>
  );
}
