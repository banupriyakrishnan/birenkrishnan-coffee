import { OrderButton } from './Order';

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-espresso text-cream">
      {/* Photo sits below the text on phones and fills the section on larger screens */}
      <img
        src="/flat-lay.webp"
        alt=""
        width="1344"
        height="756"
        loading="lazy"
        className="absolute inset-x-0 bottom-0 h-[58%] w-full object-cover object-[72%_50%] md:h-full md:object-[50%_85%]"
      />
      <div className="absolute inset-0 bg-linear-to-b from-espresso from-42% via-espresso/40 via-60% to-transparent md:bg-linear-to-r md:from-espresso/95 md:from-15% md:via-espresso/75 md:via-42% md:to-transparent md:to-75%" />
      <div className="wrap relative flex min-h-[720px] items-start pt-16 md:min-h-[600px] md:items-center md:py-20">
        <div className="w-full">
          <h2 className="max-w-lg text-4xl leading-tight md:max-w-72 md:text-5xl lg:max-w-96 lg:text-6xl">Wake up to fresher coffee.</h2>
          <p className="mt-4 mb-8 max-w-md text-lg text-balance text-cream">Pick your coffee and grind. We roast it and bring it to your door.</p>
          <OrderButton className="btn-gold min-h-15 w-full gap-3 px-9 text-lg sm:w-auto">
            Order now
            <svg viewBox="0 0 20 20" className="arrow size-5" aria-hidden="true">
              <path d="M2 10h15M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" />
            </svg>
          </OrderButton>
        </div>
      </div>
    </section>
  );
}
