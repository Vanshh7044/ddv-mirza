import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronRight, MessageCircle, Minus, Plus } from 'lucide-react';
import { FREE_PICKUP_AREAS, aed, getWhatsAppLink, UNIT_LABEL, type SafariPackage } from '../data/safariPackages';
import { trackQuickBook } from '../utils/analytics';

const dubaiDay = (offsetDays: number) => {
  const d = new Date(Date.now() + offsetDays * 86400000);
  return {
    iso: new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai' }).format(d),
    label: new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dubai', day: 'numeric', month: 'short' }).format(d),
  };
};

const prettyDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(`${iso}T12:00:00`));

/** "Private 4×4 · up to 6 guests" / "Shared 4×4 · per person" style sub-line for an option. */
export const optionSubline = (p: SafariPackage) => {
  if (p.priceUnit === 'vehicle') return 'Private 4×4 · up to 6 guests';
  if (p.priceUnit === 'person') return p.category === 'city' ? 'Per person' : 'Shared 4×4 · per person';
  if (p.priceUnit === '2 adults') return 'Price for 2 adults';
  if (p.priceUnit === 'hour') return 'Per hour';
  return 'One price for your group';
};

const Stepper = ({ label, sub, value, min, max, onChange }: { label: string; sub?: string; value: number; min: number; max: number; onChange: (n: number) => void }) => (
  <div className="rounded-xl border border-slate-200 bg-white px-3 pt-2 pb-2">
    <div className="text-[10px] font-black uppercase tracking-[0.12em] text-[#56657A]">
      {label} {sub && <span className="text-emerald-700 normal-case tracking-normal font-bold">· {sub}</span>}
    </div>
    <div className="mt-1 flex items-center justify-between">
      <button type="button" aria-label={`Fewer: ${label}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} className="w-8 h-8 rounded-lg bg-slate-100 disabled:opacity-40 flex items-center justify-center text-[#0F172A]">
        <Minus size={14} />
      </button>
      <span className="text-lg font-black text-[#0F172A] tabular-nums">{value}</span>
      <button type="button" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))} className="w-8 h-8 rounded-lg bg-slate-100 disabled:opacity-40 flex items-center justify-center text-[#0F172A]">
        <Plus size={14} />
      </button>
    </div>
  </div>
);

/**
 * "Book this safari" card for package pages: pick the option, date, guests and pickup,
 * see the real total, then open WhatsApp with every detail already written.
 * Nothing is charged here; the team confirms on WhatsApp and guests pay on the day.
 */
export default function BookingCard({
  packages,
  source,
  includedHref = '#included',
  anchorId = 'book',
  selectedId,
  onSelect,
}: {
  packages: SafariPackage[];
  source: string;
  includedHref?: string;
  /** Element id, so "Check availability" links can scroll to the visible card. */
  anchorId?: string;
  /** Optional: let the page control which option is picked (e.g. "Choose" buttons on tour cards). */
  selectedId?: string;
  onSelect?: (id: string) => void;
}) {
  const [ownId, setOwnId] = useState(packages[0].id);
  const pkgId = selectedId ?? ownId;
  const setPkgId = onSelect ?? setOwnId;
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(2);
  const [infants, setInfants] = useState(0);
  const [area, setArea] = useState('');
  // Dates depend on the visitor's clock, so they are filled in after hydration
  const [days, setDays] = useState<{ today: ReturnType<typeof dubaiDay>; tomorrow: ReturnType<typeof dubaiDay> } | null>(null);
  useEffect(() => setDays({ today: dubaiDay(0), tomorrow: dubaiDay(1) }), []);

  const pkg = packages.find((p) => p.id === pkgId) ?? packages[0];
  const perCar = pkg.priceUnit === 'vehicle';
  const perPerson = pkg.priceUnit === 'person';
  const maxGuests = perCar ? 6 : 20;
  const seats = Math.min(guests, maxGuests);
  const total = perPerson ? pkg.price * seats : pkg.price;

  const dateText = pkg.eventDate ? prettyDate(pkg.eventDate) : date ? prettyDate(date) : 'Flexible, please suggest';
  const totalNote = perCar
    ? `1 private car · up to 6 guests · ${aed(Math.round(pkg.price / seats))} each`
    : perPerson
      ? `${seats} × ${aed(pkg.price)}`
      : `${aed(pkg.price)} ${UNIT_LABEL[pkg.priceUnit]}`;

  const bookHref = useMemo(() => {
    const lines = [
      `Hi Dubai Dune Tours! I'd like to book: ${pkg.title}`,
      `Date: ${dateText}`,
      `Guests: ${seats}${infants ? ` + ${infants} infant${infants > 1 ? 's' : ''} (0–3)` : ''}`,
      `Pickup: ${area || 'I will share my hotel'}`,
      `Total shown: ${aed(total)}${perPerson ? ` (${aed(pkg.price)} per person)` : ''}`,
      'Please confirm availability. I understand I pay on the day.',
    ];
    return getWhatsAppLink(lines.join('\n'));
  }, [pkg, dateText, seats, infants, area, total, perPerson]);

  const askHref = getWhatsAppLink(`Hi! I have a question about the ${pkg.title} (${aed(pkg.price)} ${UNIT_LABEL[pkg.priceUnit]}).`);
  const onBook = () => trackQuickBook(source, pkg.title, total);

  return (
    <div id={anchorId} data-no-reveal className="bg-white rounded-3xl border border-sand shadow-[0_20px_60px_-25px_rgba(15,23,42,0.35)] p-4 sm:p-5 scroll-mt-28">
      <div className="px-1">
        <h2 className="text-xl font-black text-[#0F172A] tracking-tight">Book this safari</h2>
        <p className="text-xs font-semibold text-[#56657A] mt-0.5">Pay on the day · no card needed</p>
      </div>

      {/* Options */}
      <div className="mt-3.5 space-y-2" role={packages.length > 1 ? 'radiogroup' : undefined} aria-label="Choose an option">
        {packages.map((p) => {
          const active = p.id === pkg.id;
          return (
            <button
              key={p.id}
              type="button"
              role={packages.length > 1 ? 'radio' : undefined}
              aria-checked={packages.length > 1 ? active : undefined}
              onClick={() => setPkgId(p.id)}
              className={`w-full text-left rounded-2xl border-2 px-3.5 py-3 flex items-center justify-between gap-3 transition-colors ${
                active ? 'border-[#C2410C] bg-[#FFF7ED]' : 'border-slate-200 bg-white hover:border-slate-300'
              } ${packages.length > 1 ? 'cursor-pointer' : 'cursor-default'}`}
            >
              <span className="min-w-0">
                <span className="block text-sm font-black text-[#0F172A] leading-tight">{p.title}</span>
                <span className="block text-[11px] font-semibold text-[#56657A] mt-0.5">{optionSubline(p)}</span>
              </span>
              <span className="text-right shrink-0">
                <span className="text-lg font-black text-[#0F172A]">{aed(p.price)}</span>
                <span className="block text-[10px] font-bold text-[#56657A] -mt-0.5">{p.priceUnit === 'vehicle' ? '/car' : UNIT_LABEL[p.priceUnit].replace('/ ', '/')}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* What's included */}
      <div className="mt-3 rounded-2xl bg-[#F8F6F0] border border-sand px-3.5 pt-3 pb-1">
        <div className="text-[10px] font-black uppercase tracking-[0.12em] text-[#56657A]">What's included</div>
        <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
          {pkg.includes.slice(0, 4).map((inc) => (
            <li key={inc} className="flex items-start gap-1.5 text-xs font-semibold text-[#1E293B] leading-snug">
              <Check size={13} strokeWidth={3} className="text-[#C2410C] shrink-0 mt-0.5" /> {inc}
            </li>
          ))}
        </ul>
        <a href={includedHref} className="mt-2 -mx-1 px-1 py-2 border-t border-sand flex items-center justify-between text-xs font-black text-[#0F172A] hover:text-[#C2410C]">
          See everything included
          <span className="w-6 h-6 rounded-full bg-[#C2410C] text-white flex items-center justify-center"><ChevronRight size={14} /></span>
        </a>
      </div>

      {/* Date */}
      <div className="mt-3 rounded-xl border border-slate-200 bg-white px-3 pt-2 pb-2.5">
        <label htmlFor={`bc-date-${source}`} className="text-[10px] font-black uppercase tracking-[0.12em] text-[#56657A]">Date</label>
        {pkg.eventDate ? (
          <div id={`bc-date-${source}`} className="mt-0.5 text-sm font-bold text-[#0F172A]">{prettyDate(pkg.eventDate)} only</div>
        ) : (
        <input
          id={`bc-date-${source}`}
          type="date"
          min={days?.today.iso}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="mt-0.5 w-full bg-transparent text-sm font-bold text-[#0F172A] outline-none"
        />
        )}
        {days && !pkg.eventDate && (
          <div className="mt-1.5 flex gap-1.5">
            {(['today', 'tomorrow'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setDate(days[k].iso)}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-colors ${
                  date === days[k].iso ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'border-slate-200 text-[#334155] hover:border-[#0F172A]'
                }`}
              >
                {k === 'today' ? 'Today' : 'Tomorrow'} · {days[k].label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Guests */}
      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
        <Stepper label="Guests · age 4+" value={seats} min={1} max={maxGuests} onChange={setGuests} />
        <Stepper label="Age 0–3" sub="free" value={infants} min={0} max={4} onChange={setInfants} />
      </div>

      {/* Pickup */}
      <div className="mt-2.5 rounded-xl border border-slate-200 bg-white px-3 pt-2 pb-2">
        <label htmlFor={`bc-area-${source}`} className="text-[10px] font-black uppercase tracking-[0.12em] text-[#56657A]">Pickup area · free</label>
        <select
          id={`bc-area-${source}`}
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="mt-0.5 w-full bg-transparent text-sm font-bold text-[#0F172A] outline-none cursor-pointer"
        >
          <option value="">Choose later</option>
          {FREE_PICKUP_AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
          <option value="Other area">Other area (we'll quote)</option>
        </select>
      </div>

      {/* Total */}
      <div className="mt-3.5 flex items-end justify-between gap-3 px-1">
        <span className="text-[11px] font-semibold text-[#56657A] leading-snug">{totalNote}</span>
        <span className="text-2xl sm:text-[28px] font-black text-[#0F172A] tracking-tight shrink-0">{aed(total)}</span>
      </div>

      <a
        href={bookHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onBook}
        className="mt-3 w-full h-[52px] rounded-2xl bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.98] text-white font-black text-[15px] flex items-center justify-center gap-2 shadow-lg shadow-[#C2410C]/30 transition-all"
      >
        Book now · pay on the day
      </a>
      <a
        href={askHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 w-full h-11 rounded-2xl border-2 border-slate-200 hover:border-emerald-600 text-[#0F172A] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
      >
        <MessageCircle size={16} className="text-emerald-600" /> Ask on WhatsApp
      </a>
      <p className="mt-2.5 text-center text-[11px] font-semibold text-[#56657A]">Free cancellation up to 24 hours before · licensed operator</p>

      {/* Phones: the price and button stay on screen */}
      <div
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-t border-slate-200 px-3.5 pt-2.5 flex items-center gap-3"
        style={{ paddingBottom: 'calc(10px + env(safe-area-inset-bottom, 0px))' }}
      >
        <div className="min-w-0">
          <div className="text-lg font-black text-[#0F172A] leading-none">{aed(total)}</div>
          <div className="text-[10px] font-semibold text-[#56657A] truncate mt-0.5">{pkg.title}</div>
        </div>
        <a href={bookHref} target="_blank" rel="noopener noreferrer" onClick={onBook} className="ml-auto h-12 px-5 rounded-xl bg-[#C2410C] text-white font-black text-sm flex items-center justify-center shrink-0 active:scale-[0.98]">
          Book · pay on the day
        </a>
      </div>
    </div>
  );
}
