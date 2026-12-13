import { shop } from '@/data/shop';
import BeansVideo from './BeansVideo';
import LogoMotion from './LogoMotion';
import { OrderButton } from './Order';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-espresso text-cream">
      <BeansVideo shade="bg-espresso/35 md:bg-transparent md:bg-linear-to-r md:from-espresso/70 md:via-espresso/35 md:to-transparent" />
      <div className="wrap relative grid items-center gap-9 pt-10 pb-14 md:grid-cols-2 md:gap-12 md:py-20 lg:gap-20">
        <div className="rise">
          <h1 className="text-[2.5rem] leading-[1.08] sm:text-5xl md:text-[2.2rem] lg:text-[3.5rem]">Your perfect day starts with fresh coffee.</h1>
          <p className="mt-5 max-w-md text-lg lg:text-xl text-cream">
            Roasted in small batches after you order, then delivered {shop.city ? `across ${shop.city}` : 'to your door'}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <OrderButton className="btn-gold min-h-15 w-full gap-3 px-9 text-lg sm:w-auto">
              Order now
              <svg viewBox="0 0 20 20" className="arrow size-5" aria-hidden="true">
                <path d="M2 10h15M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            </OrderButton>
            <a href="#how" className="btn min-h-15 w-full border border-cream/70 text-cream hover:bg-mocha sm:w-auto">How it works</a>
          </div>
        </div>
        <LogoMotion className="mx-auto my-4 w-60 sm:w-72 md:my-0 md:w-full md:max-w-[420px]" />
      </div>
    </section>
  );
}
