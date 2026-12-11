import React, { useEffect, useState } from 'react';
import { CheckCircle2, Upload, MessageCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { BUSINESS_INFO, PRODUCTS } from '../data/manomayData';

const ROOM_OPTIONS = ['Living Room', 'Bedroom', 'Kitchen / Dining', 'Balcony / Terrace', 'Office / Shop', 'Full Home'];
const SIZE_OPTIONS = ['Small (under 120 sq ft)', 'Medium (120 – 250 sq ft)', 'Large (250+ sq ft)', 'Not sure yet'];
const STYLE_OPTIONS = ['Warm & Cosy', 'Light & Calm', 'Modern Wood Look', 'Green & Natural', 'Help me choose'];

export default function SmartQuoteForm({ preselectedProduct }) {
  const [step, setStep] = useState(1);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [room, setRoom] = useState('Living Room');
  const [size, setSize] = useState('Medium (120 – 250 sq ft)');
  const [style, setStyle] = useState('Warm & Cosy');
  const [needsInstallation, setNeedsInstallation] = useState('Yes, please help with fitting');
  const [location, setLocation] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [photoPreview, setPhotoPreview] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProduct && !selectedProducts.includes(preselectedProduct)) {
      setSelectedProducts((prev) => [...prev, preselectedProduct]);
    }
  }, [preselectedProduct]);

  const toggleProduct = (productName) => {
    setSelectedProducts((prev) =>
      prev.includes(productName) ? prev.filter((p) => p !== productName) : [...prev, productName]
    );
    setError('');
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhotoPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleNext = () => {
    if (step === 1 && selectedProducts.length === 0) {
      setError('Please pick at least one product you want to explore.');
      return;
    }
    setError('');
    setStep((s) => Math.min(3, s + 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name so our team knows who to greet.');
      return;
    }
    const cleanDigits = phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const buildWhatsAppLink = () => {
    const lines = [
      'Hello Manomay Team, here are my space details:',
      `• Products: ${selectedProducts.join(', ') || 'General enquiry'}`,
      `• Room: ${room}`,
      `• Approximate Size: ${size}`,
      `• Preferred Look: ${style}`,
      `• Installation: ${needsInstallation}`,
      `• Location: ${location || 'Gurugram'}`,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
    ];
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section id="quote" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
            Smart Quote Request
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
            Tell us about your room in 3 quick steps.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted">
            Share what you are looking for. No guesswork prices—our team checks your needs and guides you on real materials, measurements, and fitting.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-borderwarm bg-parchment p-6 shadow-sm sm:p-8">
          {/* Progress indicator */}
          <div className="mb-6 flex items-center justify-between gap-2 border-b border-borderwarm pb-4">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex items-center gap-2">
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                    step >= num || submitted ? 'bg-clay text-parchment' : 'bg-linen text-muted'
                  }`}
                >
                  {num}
                </span>
                <span className="hidden text-sm font-medium text-ink sm:inline">
                  {num === 1 ? 'Your Need' : num === 2 ? 'Room Details' : 'Contact Info'}
                </span>
              </div>
            ))}
          </div>

          {submitted ? (
            <div className="py-6 text-center" role="status" aria-live="polite">
              <CheckCircle2 className="mx-auto h-12 w-12 text-sage" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-3xl font-semibold text-ink">
                Thank you. Our team can review your requirements and help you with the next step.
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">
                We have prepared your room summary below. You can send it straight to Manomay on WhatsApp or call our Sector 5 showroom anytime between 10:00 AM and 7:30 PM.
              </p>

              <div className="mx-auto mt-6 max-w-lg rounded-2xl bg-sandstone p-4 text-left text-sm text-ink">
                <p><strong>Products:</strong> {selectedProducts.join(', ')}</p>
                <p className="mt-1"><strong>Room &amp; Size:</strong> {room} • {size}</p>
                <p className="mt-1"><strong>Preferred Look:</strong> {style}</p>
                <p className="mt-1"><strong>Installation:</strong> {needsInstallation}</p>
                {location && <p className="mt-1"><strong>Location:</strong> {location}</p>}
                {photoName && <p className="mt-1"><strong>Reference Photo:</strong> {photoName} (ready to share on WhatsApp)</p>}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-clay px-6 py-2.5 text-sm font-semibold text-parchment hover:bg-clay-dark"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Summary on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setStep(1);
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-borderwarm px-5 py-2.5 text-sm font-medium text-ink hover:bg-linen"
                >
                  Start Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <p className="text-sm font-semibold text-ink">1. What do you need? (Pick one or more)</p>
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {PRODUCTS.map((p) => {
                        const checked = selectedProducts.includes(p.name);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => toggleProduct(p.name)}
                            aria-pressed={checked}
                            className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                              checked
                                ? 'border-clay bg-clay/10 text-ink'
                                : 'border-borderwarm bg-sandstone text-ink hover:border-clay/60'
                            }`}
                          >
                            <span>{p.name}</span>
                            <span
                              className={`h-4 w-4 rounded-full border ${
                                checked ? 'border-clay bg-clay' : 'border-muted/40'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quote-room" className="block text-sm font-semibold text-ink">
                      2. Which room is it for?
                    </label>
                    <select
                      id="quote-room"
                      value={room}
                      onChange={(e) => setRoom(e.target.value)}
                      className="mt-2 min-h-[44px] w-full rounded-xl border border-borderwarm bg-sandstone px-3.5 text-sm text-ink"
                    >
                      {ROOM_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <label htmlFor="quote-size" className="block text-sm font-semibold text-ink">
                      3. What is the approximate room size?
                    </label>
                    <select
                      id="quote-size"
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                      className="mt-2 min-h-[44px] w-full rounded-xl border border-borderwarm bg-sandstone px-3.5 text-sm text-ink"
                    >
                      {SIZE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quote-style" className="block text-sm font-semibold text-ink">
                      4. What style or colour do you prefer?
                    </label>
                    <select
                      id="quote-style"
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                      className="mt-2 min-h-[44px] w-full rounded-xl border border-borderwarm bg-sandstone px-3.5 text-sm text-ink"
                    >
                      {STYLE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quote-install" className="block text-sm font-semibold text-ink">
                      5. Do you need installation?
                    </label>
                    <select
                      id="quote-install"
                      value={needsInstallation}
                      onChange={(e) => setNeedsInstallation(e.target.value)}
                      className="mt-2 min-h-[44px] w-full rounded-xl border border-borderwarm bg-sandstone px-3.5 text-sm text-ink"
                    >
                      <option value="Yes, please help with fitting">Yes, please help with fitting</option>
                      <option value="Materials only (I have my own installer)">Materials only (I have my own installer)</option>
                      <option value="Not sure yet, let's discuss">Not sure yet, let&apos;s discuss</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quote-location" className="block text-sm font-semibold text-ink">
                      6. What is your location? (e.g., Sector 5, DLF Phase 3, Sohna Road)
                    </label>
                    <input
                      id="quote-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Your sector or area in Gurugram / NCR"
                      className="mt-2 min-h-[44px] w-full rounded-xl border border-borderwarm bg-sandstone px-3.5 text-sm text-ink placeholder:text-muted/70"
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <label htmlFor="quote-photo" className="block text-sm font-semibold text-ink">
                      7. Upload a reference photo of your room or wall (optional)
                    </label>
                    <label
                      htmlFor="quote-photo"
                      className="mt-2 flex min-h-[64px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-clay/60 bg-sandstone px-4 py-3 text-sm font-medium text-ink hover:bg-linen"
                    >
                      <Upload className="h-4 w-4 text-clay" aria-hidden="true" />
                      <span>{photoName || 'Tap to choose a photo from your phone or computer'}</span>
                    </label>
                    <input
                      id="quote-photo"
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                    {photoPreview && (
                      <div className="mt-3 flex items-center gap-3">
                        <img
                          src={photoPreview}
                          alt="Uploaded room reference preview"
                          className="h-16 w-16 rounded-xl object-cover border border-borderwarm"
                        />
                        <span className="text-xs text-muted">Photo preview attached locally.</span>
                      </div>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="quote-name" className="block text-sm font-semibold text-ink">
                        8. Your Name *
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-borderwarm bg-sandstone px-3.5 text-sm text-ink"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-phone" className="block text-sm font-semibold text-ink">
                        Your Phone / WhatsApp Number *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-borderwarm bg-sandstone px-3.5 text-sm text-ink"
                      />
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <p role="alert" className="mt-4 rounded-xl bg-clay/10 px-4 py-2.5 text-sm font-medium text-clay-dark">
                  {error}
                </p>
              )}

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-borderwarm pt-5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-borderwarm px-5 text-sm font-medium text-ink hover:bg-linen"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span className="text-xs text-muted">Step 1 of 3</span>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-clay px-6 text-sm font-semibold text-parchment hover:bg-clay-dark"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-sandstone hover:bg-clay"
                  >
                    <span>Submit Request</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
