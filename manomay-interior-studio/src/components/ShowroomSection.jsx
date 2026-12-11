import React from 'react';
import { MapPin, Phone, Clock, Mail, MessageCircle, ExternalLink, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/manomayData';

export default function ShowroomSection() {
  return (
    <section id="showroom" className="scroll-mt-24 border-t border-borderwarm bg-parchment py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
              Visit In Person
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
              Come and Explore Our Showroom.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Screens can show colours, but real fabrics, wallpapers, and wood textures feel different in your hand. Drop by our Sector 5 studio in Gurugram, bring a photo of your room, and we will help you pick calmly.
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-ink">Showroom Address</p>
                  <p className="text-sm text-muted">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-ink">Opening Hours</p>
                  <p className="text-sm text-muted">{BUSINESS_INFO.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-ink">Phone &amp; WhatsApp</p>
                  <a href={BUSINESS_INFO.phoneHref} className="text-sm font-medium text-clay hover:underline">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-ink">Email</p>
                  <a href={BUSINESS_INFO.emailHref} className="text-sm font-medium text-ink hover:text-clay">
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-sandstone transition-colors hover:bg-clay"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Get Google Maps Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-clay bg-clay/10 px-6 text-sm font-semibold text-clay-dark transition-colors hover:bg-clay hover:text-parchment"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Plan a Showroom Visit</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-borderwarm bg-sandstone p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-ink">
                Trusted by Gurugram Homeowners
              </h3>
              <p className="mt-2 text-sm text-muted">
                Public ratings listed separately by platform (verified December 2026):
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {BUSINESS_INFO.ratings.map((item) => (
                  <div key={item.platform} className="rounded-2xl border border-borderwarm bg-parchment p-4">
                    <div className="flex items-center gap-1.5 text-clay">
                      <Star className="h-4 w-4 fill-clay" aria-hidden="true" />
                      <span className="text-lg font-bold text-ink">{item.score}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-ink">{item.platform}</p>
                    <p className="text-xs text-muted">{item.count}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-linen/80 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-clay">
                  What Customers Often Praise on Google
                </p>
                <ul className="mt-2.5 space-y-2 text-sm text-ink/90">
                  <li>• Wide variety of interior materials and designs to choose from.</li>
                  <li>• Helpful planning and friendly customer service in Sector 5.</li>
                  <li>• Reasonable cost with strong everyday quality.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
