import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, Clock } from 'lucide-react';
import SEO from '../components/SEO';
import TimingsPickup from '../components/sections/TimingsPickup';
import BookingCard from '../components/BookingCard';
import PhotoMosaic from '../components/PhotoMosaic';
import { SAFARI_PACKAGES, PRICES, aed } from '../data/safariPackages';
import { getBreadcrumbSchema } from '../data/schemaData';
import { srcSet, CARD_SIZES } from '../utils/img';

const TOUR_IDS = ['morning-safari', 'sunrise-safari', 'private-evening-safari'];
const TOURS = TOUR_IDS.map((id) => SAFARI_PACKAGES.find((p) => p.id === id)!).filter(Boolean);

/** Card copy per tour: when it runs, one line on what makes it different, and its photo. */
const CARD: Record<string, { when: string; desc: string; image: string }> = {
  'morning-safari': {
    when: 'Morning · 8 AM – 12 PM',
    desc: 'Dune bashing, sandboarding and a camel stop in the cool morning dunes. Back at your hotel for lunch.',
    image: '/images/real/dune-jump.webp',
  },
  'sunrise-safari': {
    when: 'Sunrise · from about 4:30 AM',
    desc: 'Reach the dunes before first light: sunrise photos, Arabic coffee and dates, camel ride, dune bashing and sandboarding.',
    image: '/images/real/group-land-cruiser-dunes.webp',
  },
  'private-evening-safari': {
    when: 'Evening · 3:30 – 7:30 PM',
    desc: 'Sunset dune bashing, sandboarding and photo stops in a private car, without the camp and dinner.',
    image: '/images/real/land-cruiser-sunset.webp',
  },
};

const PHOTOS = [
  { src: '/images/real/dune-jump.webp', label: 'Morning dunes' },
  { src: '/images/real/group-land-cruiser-dunes.webp', label: 'A private Land Cruiser' },
  { src: '/images/real/friends-dune-top.webp', label: 'On top of the dunes' },
  { src: '/images/real/arabic-coffee-dates.webp', label: 'Arabic coffee & dates' },
  { src: '/images/real/camel-ride.webp', label: 'Camel ride' },
];

export default function ShortTourPage() {
  const breadcrumbs = [{ label: 'Home', to: '/' }, { label: 'Morning & Short Tours' }];
  const [selected, setSelected] = useState(TOURS[0].id);
  const current = TOURS.find((t) => t.id === selected) ?? TOURS[0];

  const choose = (id: string) => {
    setSelected(id);
    const card = document.getElementById(window.matchMedia('(min-width: 1024px)').matches ? 'book' : 'book-m');
    card?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <SEO
        title={`Private Morning & Sunrise Safari Dubai, ${aed(PRICES.morning)} per Car`}
        description="Book a morning dune bashing or private sunrise desert safari in Dubai. Beat the heat, enjoy sandboarding & camel riding with free hotel pickup. Pay on arrival."
        canonical="/morning-safari"
        ogImage="/images/real/dune-jump.webp"
        schema={getBreadcrumbSchema(breadcrumbs, '/morning-safari')}
      />

      <div className="bg-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-16">
          <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4 flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#56657A]">
            <Link to="/" className="hover:text-[#C2410C]">Home</Link>
            <ChevronRight size={12} />
            <span className="text-[#0F172A]">Morning & Short Tours</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-6 lg:gap-10 items-start">
            <div className="min-w-0">
              <PhotoMosaic photos={PHOTOS} title="Private morning and sunrise desert safari in Dubai" />

              <div className="mt-5 sm:mt-7 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-sand bg-white px-3 py-1.5 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.14em] text-[#0F172A]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C2410C]" />
                Short tour <span className="text-slate-300">·</span> Private 4×4 <span className="text-slate-300">·</span> Lehbab red dunes
              </div>
              <h1 className="mt-3 text-[34px] leading-[1.05] sm:text-5xl lg:text-[56px] font-black tracking-[-0.03em] text-[#0F172A]">
                Morning & Sunrise Desert Safari in Dubai
              </h1>
              <p className="mt-3 text-base sm:text-lg font-medium text-[#334155] leading-relaxed max-w-3xl">
                A private Land Cruiser with a driver for about four hours in the red dunes: dune bashing, sandboarding and a camel stop, with hotel pickup. One price for the whole car, up to 6 guests.
              </p>

              <div className="lg:hidden mt-6">
                <BookingCard packages={TOURS} source="short_card_m" anchorId="book-m" selectedId={selected} onSelect={setSelected} includedHref="#tours" />
              </div>

              <section id="tours" className="mt-8 sm:mt-10 scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#0F172A]">Pick your time of day</h2>
                <div className="mt-4 space-y-4">
                  {TOURS.map((t) => {
                    const c = CARD[t.id];
                    const active = t.id === selected;
                    return (
                      <article
                        key={t.id}
                        className={`rounded-3xl bg-white border-2 overflow-hidden grid grid-cols-1 sm:grid-cols-[220px_minmax(0,1fr)] transition-colors ${active ? 'border-[#C2410C]' : 'border-sand'}`}
                      >
                        <div className="relative aspect-[16/9] sm:aspect-auto bg-sand">
                          <img src={c.image} srcSet={srcSet(c.image)} sizes={CARD_SIZES} alt={t.title} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
                        </div>
                        <div className="p-4 sm:p-5">
                          <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.12em] text-[#C2410C]">
                            <Clock size={12} /> {c.when}
                          </div>
                          <h3 className="mt-1 text-lg sm:text-xl font-black text-[#0F172A]">{t.title}</h3>
                          <p className="mt-1 text-sm font-medium text-[#475569] leading-relaxed">{c.desc}</p>
                          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                            {t.includes.slice(0, 6).map((inc) => (
                              <li key={inc} className="flex items-start gap-1.5 text-xs sm:text-[13px] font-semibold text-[#1E293B] leading-snug">
                                <Check size={13} strokeWidth={3} className="text-[#C2410C] shrink-0 mt-0.5" /> {inc}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4 flex items-center justify-between gap-3">
                            <div>
                              <span className="text-xl font-black text-[#0F172A]">{aed(t.price)}</span>
                              <span className="text-xs font-semibold text-[#56657A]"> / car · up to 6</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => choose(t.id)}
                              className={`h-10 px-4 rounded-xl text-sm font-black transition-colors ${active ? 'bg-[#C2410C] text-white' : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'}`}
                            >
                              {active ? 'Selected ✓' : 'Choose'}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              <div className="mt-8">
                <TimingsPickup itinerary={current.itinerary} pickupInfo={current.pickupInfo} />
              </div>
            </div>

            <aside className="hidden lg:block [@media(min-height:880px)]:sticky top-28">
              <BookingCard packages={TOURS} source="short_card" selectedId={selected} onSelect={setSelected} includedHref="#tours" />
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
