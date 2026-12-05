import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { Check, ChevronRight, Clock, MapPin, ShieldCheck, Star, Users, X as XIcon } from 'lucide-react';
import { EVENING_TIERS, aed, UNIT_LABEL, type SafariPackage } from '../data/safariPackages';
import { getBreadcrumbSchema, getTouristTripSchema, BASE_URL } from '../data/schemaData';
import NotFoundPage from './NotFoundPage';
import AddOnsSection from '../components/sections/AddOnsSection';
import TimingsPickup from '../components/sections/TimingsPickup';
import BookingCard from '../components/BookingCard';
import PhotoMosaic from '../components/PhotoMosaic';

const DEFAULT_PHOTOS = [
  { src: '/images/real/buffet.webp', label: 'Dinner at camp' },
  { src: '/images/real/falcon-sunset.webp', label: 'Falconry' },
  { src: '/images/real/fire-show.webp', label: 'Live shows' },
  { src: '/images/real/camel-ride.webp', label: 'Camel ride' },
];

const KIND: Record<SafariPackage['category'], string> = {
  evening: 'Evening safari',
  combo: 'Safari + ride',
  short: 'Short tour',
  selfdrive: 'Self-drive',
  vip: 'VIP & private',
  city: 'City tour',
};

const vehicleLabel = (p: SafariPackage) =>
  p.priceUnit === 'vehicle' ? 'Private 4×4' : p.priceUnit === 'person' ? 'Shared 4×4' : 'Private';

export default function PackageDetailPage() {
  const { tier } = useParams<{ tier: string }>();

  const pkg = EVENING_TIERS.find((p) => p.slug === tier);
  if (!pkg) return <NotFoundPage />;
  const path = `/evening-safari/${pkg.slug}`;
  const canonicalUrl = `${BASE_URL}${path}`;
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Packages', to: '/desert-safari' },
    { label: pkg.title },
  ];
  const photos = [{ src: pkg.image ?? '', label: pkg.title }, ...(pkg.gallery ?? DEFAULT_PHOTOS)];

  return (
    <>
      <SEO
        title={`${pkg.title} (${aed(pkg.price)}) | Dubai Dune Tours`}
        description={`${aed(pkg.price)} ${UNIT_LABEL[pkg.priceUnit]}. ${pkg.tagline} Pay on arrival.`}
        canonical={path}
        ogImage={pkg.image}
        ogType="product"
        schema={[getBreadcrumbSchema(breadcrumbs, path), getTouristTripSchema(pkg, canonicalUrl)]}
      />

      <div className="bg-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4 flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#56657A]">
            <Link to="/" className="hover:text-[#C2410C]">Home</Link>
            <ChevronRight size={12} />
            <Link to="/desert-safari" className="hover:text-[#C2410C]">Packages</Link>
            <ChevronRight size={12} />
            <span className="text-[#0F172A] truncate">{pkg.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-6 lg:gap-10 items-start">
            {/* Left: photos, story, inclusions, timings */}
            <div className="min-w-0">
              <PhotoMosaic photos={photos} title={pkg.title} />

              <div className="mt-5 sm:mt-7 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-sand bg-white px-3 py-1.5 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.14em] text-[#0F172A]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C2410C]" />
                {KIND[pkg.category]} <span className="text-slate-300">·</span> {vehicleLabel(pkg)} <span className="text-slate-300">·</span> {pkg.location}
              </div>

              <h1 className="mt-3 text-[34px] leading-[1.05] sm:text-5xl lg:text-[56px] font-black tracking-[-0.03em] text-[#0F172A]">
                {pkg.title}
              </h1>
              <p className="mt-3 text-base sm:text-lg font-medium text-[#334155] leading-relaxed max-w-3xl">{pkg.tagline}</p>

              {/* Quick facts */}
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { icon: Clock, k: 'Duration', v: pkg.duration },
                  { icon: Users, k: 'Vehicle', v: pkg.priceUnit === 'vehicle' ? 'Private · up to 6' : vehicleLabel(pkg) },
                  { icon: MapPin, k: 'Where', v: pkg.location },
                  pkg.reviewsCount > 0
                    ? { icon: Star, k: 'Rated', v: `${pkg.rating} · ${pkg.reviewsCount}+ reviews` }
                    : { icon: ShieldCheck, k: 'Booking', v: 'Pay on the day' },
                ].map(({ icon: Icon, k, v }) => (
                  <div key={k} className="rounded-2xl bg-white border border-sand px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-[#56657A]">
                      <Icon size={12} className="text-[#C2410C]" /> {k}
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#0F172A] leading-snug">{v}</div>
                  </div>
                ))}
              </div>

              {pkg.priceNote && (
                <p className="mt-4 rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] px-4 py-3 text-sm font-semibold text-[#7C2D12]">
                  <span className="font-black">Price: </span>{aed(pkg.price)} {UNIT_LABEL[pkg.priceUnit]}. {pkg.priceNote}
                </p>
              )}

              {/* On phones the booking card comes right after the intro */}
              <div className="lg:hidden mt-6">
                <BookingCard packages={[pkg]} source="detail_card_m" anchorId="book-m" />
              </div>

              {pkg.video && (
                <div className="mt-8 rounded-3xl bg-[#0F172A] p-3 sm:p-4">
                  <div className="text-white text-sm sm:text-base font-extrabold mb-2.5 px-1">Take a look around the camp</div>
                  <video src={pkg.video} poster={pkg.videoPoster} controls playsInline preload="none" className="w-full max-h-[70vh] rounded-2xl bg-black" />
                </div>
              )}

              {/* Everything included */}
              <section id="included" className="mt-8 sm:mt-10 scroll-mt-28 rounded-3xl bg-white border border-sand p-5 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#0F172A]">Everything included</h2>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-sm sm:text-[15px] font-semibold text-[#1E293B] leading-snug">
                      <span className="w-5 h-5 rounded-full bg-[#C2410C] text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {inc}
                    </li>
                  ))}
                </ul>
                {pkg.excludes && pkg.excludes.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <div className="text-xs font-black uppercase tracking-[0.12em] text-[#56657A] mb-2">Not included</div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                      {pkg.excludes.map((ex) => (
                        <li key={ex} className="flex items-start gap-2 text-sm font-medium text-[#56657A]">
                          <XIcon size={14} className="shrink-0 mt-0.5 text-slate-400" /> {ex}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              <div className="mt-8">
                <TimingsPickup itinerary={pkg.itinerary} pickupInfo={pkg.pickupInfo} />
              </div>

              <div className="mt-8 rounded-3xl bg-[#0F172A] text-white p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#C2410C] flex items-center justify-center shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div className="flex-1">
                  <div className="text-base sm:text-lg font-black">Book with the operator, not a reseller</div>
                  <p className="text-sm text-white/75 font-medium mt-0.5">Our own Land Cruisers and camp · free hotel pickup · pay cash or card on the day · free cancellation up to 24 hours before.</p>
                </div>
                <a href="#book" className="hidden lg:inline-flex shrink-0 h-11 px-5 rounded-xl bg-white text-[#0F172A] font-black text-sm items-center">Check availability</a>
              </div>
            </div>

            {/* Right: sticky booking card (desktop) */}
            <aside className="hidden lg:block [@media(min-height:880px)]:sticky top-28">
              <BookingCard packages={[pkg]} source="detail_card" />
            </aside>
          </div>
        </div>
      </div>
      <AddOnsSection packageId={pkg.id} />
    </>
  );
}
