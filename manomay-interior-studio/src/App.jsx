import React, { useState } from 'react';
import { ArrowRight, MapPin, Phone, Mail, MessageCircle, Compass, HeartHandshake, Layers } from 'lucide-react';
import Navbar from './components/Navbar';
import ProductCatalogue from './components/ProductCatalogue';
import InspirationGallery from './components/InspirationGallery';
import SmartQuoteForm from './components/SmartQuoteForm';
import ShowroomSection from './components/ShowroomSection';
import ClientPresentation from './components/ClientPresentation';
import MaterialVisual from './components/MaterialVisual';
import { BUSINESS_INFO } from './data/manomayData';

export default function App() {
  const [preselectedProduct, setPreselectedProduct] = useState('');

  const handleEnquireProduct = (productName) => {
    setPreselectedProduct(productName);
    const el = document.getElementById('quote');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-sandstone text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sandstone"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-borderwarm bg-parchment px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-clay">
                Sector 5, Old Railway Road • Gurugram
              </p>
              <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Make Your Space Feel Like Home.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Discover beautiful wallpapers, curtains, blinds, flooring and more. We help you find the right look for your space.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#products"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-sandstone transition-colors hover:bg-clay"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#showroom"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-borderwarm bg-parchment px-7 text-sm font-semibold text-ink transition-colors hover:border-clay hover:text-clay"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Visit Our Showroom</span>
                </a>
              </div>

              <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-borderwarm pt-6">
                <div>
                  <p className="font-serif text-2xl font-semibold text-ink">8</p>
                  <p className="text-xs text-muted">Material Categories</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-ink">4.6 ★</p>
                  <p className="text-xs text-muted">Google (34 reviews)</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-ink">7 Days</p>
                  <p className="text-xs text-muted">10 AM – 7:30 PM</p>
                </div>
              </div>
            </div>

            {/* Editorial Material Collage */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="overflow-hidden rounded-3xl border border-borderwarm bg-parchment shadow-sm">
                    <MaterialVisual type="wallpaper" className="h-52 w-full" label="Wallpapers" />
                  </div>
                  <div className="overflow-hidden rounded-3xl border border-borderwarm bg-parchment shadow-sm">
                    <MaterialVisual type="spc" className="h-36 w-full" label="SPC Flooring" />
                  </div>
                </div>
                <div className="space-y-4 pt-6">
                  <div className="overflow-hidden rounded-3xl border border-borderwarm bg-parchment shadow-sm">
                    <MaterialVisual type="louvers" className="h-36 w-full" label="Louvers" />
                  </div>
                  <div className="overflow-hidden rounded-3xl border border-borderwarm bg-parchment shadow-sm">
                    <MaterialVisual type="fabric" className="h-52 w-full" label="Curtains & Fabrics" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Manomay Section */}
        <section id="about" className="scroll-mt-24 border-y border-borderwarm bg-parchment py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
                  About Manomay
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                  A home should match what feels right in your heart.
                </h2>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-muted lg:col-span-7">
                <p>
                  The Sanskrit word <strong className="font-semibold text-ink">Manomay</strong> means something shaped by your mind and heart. At Manomay – The Interior Studio in Sector 5, Gurugram, we help you turn plain walls, windows, and floors into rooms you love coming back to.
                </p>
                <p>
                  Find beautiful materials to make your home feel just right. Explore wallpapers, curtains, blinds, louvers, PVC panels, greenery, and flooring under one roof—with calm, honest guidance so choosing feels easy.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-borderwarm bg-sandstone p-6">
                <Layers className="h-6 w-6 text-clay" aria-hidden="true" />
                <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">All Materials Together</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Match wall colours with curtain cloth and floor planks on the same table before you buy.
                </p>
              </div>
              <div className="rounded-2xl border border-borderwarm bg-sandstone p-6">
                <HeartHandshake className="h-6 w-6 text-clay" aria-hidden="true" />
                <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">Friendly Guidance</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Tell us your room size and sunlight. We help you pick materials that are easy to clean and last well.
                </p>
              </div>
              <div className="rounded-2xl border border-borderwarm bg-sandstone p-6">
                <Compass className="h-6 w-6 text-clay" aria-hidden="true" />
                <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">Easy to Visit in Gurugram</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Right on Old Railway Road near Chintpurni Mandir, Sector 5—open all 7 days from 10 AM to 7:30 PM.
                </p>
              </div>
            </div>
          </div>
        </section>

        <ProductCatalogue onEnquireProduct={handleEnquireProduct} />
        <InspirationGallery onEnquireProduct={handleEnquireProduct} />
        <SmartQuoteForm preselectedProduct={preselectedProduct} />
        <ShowroomSection />
        <ClientPresentation />
      </main>

      {/* Contact & Footer */}
      <footer id="contact" className="scroll-mt-24 border-t border-borderwarm bg-sandstone py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="font-serif text-2xl font-semibold text-ink">{BUSINESS_INFO.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{BUSINESS_INFO.address}</p>
              <p className="mt-1 text-sm text-muted">{BUSINESS_INFO.hours}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-clay">Quick Contact</p>
              <div className="mt-3 flex flex-col gap-2 text-sm">
                <a href={BUSINESS_INFO.phoneHref} className="inline-flex items-center gap-2 text-ink hover:text-clay">
                  <Phone className="h-4 w-4 text-clay" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink hover:text-clay"
                >
                  <MessageCircle className="h-4 w-4 text-clay" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a href={BUSINESS_INFO.emailHref} className="inline-flex items-center gap-2 text-ink hover:text-clay">
                  <Mail className="h-4 w-4 text-clay" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink hover:text-clay"
                >
                  <MapPin className="h-4 w-4 text-clay" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-clay">Concept Note</p>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                This website is an independent digital showroom concept preview prepared by Prashant Singh for Manomay – The Interior Studio. Official brand photography, catalogue pricing, and social links (such as Instagram) will be added upon studio confirmation.
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-borderwarm pt-6 text-center text-xs text-muted">
            © {new Date().getFullYear()} Manomay – The Interior Studio (Concept Preview by Prashant Singh)
          </div>
        </div>
      </footer>
    </div>
  );
}
