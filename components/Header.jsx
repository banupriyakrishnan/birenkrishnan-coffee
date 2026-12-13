'use client';

import { useState } from 'react';
import Logo from './Logo';
import { OrderButton } from './Order';

const links = [
  ['Our coffees', '#coffees'],
  ['How it works', '#how'],
  ['FAQ', '#faq'],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-sand bg-cream">
      <div className="wrap flex h-18 items-center gap-3 md:gap-8">
        <Logo className="mr-auto" />
        <nav
          id="nav"
          aria-label="Main"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col border-b border-sand bg-cream px-5 pb-4 sm:px-8 md:static md:flex md:flex-row md:gap-8 md:border-0 md:p-0`}
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="py-3 font-semibold hover:text-mocha hover:underline hover:underline-offset-8"
            >
              {label}
            </a>
          ))}
        </nav>
        <OrderButton className="bg-mocha px-4 text-white hover:bg-espresso sm:px-6" />
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
          className="-mr-3 grid size-11 place-items-center md:hidden"
        >
          <svg viewBox="0 0 22 22" className="size-5.5" aria-hidden="true">
            <path d="M1 5h20M1 11h20M1 17h20" stroke="currentColor" strokeWidth="2.2" />
          </svg>
        </button>
      </div>
    </header>
  );
}
