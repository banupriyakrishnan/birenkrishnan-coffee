'use client';

import { createContext, useContext, useRef, useState } from 'react';
import { coffees, grinds, offers, payments, rupees, shop, showOffers } from '@/data/shop';
import PayPanel from './PayPanel';

const OrderContext = createContext(() => {});

/** Opens the order form. Pass `coffee` (its index) to preselect one, or `offer` ('first' or 'packs') to apply one. */
export function OrderButton({ coffee, offer, onBeforeOpen, className = 'bg-mocha text-white hover:bg-espresso', children = 'Order now', ...rest }) {
  const open = useContext(OrderContext);
  const click = () => {
    onBeforeOpen?.();
    open(coffee, offer);
  };
  return (
    <button type="button" className={`btn ${className}`} onClick={click} {...rest}>
      {children}
    </button>
  );
}

export function OrderProvider({ children }) {
  const dialog = useRef(null);
  const [coffee, setCoffee] = useState(0);
  const [grind, setGrind] = useState(grinds[0]);
  const [buyer, setBuyer] = useState({ name: '', phone: '', address: '', pincode: '', payment: payments[0] });
  const [packs, setPacks] = useState(1);
  const [first, setFirst] = useState(false);
  const [paying, setPaying] = useState(false); // order sent, now showing how to pay

  const item = coffees[coffee];
  const full = item.price * packs;
  // One offer per order: the biggest one that fits
  const offer = showOffers
    ? [
        first && { percent: offers.first.percent, label: 'first order' },
        packs >= offers.packs.min && { percent: offers.packs.percent, label: `${offers.packs.min} packs or more` },
      ]
        .filter(Boolean)
        .sort((a, b) => b.percent - a.percent)[0]
    : undefined;
  const saving = offer ? Math.round((full * offer.percent) / 100) : 0;
  const total = rupees(full - saving);
  const number = shop.whatsapp.replace(/\D/g, '');
  const message = [
    'Hi BK Coffee, I would like to order:',
    `${packs} x ${item.name} (${item.weight})`,
    `Grind: ${grind}`,
    ...(offer ? [`Price: ${rupees(full)}`, `Offer: ${offer.percent}% off, ${offer.label} (−${rupees(saving)})`] : []),
    `Coffee total: ${total}`,
    '',
    `Name: ${buyer.name.trim()}`,
    `Phone: ${buyer.phone.trim()}`,
    `Address: ${buyer.address.trim()}`,
    `Pincode: ${buyer.pincode}`,
    `Payment: ${buyer.payment}`,
  ].join('\n');

  const update = (field) => (e) => setBuyer({ ...buyer, [field]: e.target.value });

  function submit(e) {
    e.preventDefault();
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    if (buyer.payment === payments[0] && (shop.upiId || shop.gpayNumber)) setPaying(true);
  }

  function open(index, claim) {
    if (index !== undefined) setCoffee(index);
    if (claim === 'first') setFirst(true);
    if (claim === 'packs') setPacks((n) => Math.max(n, offers.packs.min));
    setPaying(false);
    dialog.current.showModal();
  }

  const step = 'size-11 rounded-lg border border-latte text-xl font-bold hover:bg-sand disabled:opacity-40';

  return (
    <OrderContext value={open}>
      {children}
      <dialog
        ref={dialog}
        id="order"
        aria-labelledby="order-title"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto max-h-[calc(100dvh-24px)] w-[min(520px,calc(100vw-24px))] rounded-2xl bg-cream text-espresso backdrop:bg-espresso/70"
      >
        {paying && <PayPanel amount={full - saving} onBack={() => setPaying(false)} onDone={() => dialog.current.close()} />}
        <form onSubmit={submit} hidden={paying} className="space-y-4 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="" width="56" height="56" className="size-14" />
              <h2 id="order-title" className="text-2xl">Buy your coffee</h2>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current.close()}
              className="-mr-3 grid size-11 place-items-center rounded-lg hover:bg-sand"
            >
              <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                <path d="M2 2l16 16M18 2L2 18" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            </button>
          </div>

          <label className="block font-semibold">
            Coffee
            <select id="coffee" className="field" value={coffee} onChange={(e) => setCoffee(Number(e.target.value))}>
              {coffees.map((c, i) => (
                <option key={c.name} value={i}>{`${c.name}, ${c.weight}, ${rupees(c.price)}`}</option>
              ))}
            </select>
          </label>

          <label className="block font-semibold">
            Grind
            <select id="grind" className="field" value={grind} onChange={(e) => setGrind(e.target.value)}>
              {grinds.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>

          <div className="flex items-center justify-between font-semibold">
            Packs
            <div className="flex items-center gap-2">
              <button type="button" aria-label="One pack fewer" className={step} disabled={packs < 2} onClick={() => setPacks(packs - 1)}>
                −
              </button>
              <output className="w-8 text-center text-lg font-bold">{packs}</output>
              <button type="button" aria-label="One pack more" className={step} disabled={packs > 19} onClick={() => setPacks(packs + 1)}>
                +
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block font-semibold">
              Your name
              <input id="name" className="field" required autoComplete="name" value={buyer.name} onChange={update('name')} />
            </label>
            <label className="block font-semibold">
              Phone number
              <input
                id="phone"
                className="field"
                type="tel"
                required
                pattern="[0-9+ ]{10,16}"
                title="Enter a phone number with at least 10 digits"
                autoComplete="tel"
                value={buyer.phone}
                onChange={update('phone')}
              />
            </label>
          </div>

          <label className="block font-semibold">
            Delivery address
            <textarea id="address" className="field h-20 resize-none py-2" required autoComplete="street-address" value={buyer.address} onChange={update('address')} />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block font-semibold">
              Pincode
              <input
                id="pincode"
                className="field"
                required
                inputMode="numeric"
                pattern="[1-9][0-9]{5}"
                title="Enter a 6-digit pincode"
                autoComplete="postal-code"
                value={buyer.pincode}
                onChange={update('pincode')}
              />
            </label>
            <label className="block font-semibold">
              Pay by
              <select id="payment" className="field" value={buyer.payment} onChange={update('payment')}>
                {payments.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
          </div>

          {showOffers && (
            <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
              <input id="first-order" type="checkbox" className="size-5 accent-mocha" checked={first} onChange={(e) => setFirst(e.target.checked)} />
              This is my first order ({offers.first.percent}% off)
            </label>
          )}

          <div className="border-t border-latte pt-4 font-semibold">
            {offer && (
              <p className="mb-2 flex justify-between gap-4 text-mocha">
                <span>{offer.percent}% off, {offer.label}</span>
                <span className="whitespace-nowrap">−{rupees(saving)}</span>
              </p>
            )}
            <div className="flex items-baseline justify-between">
              Coffee total
              <span>
                {offer && <s className="mr-2 font-normal text-mocha">{rupees(full)}</s>}
                <output id="total" className="text-2xl font-extrabold">{total}</output>
              </span>
            </div>
          </div>

          <button type="submit" className="btn w-full bg-mocha text-white hover:bg-espresso">
            Buy on WhatsApp
          </button>
          <p className="text-sm text-mocha">
            {number
              ? 'WhatsApp opens with your order filled in. We confirm delivery and payment there.'
              : 'Preview: the shop’s WhatsApp number is not set yet, so WhatsApp will ask who to send this to.'}
          </p>
        </form>
      </dialog>
    </OrderContext>
  );
}
