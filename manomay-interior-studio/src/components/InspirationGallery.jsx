import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { INSPIRATION_ITEMS } from '../data/manomayData';
import MaterialVisual from './MaterialVisual';

const ROOM_TABS = ['All', 'Living Room', 'Bedroom', 'Kitchen', 'Office', 'Feature Walls', 'Windows', 'Flooring'];

export default function InspirationGallery({ onEnquireProduct }) {
  const [activeTab, setActiveTab] = useState('All');

  const visibleItems =
    activeTab === 'All'
      ? INSPIRATION_ITEMS
      : INSPIRATION_ITEMS.filter((item) => item.room === activeTab);

  return (
    <section id="inspiration" className="scroll-mt-24 border-y border-borderwarm bg-linen/55 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
              Inspiration Gallery
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
              See how materials come together in real rooms.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Not sure how to match walls, windows, and floors? Browse simple room ideas below, then ask our team to show matching samples at the showroom.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-borderwarm bg-parchment px-4 py-2 text-xs font-medium text-muted">
            <Sparkles className="h-3.5 w-3.5 text-clay" aria-hidden="true" />
            <span>Clearly labelled Design Inspiration (ready for real Manomay project photos)</span>
          </div>
        </div>

        {/* Room Filter Tabs */}
        <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter inspiration by space">
          {ROOM_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`min-h-[44px] rounded-full px-4 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-ink text-sandstone'
                    : 'border border-borderwarm bg-parchment text-ink hover:border-clay'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-borderwarm bg-parchment"
            >
              <MaterialVisual
                type={item.visualKey}
                className="h-44 w-full"
                label="Design Inspiration"
              />
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-sage">
                  {item.room}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.materialsUsed.map((mat) => (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => onEnquireProduct(mat)}
                      className="min-h-[32px] rounded-full border border-borderwarm bg-sandstone px-3 text-xs font-medium text-ink hover:border-clay hover:text-clay"
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
