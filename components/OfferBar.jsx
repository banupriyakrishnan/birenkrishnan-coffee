import { offers, showOffers } from '@/data/shop';
import { OrderButton } from './Order';

/** Slim strip above the header. */
export default function OfferBar() {
  if (!showOffers) return null;
  return (
    <div className="bg-espresso text-cream">
      <div className="wrap flex items-center justify-center gap-3 text-sm sm:text-base">
        <p>
          <strong className="golden-text">{offers.first.percent}% off</strong> your first order
        </p>
        <OrderButton offer="first" className="min-h-11 px-1 text-cream underline underline-offset-4 hover:text-gold">
          Claim offer
        </OrderButton>
      </div>
    </div>
  );
}
