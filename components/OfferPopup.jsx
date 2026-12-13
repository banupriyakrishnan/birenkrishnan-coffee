'use client';

import { useEffect, useRef } from 'react';
import { coffees, offers, rupees, showOffers } from '@/data/shop';
import BeansVideo from './BeansVideo';
import { OrderButton } from './Order';

const DELAY = 2500;
const KEY = 'bk-offer-seen';
const classic = coffees[0];

/** Opens by itself a few seconds after arrival: once a day for visitors, on every refresh in the preview. */
export default function OfferPopup() {
  const dialog = useRef(null);
  const title = useRef(null);

  useEffect(() => {
    if (!showOffers) return;
    const today = new Date().toDateString();
    try {
      if (process.env.NODE_ENV === 'production' && localStorage.getItem(KEY) === today) return;
    } catch {} // storage can be blocked; the pop-up still works
    const timer = setTimeout(() => {
      if (document.querySelector('dialog[open]')) return; // never interrupt someone who is ordering
      dialog.current.showModal();
      title.current.focus();
      try {
        localStorage.setItem(KEY, today);
      } catch {}
    }, DELAY);
    return () => clearTimeout(timer);
  }, []);

  if (!showOffers) return null;
  const close = () => dialog.current.close();

  return (
    <dialog
      ref={dialog}
      id="offer"
      aria-labelledby="offer-title"
      onClick={(e) => e.target === dialog.current && close()}
      className="pop-in m-auto max-h-[calc(100dvh-16px)] w-[min(400px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-gold bg-espresso text-cream shadow-[0_0_60px_rgb(217_172_85/0.3)] backdrop:bg-espresso/80 sm:w-[min(800px,calc(100vw-48px))]"
    >
      {/* Photo on top on phones, beside the text on wider screens. Sized so the card never needs scrolling. */}
      <div className="relative grid sm:grid-cols-[2fr_3fr]">
        <picture className="relative block h-[min(30dvh,210px)] overflow-hidden sm:h-auto">
          <source media="(min-width: 40rem)" srcSet={classic.image} />
          <img src="/all-packs.webp" alt={`BK Coffee ${classic.name}`} className="absolute inset-0 size-full object-cover object-[50%_60%]" />
        </picture>
        <div className="relative overflow-hidden border-t border-gold sm:border-t-0 sm:border-l">
          <BeansVideo shade="bg-espresso/60" />
          <div className="relative px-6 pt-5 pb-3 text-center sm:px-10 sm:pt-12 sm:pb-8 sm:text-left short:pt-5 short:pb-2">
            <h2 id="offer-title" ref={title} tabIndex={-1} className="outline-none">
              <span className="golden-text inline-block pb-1 text-6xl leading-none sm:text-8xl short:text-6xl">{offers.first.percent}% off</span>
              <span className="block text-2xl sm:text-3xl short:text-2xl">your first order</span>
            </h2>
            <p className="mt-3 text-sand sm:text-lg short:mt-1 short:text-base">
              {classic.name}, {classic.weight}: <s>{rupees(classic.price)}</s>{' '}
              <strong className="whitespace-nowrap text-cream">{rupees(classic.price - Math.round((classic.price * offers.first.percent) / 100))}</strong>
            </p>
            <OrderButton offer="first" onBeforeOpen={close} className="btn-gold mt-5 min-h-14 w-full gap-3 text-lg short:mt-3 short:min-h-12">
              Claim {offers.first.percent}% off
              <svg viewBox="0 0 20 20" className="arrow size-5" aria-hidden="true">
                <path d="M2 10h15M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            </OrderButton>
            <button type="button" onClick={close} className="btn mt-1 w-full font-semibold text-sand hover:text-cream hover:underline">No thanks</button>
          </div>
        </div>
        <button type="button" aria-label="Close offer" onClick={close} className="absolute top-2 right-2 grid size-11 place-items-center rounded-full bg-espresso/80 text-cream hover:bg-mocha">
          <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
            <path d="M2 2l16 16M18 2L2 18" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </button>
      </div>
    </dialog>
  );
}
