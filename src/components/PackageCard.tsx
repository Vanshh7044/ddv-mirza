import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { aed, OFFER_LABEL, UNIT_LABEL, WAS, type SafariPackage } from '../data/safariPackages';
import PackageImage from './PackageImage';

// Card labels: a short tag (badge or type) and the kind of tour for the detail line
const cardKind = (p: SafariPackage) =>
  p.category === 'selfdrive' ? 'Self-drive' : p.priceUnit === 'person' ? 'Sharing' : 'Private';
const cardTag = (p: SafariPackage) =>
  p.id === 'sunrise-safari' ? 'Sunrise'
    : p.id === 'morning-safari' ? 'Morning'
    : p.id === 'private-evening-safari' ? 'Evening'
    : p.badge ?? (p.category === 'city' ? 'City tour' : cardKind(p));

/** Photo card for a package: tag, duration · type · location, title and price. Opens the package page. */
export default function PackageCard({ pkg }: { pkg: SafariPackage }) {
  const isHighlighted = pkg.isPopular || pkg.badge === 'VIP LUXURY';
  return (
    <Link
      to={pkg.detailPath}
      aria-label={`${pkg.title}, ${aed(pkg.price)} ${UNIT_LABEL[pkg.priceUnit]}`}
      className={`group relative block aspect-[4/5] rounded-3xl overflow-hidden bg-[#0F172A] shadow-md hover:shadow-2xl transition-all duration-300 sm:hover:-translate-y-1 ${
        isHighlighted ? 'ring-2 ring-[#C2410C]' : ''
      }`}
    >
      <PackageImage pkg={pkg} className="group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

      {/* Tag and arrow */}
      <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
        <span className="bg-white/95 text-[#0F172A] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] px-3.5 py-2 rounded-full shadow-sm">
          {cardTag(pkg)}
        </span>
        <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 text-[#0F172A] flex items-center justify-center shadow-sm group-hover:bg-[#C2410C] group-hover:text-white transition-colors">
          <ArrowUpRight size={18} strokeWidth={2.5} />
        </span>
      </div>

      {/* Details */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
        <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 truncate">
          {pkg.duration}
          <span className="text-[#FB923C] mx-1.5">•</span>
          {cardKind(pkg)}
          <span className="text-[#FB923C] mx-1.5">•</span>
          {pkg.location}
        </div>
        <h3 className="text-[22px] sm:text-2xl font-extrabold leading-tight mt-1.5 text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]">{pkg.title}</h3>
        <div className="border-t border-white/25 mt-3.5 pt-3.5 flex items-baseline gap-1.5">
          <span className="text-2xl sm:text-3xl font-black tracking-tight">{aed(pkg.price)}</span>
          <span className="text-xs sm:text-sm font-medium text-white/75">{UNIT_LABEL[pkg.priceUnit]}</span>
          {WAS[pkg.id] && (
            <span className="ml-auto text-right leading-tight">
              <span className="block text-sm font-bold text-white/70 line-through">{aed(WAS[pkg.id])}</span>
              <span className="block text-[11px] font-bold text-[#FDBA74]">{OFFER_LABEL}</span>
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
