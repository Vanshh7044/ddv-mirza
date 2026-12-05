import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Minus, Pause, Play, Plus, Star, Volume2, VolumeX, X } from 'lucide-react';
import { trackQuickBook, tagAdRef } from '../utils/analytics';
import { SAFARI_PACKAGES, FROM_PRICE, aed, UNIT_LABEL, getWhatsAppLink } from '../data/safariPackages';

/** The experiences offered in the hero booking bar, in the order guests usually ask for them. */
const BAR_IDS = [
  'evening-standard',
  'evening-premium',
  'premium-quad',
  'standard-quad',
  'evening-vip',
  'private-short-safari',
  'standard-private-car',
  'sunrise-safari',
  'morning-safari',
  'dubai-city-tour',
];
const BAR_PACKAGES = BAR_IDS.map((id) => SAFARI_PACKAGES.find((p) => p.id === id)).filter(Boolean) as typeof SAFARI_PACKAGES;

const dubaiIso = (offsetDays: number) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai' }).format(new Date(Date.now() + offsetDays * 86400000));
const prettyDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(`${iso}T12:00:00`));

export default function Hero() {
  const [pkgId, setPkgId] = useState(BAR_PACKAGES[0].id);
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(2);
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  // The poster image is the first paint (and LCP). The background video is only
  // fetched after the page has loaded (a light portrait cut on phones), never on Save-Data.
  const [showVideo, setShowVideo] = useState(false);
  const [videoSrc, setVideoSrc] = useState('/videos/hero-real.mp4');
  const [videoReady, setVideoReady] = useState(false);
  const [showFilm, setShowFilm] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setMinDate(dubaiIso(0));
    const saveData = (navigator as any).connection?.saveData;
    if (saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(min-width: 768px)').matches) setVideoSrc('/videos/hero-real-m.mp4');
    let idleId: number | undefined;
    const start = () => {
      const idle = (window as any).requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
      idleId = idle(() => setShowVideo(true));
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      window.removeEventListener('load', start);
      if (idleId !== undefined) ((window as any).cancelIdleCallback ?? clearTimeout)(idleId);
    };
  }, []);

  useEffect(() => {
    if (!showFilm) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setShowFilm(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [showFilm]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (isPlaying) v.pause();
    else v.play();
    setIsPlaying(!isPlaying);
  };

  const pkg = BAR_PACKAGES.find((p) => p.id === pkgId) ?? BAR_PACKAGES[0];
  const perPerson = pkg.priceUnit === 'person';
  const maxGuests = pkg.priceUnit === 'vehicle' ? 6 : 20;
  const seats = Math.min(guests, maxGuests);
  const total = perPerson ? pkg.price * seats : pkg.price;

  const href = useMemo(() => {
    const lines = [
      `Hi Dubai Dune Tours! Is this available?`,
      `Experience: ${pkg.title}`,
      `Date: ${date ? prettyDate(date) : 'Flexible, please suggest'}`,
      `Guests: ${seats}`,
      `Price shown: ${aed(total)}${perPerson ? ` (${aed(pkg.price)} per person)` : ` ${UNIT_LABEL[pkg.priceUnit]}`}`,
    ];
    return getWhatsAppLink(lines.join('\n'));
  }, [pkg, date, seats, total, perPerson]);

  const field = 'px-4 sm:px-5 py-3 sm:py-3.5 text-left';
  const fieldLabel = 'block text-[10px] font-black uppercase tracking-[0.16em] text-[#56657A]';

  return (
    <section className="relative isolate min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#0F172A] text-white select-none">
      {/* Background: poster first (fast first paint), the real dune video fades in once the page has loaded */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/real/hero-poster.webp"
          srcSet="/images/real/hero-poster-640.webp 640w, /images/real/hero-poster.webp 1280w"
          sizes="100vw"
          alt=""
          width={1280}
          height={720}
          {...{ fetchpriority: 'high' }}
          className="absolute inset-0 w-full h-full object-cover saturate-[1.1]"
        />
        {showVideo && (
          <video
            ref={videoRef}
            playsInline
            autoPlay
            muted={isMuted}
            loop
            preload="auto"
            onPlaying={() => setVideoReady(true)}
            className={`absolute inset-0 w-full h-full object-cover saturate-[1.1] transition-opacity duration-1000 ${videoReady ? 'opacity-100' : 'opacity-0'}`}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.45)_100%)]" />
      </div>

      {showVideo && (
        <div className="absolute top-24 sm:top-28 right-3 sm:right-6 flex items-center gap-1 bg-black/45 backdrop-blur-md p-1 rounded-full border border-white/15">
          <button type="button" onClick={togglePlay} aria-label={isPlaying ? 'Pause video' : 'Play video'} className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center">
            {isPlaying ? <Pause size={12} /> : <Play size={12} className="ml-0.5" />}
          </button>
          <button type="button" onClick={() => setIsMuted(!isMuted)} aria-label={isMuted ? 'Unmute video' : 'Mute video'} className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center">
            {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
          </button>
        </div>
      )}

      <div className="relative w-full max-w-6xl mx-auto px-3.5 sm:px-6 pt-32 sm:pt-36 pb-6 sm:pb-10 text-center">
        <p className="text-[11px] sm:text-xs font-black uppercase tracking-[0.28em] text-[#FDBA74]">Desert safari Dubai · since 2010</p>
        <h1 className="mt-3 sm:mt-4 text-white text-[40px] leading-[1.02] min-[400px]:text-5xl sm:text-7xl lg:text-[96px] font-black tracking-[-0.03em] drop-shadow-[0_4px_30px_rgba(0,0,0,0.45)]">
          Red dunes by day.
          <br />
          <span className="text-[#FB923C]">Fire by night.</span>
        </h1>
        <p className="mt-4 sm:mt-5 max-w-2xl mx-auto text-[15px] sm:text-lg font-medium text-white/90 leading-relaxed">
          Land Cruiser dune bashing in Lehbab, sunset on the high dunes, then BBQ dinner and live fire shows at our camp. Hotel pickup included.
        </p>

        <div className="mt-5 sm:mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 pl-2.5 pr-4 py-1.5 text-xs sm:text-sm font-bold">
          <span className="flex text-amber-400" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} className="fill-amber-400" />)}
          </span>
          4.9 on Google · 401+ reviews
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] sm:text-[13px] font-bold text-white/85">
          <span>DET licensed operator</span>
          <span className="hidden sm:inline text-white/30" aria-hidden="true">|</span>
          <span>Free hotel pickup</span>
          <span className="hidden sm:inline text-white/30" aria-hidden="true">|</span>
          <span>Pay on the day</span>
        </div>

        {/* Booking bar: experience, date, guests -> WhatsApp with everything written in */}
        <div id="adventure-form" data-no-reveal className="mt-7 sm:mt-9 mx-auto max-w-5xl rounded-3xl bg-white/90 backdrop-blur-xl text-[#0F172A] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] border border-white/60 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-[1.45fr_1fr_0.85fr_auto]">
            <label className={`${field} col-span-2 lg:col-span-1 border-b lg:border-b-0 lg:border-r border-slate-200/80 relative cursor-pointer`}>
              <span className={fieldLabel}>Experience</span>
              <select
                value={pkgId}
                onChange={(e) => setPkgId(e.target.value)}
                className="mt-1 w-full appearance-none bg-transparent pr-7 text-[15px] sm:text-base font-bold outline-none cursor-pointer truncate"
              >
                {BAR_PACKAGES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} · {aed(p.price)}{p.priceUnit === 'vehicle' ? ' per car' : ''}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="absolute right-4 bottom-4 text-[#56657A] pointer-events-none" />
            </label>

            <label className={`${field} border-r border-slate-200/80 cursor-pointer`}>
              <span className={fieldLabel}>Date</span>
              <input
                type="date"
                min={minDate}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                aria-label="Choose a date"
                className="mt-1 w-full bg-transparent text-[15px] sm:text-base font-bold outline-none cursor-pointer"
              />
            </label>

            <div className={field}>
              <span className={fieldLabel}>Guests</span>
              <div className="mt-1 flex items-center gap-2.5">
                <button type="button" aria-label="Fewer guests" disabled={seats <= 1} onClick={() => setGuests(Math.max(1, seats - 1))} className="w-7 h-7 rounded-lg bg-slate-100 disabled:opacity-40 flex items-center justify-center">
                  <Minus size={13} />
                </button>
                <span className="text-[15px] sm:text-base font-bold tabular-nums whitespace-nowrap">{seats} {seats === 1 ? 'guest' : 'guests'}</span>
                <button type="button" aria-label="More guests" disabled={seats >= maxGuests} onClick={() => setGuests(Math.min(maxGuests, seats + 1))} className="w-7 h-7 rounded-lg bg-slate-100 disabled:opacity-40 flex items-center justify-center">
                  <Plus size={13} />
                </button>
              </div>
            </div>

            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                trackQuickBook('hero_bar', pkg.title, total);
                (e.currentTarget as HTMLAnchorElement).href = tagAdRef(href);
              }}
              className="col-span-2 lg:col-span-1 m-2 lg:m-2.5 rounded-2xl bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.99] text-white px-7 py-4 flex flex-col items-center justify-center transition-colors shadow-lg shadow-[#C2410C]/30"
            >
              <span className="text-base sm:text-[17px] font-black whitespace-nowrap">Check availability</span>
              <span className="text-[11px] font-bold text-white/80 tabular-nums">{aed(total)}{perPerson ? ` for ${seats}` : ` ${UNIT_LABEL[pkg.priceUnit]}`}</span>
            </a>
          </div>
        </div>
        <p className="mt-3 text-[12px] sm:text-[13px] font-semibold text-white/80">No payment now · free cancellation up to 24 hours</p>

        <div className="mt-5 sm:mt-7 flex items-center justify-center gap-3 text-xs sm:text-sm font-bold">
          <button
            type="button"
            onClick={() => setShowFilm(true)}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md pl-1.5 pr-4 py-1.5 transition-colors"
          >
            <span className="w-7 h-7 rounded-full bg-white text-[#0F172A] flex items-center justify-center"><Play size={12} className="ml-0.5" fill="currentColor" /></span>
            Watch the film
          </button>
          <a href="#packages" className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-white/90 hover:text-white">
            All packages from {aed(FROM_PRICE)} <ChevronDown size={14} />
          </a>
        </div>
      </div>

      {showFilm && (
        <div role="dialog" aria-modal="true" aria-label="Desert safari film" className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-3 sm:p-8" onClick={() => setShowFilm(false)}>
          <button type="button" onClick={() => setShowFilm(false)} aria-label="Close film" className="absolute top-3 right-3 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center">
            <X size={20} />
          </button>
          <video src="/videos/hero-real.mp4" controls autoPlay playsInline className="w-full max-w-5xl max-h-[85vh] rounded-xl shadow-2xl bg-black" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
