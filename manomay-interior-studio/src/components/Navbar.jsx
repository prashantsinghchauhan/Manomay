import React, { useState } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/manomayData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Inspiration', href: '#inspiration' },
  { label: 'Showroom', href: '#showroom' },
  { label: 'Get a Quote', href: '#quote' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-borderwarm bg-sandstone/95 backdrop-blur-md">
      <div className="bg-ink px-4 py-2 text-center text-xs text-sandstone">
        <span>Independent Digital Showroom Concept Preview for Manomay – The Interior Studio</span>
        <span className="mx-2 opacity-50">•</span>
        <a href="#concept-preview" className="underline decoration-clay underline-offset-2 hover:text-linen">
          Prepared by Prashant Singh
        </a>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex flex-col focus:outline-none">
          <span className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Manomay
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            The Interior Studio • Gurugram
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/85 transition-colors hover:text-clay"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-borderwarm bg-parchment px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-clay hover:text-clay"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-clay px-5 py-2 text-sm font-semibold text-parchment transition-colors hover:bg-clay-dark"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-borderwarm bg-parchment text-ink lg:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-borderwarm bg-parchment px-4 pb-5 pt-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-ink hover:bg-linen"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-borderwarm bg-sandstone px-4 py-2 text-sm font-medium text-ink"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-clay px-4 py-2 text-sm font-semibold text-parchment"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
