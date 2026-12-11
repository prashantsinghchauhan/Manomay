import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, ArrowRight, X, Check } from 'lucide-react';
import { PRODUCTS } from '../data/manomayData';
import MaterialVisual from './MaterialVisual';

const ROOM_FILTERS = ['All Rooms', 'Living Room', 'Bedroom', 'Kitchen & Dining', 'Office & Shop', 'Balcony & Garden'];
const STYLE_FILTERS = ['All Styles', 'Calm & Soft', 'Warm Wood', 'Modern Lines', 'Nature Look'];
const MATERIAL_FILTERS = ['All Materials', 'Paper & Vinyl', 'Fabric', 'Wood & WPC', 'PVC & Vinyl', 'Stone Core', 'Greenery'];

export default function ProductCatalogue({ onEnquireProduct }) {
  const [selectedRoom, setSelectedRoom] = useState('All Rooms');
  const [selectedStyle, setSelectedStyle] = useState('All Styles');
  const [selectedMaterial, setSelectedMaterial] = useState('All Materials');
  const [activeProduct, setActiveProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchRoom = selectedRoom === 'All Rooms' || item.rooms.includes(selectedRoom);
      const matchStyle = selectedStyle === 'All Styles' || item.styles.includes(selectedStyle);
      const matchMaterial = selectedMaterial === 'All Materials' || item.material === selectedMaterial;
      return matchRoom && matchStyle && matchMaterial;
    });
  }, [selectedRoom, selectedStyle, selectedMaterial]);

  const resetFilters = () => {
    setSelectedRoom('All Rooms');
    setSelectedStyle('All Styles');
    setSelectedMaterial('All Materials');
  };

  return (
    <section id="products" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
            Explore Our Materials
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
            Eight ways to refresh your home or office.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Pick a room, style, or material below to find what fits your space best. Visit our Sector 5 showroom to touch real samples before you decide.
          </p>
        </div>

        {/* Discovery Filter Bar */}
        <div className="mt-8 rounded-2xl border border-borderwarm bg-parchment p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
              <SlidersHorizontal className="h-4 w-4 text-clay" aria-hidden="true" />
              <span>Filter Materials</span>
            </div>
            {(selectedRoom !== 'All Rooms' || selectedStyle !== 'All Styles' || selectedMaterial !== 'All Materials') && (
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[36px] text-sm font-medium text-clay underline underline-offset-4 hover:text-clay-dark"
              >
                Show all 8 categories
              </button>
            )}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="filter-room" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Which room?
              </label>
              <select
                id="filter-room"
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-borderwarm bg-sandstone px-3.5 text-sm text-ink"
              >
                {ROOM_FILTERS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-style" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                What feel do you like?
              </label>
              <select
                id="filter-style"
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-borderwarm bg-sandstone px-3.5 text-sm text-ink"
              >
                {STYLE_FILTERS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-material" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                Material type
              </label>
              <select
                id="filter-material"
                value={selectedMaterial}
                onChange={(e) => setSelectedMaterial(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-borderwarm bg-sandstone px-3.5 text-sm text-ink"
              >
                {MATERIAL_FILTERS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="mt-3 text-xs text-muted" aria-live="polite">
            Showing {filteredProducts.length} of {PRODUCTS.length} product categories.
          </p>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-borderwarm bg-parchment p-10 text-center">
            <p className="font-serif text-2xl font-semibold text-ink">No exact match for that mix yet.</p>
            <p className="mt-2 text-sm text-muted">
              Try clearing one filter to see all matching materials at our showroom.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-clay px-6 py-2 text-sm font-semibold text-parchment hover:bg-clay-dark"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-borderwarm bg-parchment transition-transform duration-200 hover:-translate-y-0.5"
              >
                <MaterialVisual
                  type={product.visualKey}
                  className="h-44 w-full"
                  label={product.material}
                />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-2xl font-semibold text-ink">{product.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{product.shortDesc}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {product.rooms.slice(0, 2).map((room) => (
                      <span
                        key={room}
                        className="rounded-full bg-linen px-2.5 py-1 text-xs font-medium text-ink/80"
                      >
                        {room}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-borderwarm pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink hover:text-clay"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onEnquireProduct(product.name)}
                      className="inline-flex min-h-[44px] items-center rounded-full bg-linen px-3.5 text-xs font-semibold text-ink transition-colors hover:bg-clay hover:text-parchment"
                    >
                      Ask Price / Info
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-6 text-xs text-muted">
          Note: Swatch visuals above are clean material concepts. Real catalogue books, finishes, and current rates are shared directly at our Gurugram showroom or on enquiry.
        </p>
      </div>

      {/* Category Detail Modal */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-borderwarm bg-parchment shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <MaterialVisual
                type={activeProduct.visualKey}
                className="h-52 w-full"
                label={`${activeProduct.material} • Material Concept`}
              />
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label="Close product details"
                className="absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-parchment/90 text-ink shadow hover:bg-parchment"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h3 id="product-modal-title" className="font-serif text-3xl font-semibold text-ink">
                {activeProduct.name}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">{activeProduct.longDesc}</p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl bg-sandstone p-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-clay">
                    Styles You Can Explore
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-ink">
                    {activeProduct.variants.map((v) => (
                      <li key={v} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                        <span>{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-sandstone p-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-clay">
                    Best Places to Use It
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-ink">
                    {activeProduct.applications.map((a) => (
                      <li key={a} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-borderwarm bg-linen/50 p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-ink">
                  Why Customers Pick This
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProduct.benefits.map((b) => (
                    <span key={b} className="rounded-full bg-parchment px-3 py-1 text-xs font-medium text-ink">
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-borderwarm px-5 text-sm font-medium text-ink hover:bg-linen"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = activeProduct.name;
                    setActiveProduct(null);
                    onEnquireProduct(name);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-clay px-6 text-sm font-semibold text-parchment hover:bg-clay-dark"
                >
                  <span>Request Quote for {activeProduct.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
