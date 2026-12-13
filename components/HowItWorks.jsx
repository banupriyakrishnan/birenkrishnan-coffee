const steps = [
  {
    title: 'Choose your coffee',
    text: 'Pick a coffee, the grind you need and how many packs.',
    icon: <img src="/all-packs.webp" alt="" width="1344" height="756" loading="lazy" className="size-full object-cover" />,
  },
  {
    title: 'We roast it fresh',
    text: 'We roast your order in a small batch, then grind and seal it.',
    icon: <img src="/roasting.webp" alt="" width="1344" height="756" loading="lazy" className="size-full object-cover object-[35%_50%]" />,
  },
  {
    title: 'Delivered to your door',
    text: 'Your pack arrives ready to brew.',
    icon: <img src="/delivery.webp" alt="" width="864" height="617" loading="lazy" className="size-full object-cover" />,
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="wrap py-16 md:py-24">
      <h2 className="text-3xl md:text-[2.75rem] md:leading-tight">How it works</h2>
      <ol className="mt-10 grid gap-7 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="reveal flex items-center gap-5 md:block">
            <div className="aspect-[7/5] w-32 shrink-0 overflow-hidden rounded-xl md:mb-6 md:w-full md:rounded-2xl">{s.icon}</div>
            <div>
              <h3 className="flex items-center gap-3 text-xl font-bold">
                <span className="hidden size-9 shrink-0 place-items-center rounded-full bg-mocha font-sans text-base text-cream md:grid">{i + 1}</span>
                {s.title}
              </h3>
              <p className="mt-2 max-w-xs text-mocha">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
