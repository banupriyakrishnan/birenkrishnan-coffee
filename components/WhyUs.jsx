import { Bean } from './Illustrations';

const sides = [
  {
    title: 'Supermarket coffee is often old coffee',
    text: 'It is roasted in bulk long before you buy it. Aroma fades the whole time, so your cup tastes flat.',
    path: ['Roasted in bulk', 'Stored', 'On a shelf', 'Your cup'],
    card: 'bg-sand text-espresso',
    line: 'border-[#bfa484]',
    dot: 'bg-[#bfa484]',
    end: 'bg-[#bfa484]',
    bean: { body: '#c4aa8a', shade: '#a08664', light: '#dcc8ae' },
  },
  {
    title: 'We roast after you order',
    text: 'Your coffee goes from our roaster to your kitchen, with no shelf in between. You smell it when you open the pack.',
    path: ['You order', 'We roast', 'Your cup'],
    card: 'bg-espresso text-cream shadow-xl shadow-espresso/25',
    line: 'border-latte',
    dot: 'bg-latte',
    end: 'bg-[#f2b84b]',
    bean: { body: '#7a4526', shade: '#2a140b', light: '#c98a5c' },
  },
];

export default function WhyUs() {
  return (
    <section className="wrap py-16 md:py-24">
      <h2 className="text-3xl md:text-[2.75rem] md:leading-tight">Why BK Coffee</h2>
      <div className="mt-9 grid gap-6 md:grid-cols-2">
        {sides.map((s) => (
          <div key={s.title} className={`reveal flex flex-col rounded-2xl p-7 sm:p-9 ${s.card}`}>
            <div className="flex items-start justify-between gap-5">
              <h3 className="max-w-xs text-2xl leading-snug lg:text-[1.75rem]">{s.title}</h3>
              <Bean {...s.bean} className="-mt-2 w-16 shrink-0 lg:w-20" />
            </div>
            <p className="mt-3 mb-8 max-w-md opacity-85">{s.text}</p>
            <ol className="mt-auto flex">
              {s.path.map((p, i) => {
                const last = i === s.path.length - 1;
                return (
                  <li key={p} className={last ? 'shrink-0' : 'min-w-0 flex-1'}>
                    <div className="flex items-center">
                      <span className={`size-4 shrink-0 rounded-full ${last ? s.end : s.dot}`} />
                      {!last && <span className={`flex-1 border-t-2 border-dashed ${s.line}`} />}
                    </div>
                    <p className="mt-2 pr-3 text-sm leading-tight font-semibold">{p}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
