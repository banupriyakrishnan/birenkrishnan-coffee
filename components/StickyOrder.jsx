'use client';

import { useEffect, useState } from 'react';
import { OrderButton } from './Order';

/** Logo button that stays in the corner once the visitor scrolls past the hero. Phones get MobileBar instead. */
export default function StickyOrder() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => setShow(window.scrollY > 450);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  if (!show) return null;

  return (
    <OrderButton
      id="sticky-order"
      aria-label="Order coffee now"
      className="fixed right-4 bottom-4 z-30 gap-3 max-md:hidden rounded-full border-2 border-cream bg-mocha py-1 pr-6 pl-1 text-lg text-cream shadow-lg shadow-espresso/30 hover:bg-espresso sm:right-6 sm:bottom-6"
    >
      <img src="/logo.png" alt="" width="60" height="60" className="size-15 rounded-full" />
      Order now
    </OrderButton>
  );
}
