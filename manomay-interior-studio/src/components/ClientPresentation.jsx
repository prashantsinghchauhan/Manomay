import React from 'react';
import { CheckCircle2, ArrowRight, Mail, Phone } from 'lucide-react';
import { CLIENT_BENEFITS } from '../data/manomayData';

export default function ClientPresentation() {
  return (
    <section id="concept-preview" className="scroll-mt-24 border-t border-borderwarm bg-ink py-16 text-sandstone sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Client-Facing Presentation */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full border border-clay/50 bg-clay/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-linen">
              Independent Concept Preview • Not Yet Officially Approved by Manomay
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-parchment sm:text-4xl lg:text-5xl">
              A Better Digital Experience for Manomay
            </h2>
            <p className="mt-3 font-serif text-xl italic text-linen/90">
              &ldquo;Your products. Your ideas. One place to explore.&rdquo;
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {CLIENT_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 rounded-2xl border border-sandstone/15 bg-parchment/5 p-3.5 text-sm text-sandstone/90"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-clay" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="mailto:prashant96.ps@gmail.com?subject=Let's%20Build%20Manomay's%20Digital%20Showroom%20Together"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-clay px-6 text-sm font-semibold text-parchment transition-colors hover:bg-clay-dark"
              >
                <span>Let&apos;s Build This Experience Together</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="text-xs text-sandstone/70">Prepared by Prashant Singh</span>
            </div>
          </div>

          {/* Tasteful Prashant Introduction */}
          <aside className="lg:col-span-5">
            <div className="h-full rounded-3xl border border-sandstone/15 bg-parchment/10 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
                About the Concept Creator
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-parchment">
                Prashant Singh
              </h3>
              <p className="text-sm font-medium text-linen/80">Digital Solutions Consultant</p>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-sandstone/85">
                <p>
                  I build digital solutions that help businesses show their work, reach more customers and make everyday tasks easier.
                </p>
                <p>
                  My work includes website development, business automation, data analytics and AI-powered solutions.
                </p>
                <p>
                  I believe the best way to explain an idea is to build it and let people experience it.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-sandstone/15 pt-5 text-xs">
                <a
                  href="mailto:prashant96.ps@gmail.com"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-sandstone/25 px-3.5 text-sandstone hover:border-clay"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>prashant96.ps@gmail.com</span>
                </a>
                <a
                  href="tel:+919910595673"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-sandstone/25 px-3.5 text-sandstone hover:border-clay"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>+91 99105 95673</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
