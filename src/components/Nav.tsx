import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, MessageCircle, Compass, ArrowRight, ShieldCheck } from 'lucide-react';
import { getWhatsAppLink, PRICES, aed } from '../data/safariPackages';
import { trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';

const desertSafariMenu = [
  {
    heading: 'Evening Safari (Most Popular)',
    items: [
      { label: 'All Evening Packages', sub: 'Compare Standard / Premium / VIP', href: '/evening-desert-safari' },
      { label: `Standard Package (${aed(PRICES.eveningStandard)})`, sub: 'Dune Bashing, BBQ & Shows', href: '/evening-safari/standard' },
      { label: `Premium Package (${aed(PRICES.eveningPremium)})`, sub: 'Priority Seating & Live Grill', href: '/evening-safari/premium' },
      { label: `Standard + Quad (${aed(PRICES.standardQuad)})`, sub: 'Safari + 30-min quad bike', href: '/evening-safari/standard-quad' },
      { label: `Premium + Quad (${aed(PRICES.premiumQuad)})`, sub: 'Most booked · 30-min quad', href: '/evening-safari/premium-quad' },
      { label: `VIP Safari + Dinner (${aed(PRICES.eveningVip)})`, sub: 'Per person · VIP seating', href: '/evening-safari/vip' },
      { label: `VIP + Sofa Seating (${aed(PRICES.eveningVipSofa)})`, sub: 'Per person · sofa seating', href: '/evening-safari/vip-sofa' },
      { label: `Standard Private Evening Safari (${aed(PRICES.eveningStandardPrivate)})`, sub: 'Evening Standard in a private car', href: '/evening-safari/standard-private-car' },
      { label: `Private Premium Pickup Safari (${aed(PRICES.eveningPremiumPrivate)})`, sub: 'Evening Premium in a private car', href: '/evening-safari/premium-private-car' },
      { label: `Exclusive Private + 30-min Buggy (${aed(PRICES.standardPrivateBuggy)})`, sub: 'Private car, buggy, BBQ & shows', href: '/evening-safari/standard-private-buggy' },
      { label: `Luxury Private Safari + Buggy (${aed(PRICES.premierBuggy)})`, sub: 'Private car, Premium Camp & buggy', href: '/evening-safari/premier-private-buggy' },
      { label: `Premium VIP + Can-Am Buggy (${aed(PRICES.canAmBuggy)})`, sub: 'Can-Am buggy, horse riding & VIP seating', href: '/evening-safari/premium-vip-safari' },
    ],
  },
  {
    heading: 'Private Short Tours & Self-Drive',
    items: [
      { label: `Private Short Safari (${aed(PRICES.privateShort)})`, sub: 'Private car with a driver · 3–4 hours', href: '/evening-safari/private-short-safari' },
      { label: `Sunrise Safari (${aed(PRICES.sunrise)})`, sub: 'Private car at dawn · up to 6', href: '/morning-safari' },
      { label: `Morning Safari (${aed(PRICES.morning)})`, sub: 'Private car · dune bashing', href: '/morning-safari' },
      { label: `Private Evening Short Tour (${aed(PRICES.eveningExpress)})`, sub: 'Private car · sunset, no camp', href: '/morning-safari' },
      { label: `Self-Drive Safari (from ${aed(PRICES.selfDrive)})`, sub: 'Drive to our camp · no pickup', href: '/self-drive' },
    ],
  },
  {
    heading: 'VIP & Private Setups',
    items: [
      { label: 'VIP Traditional Arabic', sub: `${aed(PRICES.vipTraditional)} / 2 adults · Falcon & Majlis`, href: '/vip-traditional-arabic' },
      { label: 'Private Desert Camp Setup', sub: `From ${aed(PRICES.privateCamp)} · Custom Private Camp`, href: '/private-desert-setup' },
      { label: 'Luxury Private Overnight', sub: `${aed(PRICES.privateOvernightSafari)} per car · all inclusive`, href: '/evening-safari/private-overnight-safari' },
      { label: 'Lama Private Setup + Gazebo', sub: `${aed(PRICES.lamaPrivate)} · Pickup included`, href: '/evening-safari/lama-private-setup' },
    ],
  },
  {
    heading: 'City Tours & Cruises',
    items: [
      { label: `Dubai Sharing Tour (from ${aed(PRICES.dubaiCityShared)})`, sub: `Per person · full day ${aed(PRICES.dubaiCityFullShared)}`, href: '/tours/dubai-city-tour-sharing' },
      { label: `Private Dubai Tour (from ${aed(PRICES.dubaiCityTour)})`, sub: `Per car · full day ${aed(PRICES.dubaiCityFullPrivate)}`, href: '/tours/dubai-city-tour' },
      { label: `Abu Dhabi Sharing (from ${aed(PRICES.abuDhabiShared)})`, sub: `Per person · full day ${aed(PRICES.abuDhabiFullShared)}`, href: '/tours/abu-dhabi-city-tour-sharing' },
      { label: `Private Abu Dhabi (from ${aed(PRICES.abuDhabiPrivate)})`, sub: `Per car · full day ${aed(PRICES.abuDhabiCityTour)}`, href: '/tours/private-abu-dhabi-tour' },
      { label: `Grand Mosque Tour (${aed(PRICES.grandMosqueTour)})`, sub: 'Private car · Sheikh Zayed Mosque', href: '/tours/sheikh-zayed-grand-mosque-tour' },
      { label: `Marina Dinner Cruise (${aed(PRICES.dhowCruise)})`, sub: 'Dinner cruise with hotel pickup', href: '/tours/dinner-cruise-dubai-marina' },
      { label: `City + Safari Combo (${aed(PRICES.cityTourSafariCombo)})`, sub: 'Full day, best value', href: '/tours/dubai-city-tour-desert-safari-combo' },
    ],
  },
];

const mobileMenuItems = [
  { label: `⭐ Evening Standard (${aed(PRICES.eveningStandard)})`, sub: 'Dune Bashing, BBQ & Shows', to: '/evening-safari/standard' },
  { label: `🔥 Evening Premium (${aed(PRICES.eveningPremium)})`, sub: 'Priority Seating & Live Grill', to: '/evening-safari/premium' },
  { label: `🏍️ Premium + 30-min Quad (${aed(PRICES.premiumQuad)})`, sub: 'Most booked combo', to: '/evening-safari/premium-quad' },
  { label: `👑 VIP Safari + Dinner (${aed(PRICES.eveningVip)})`, sub: 'Per person · VIP seating', to: '/evening-safari/vip' },
  { label: `🚙 Private Premium Pickup (${aed(PRICES.eveningPremiumPrivate)})`, sub: 'Evening Premium in a private car', to: '/evening-safari/premium-private-car' },
  { label: `🏎️ Standard Private + Buggy (${aed(PRICES.standardPrivateBuggy)})`, sub: 'Private car, buggy, BBQ & shows', to: '/evening-safari/standard-private-buggy' },
  { label: `🏜️ Luxury Private + Buggy (${aed(PRICES.premierBuggy)})`, sub: 'Private car, Premium Camp & buggy', to: '/evening-safari/premier-private-buggy' },
  { label: `🏁 Premium VIP + Can-Am Buggy (${aed(PRICES.canAmBuggy)})`, sub: 'Can-Am buggy, horse riding & VIP seating', to: '/evening-safari/premium-vip-safari' },
  { label: `🚙 Private Short Safari (${aed(PRICES.privateShort)})`, sub: 'Private car with a driver · 3–4 hours', to: '/evening-safari/private-short-safari' },
  { label: `🌅 Sunrise / Morning Safari (${aed(PRICES.sunrise)})`, sub: 'Private car · up to 6', to: '/morning-safari' },
  { label: `🚗 Self-Drive Safari (from ${aed(PRICES.selfDrive)})`, sub: 'Drive to our camp', to: '/self-drive' },
  { label: '🎪 Private Desert Camp Setup', sub: 'Exclusive isolated camp', to: '/private-desert-setup' },
  { label: `🌙 Luxury Private Overnight (${aed(PRICES.privateOvernightSafari)})`, sub: 'Private car · all inclusive', to: '/evening-safari/private-overnight-safari' },
  { label: `✨ Lama Private Gazebo (${aed(PRICES.lamaPrivate)})`, sub: 'Pickup included', to: '/evening-safari/lama-private-setup' },
  { label: '🏙️ City Tours & Dinner Cruise', sub: `Sharing from ${aed(PRICES.dubaiCityShared)} · private cars from ${aed(PRICES.dubaiCityTour)}`, to: '/city-tours' },
  { label: '📋 View All Packages', sub: 'Compare complete catalogue', to: '/desert-safari' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileSafariAccordion, setMobileSafariAccordion] = useState(true);
  const navRef = useRef<HTMLDivElement>(null);
  const megaRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 25);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Most pages (and the home page) open on a dark hero, so the unscrolled transparent bar
  // needs light text. Package pages open on a light page with a photo mosaic instead.
  const lightTop = location.pathname.startsWith('/evening-safari/') || location.pathname === '/morning-safari';
  const onDark = !lightTop && !scrolled;
  const linkCls = onDark
    ? 'text-white/85 hover:text-white hover:bg-white/10'
    : 'text-[#334155] hover:bg-slate-100';
  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(`${path}/`);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll on mobile when menu is active
  useEffect(() => {
    if (mobileMenuOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [mobileMenuOpen]);

  // Close mega menu on outside click or ESC
  useEffect(() => {
    const handleDown = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleDown);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleNavClick = (to: string) => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    navigate(to);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Top utility bar — desktop only */}
      <div className={`hidden lg:flex items-center justify-end gap-6 px-10 py-1.5 text-xs font-bold transition-all duration-300 ${onDark ? 'text-white/80' : 'text-slate-700'} ${scrolled ? 'opacity-0 -translate-y-full pointer-events-none' : 'opacity-100'}`}>
        <a href="tel:+971556015834" onClick={() => trackPhoneClick('nav_utility')} className="flex items-center gap-1.5 hover:text-[#C2410C] transition-colors pointer-events-auto">
          <Phone size={13} className="text-[#C2410C]" /> +971 55 601 5834
        </a>
        <span className={onDark ? 'text-white/30' : 'text-slate-300'}>·</span>
        <span className={`uppercase tracking-wider ${onDark ? 'text-white/60' : 'text-slate-600'}`}>DET Licensed Operator · Since 2010</span>
      </div>

      {/* Main Navbar Bar */}
      <div className="px-2.5 sm:px-4 md:px-6 pointer-events-auto" style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
        <div
          ref={navRef}
          className={`max-w-[1780px] mx-auto flex items-center justify-between transition-all duration-300 ease-out ${
            scrolled
              ? 'bg-white/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-slate-200/80 rounded-2xl px-3.5 sm:px-6 py-2 sm:py-2.5 mt-1 sm:mt-2'
              : 'bg-transparent px-2 py-2.5 sm:py-3'
          }`}
        >
          {/* Brand */}
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 sm:gap-3 group shrink min-w-0">
            <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${scrolled ? 'bg-[#C2410C] text-white shadow-md' : 'bg-white/95 text-[#C2410C] border border-white/60 shadow-md backdrop-blur-md'}`}>
              <Compass className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-45 transition-transform duration-300" />
            </div>
            <div className="min-w-0">
              <div className={`text-xs min-[360px]:text-sm sm:text-lg md:text-xl font-black tracking-tight leading-tight truncate max-w-[140px] min-[360px]:max-w-[185px] sm:max-w-none transition-colors ${onDark ? 'text-white' : 'text-[#0F172A]'}`}>
                Dubai Dune Tours
              </div>
              <div className={`text-[9px] sm:text-[10px] font-extrabold tracking-wider uppercase leading-none truncate ${onDark ? 'text-[#FB923C]' : 'text-[#C2410C]'}`}>
                Direct Operator · 4.9★
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 relative" ref={megaRef}>

            {/* Mega Menu Trigger */}
            <button
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              className={`flex items-center gap-1.5 px-3 xl:px-4 py-2 text-sm font-bold rounded-xl transition-all cursor-pointer ${
                megaMenuOpen ? 'text-[#9A3412] bg-[#C2410C]/10' : linkCls
              }`}
              aria-expanded={megaMenuOpen}
            >
              Desert Safaris
              <ChevronDown size={15} className={`transition-transform duration-200 ${megaMenuOpen ? 'rotate-180 text-[#C2410C]' : ''}`} />
            </button>

            {[
              { to: '/city-tours', label: 'City Tours' },
              { to: '/attraction-tickets', label: 'Tickets' },
              { to: '/transport', label: 'Transfers' },
              { to: '/guides', label: 'Guides' },
              { to: '/about', label: 'About', xlOnly: true },
              { to: '/contact', label: 'Contact' },
            ].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                aria-current={isActive(l.to) ? 'page' : undefined}
                className={`${'xlOnly' in l ? 'hidden xl:inline-flex' : ''} px-3 xl:px-4 py-2 text-sm font-bold rounded-xl transition-colors ${
                  isActive(l.to) ? 'text-[#C2410C]' : linkCls
                }`}
              >
                {l.label}
              </Link>
            ))}

            {/* Mega Menu Dropdown */}
            {megaMenuOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[960px] max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 pointer-events-auto nav-pop">
                <div className="grid grid-cols-4 gap-6">
                  {desertSafariMenu.map((group) => (
                    <div key={group.heading}>
                      <div className="text-xs font-black text-[#C2410C] uppercase tracking-wider mb-3 pb-2 border-b border-slate-100">
                        {group.heading}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {group.items.map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => handleNavClick(item.href)}
                            className="text-left group rounded-xl p-2 hover:bg-[#F8F6F0] transition-colors cursor-pointer w-full"
                          >
                            <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#C2410C] transition-colors">
                              {item.label}
                            </div>
                            <div className="text-xs text-[#56657A] mt-0.5 leading-snug font-medium">
                              {item.sub}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <p className="text-xs text-[#56657A] font-semibold">
                    Pay on the day · Zero deposit · Free 24h cancellation
                  </p>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/desert-safari')}
                    className="text-xs font-bold text-[#C2410C] hover:text-[#9A3412] flex items-center gap-1 cursor-pointer"
                  >
                    View All Packages <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            )}
          </nav>

          {/* CTA & Mobile Hamburger Button */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Desktop WhatsApp Button */}
            <a
              href={getWhatsAppLink('Hi! I want to book a desert safari with Dubai Dune Tours.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('nav_desktop', undefined, undefined)}
              className="hidden sm:inline-flex items-center gap-2 bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs sm:text-sm font-bold px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl transition-all shadow-md shadow-[#C2410C]/20 hover:scale-105 active:scale-95"
            >
              <MessageCircle size={16} />
              <span className="hidden xl:inline">WhatsApp Booking</span><span className="xl:hidden">Book Now</span>
            </a>

            {/* Mobile Direct Call Shortcut button */}
            <a
              href="tel:+971556015834"
              className="sm:hidden w-10 h-10 rounded-xl bg-slate-100/90 text-[#0F172A] border border-slate-200/80 flex items-center justify-center active:scale-95 transition-transform"
              aria-label="Call Dubai Dune Tours"
            >
              <Phone size={17} className="text-[#C2410C]" />
            </a>

            {/* Mobile Menu Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center transition-all cursor-pointer active:scale-95"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} className="text-[#0F172A]" /> : <Menu size={20} className="text-[#0F172A]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Full-Screen Drawer Overlay */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-md pointer-events-auto flex flex-col justify-end sm:justify-center p-2.5 sm:p-4 nav-fade"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div 
            ref={drawerRef}
            data-lenis-prevent
            className="bg-white border border-slate-200 rounded-3xl shadow-2xl p-4 sm:p-5 max-h-[90vh] overflow-y-auto flex flex-col justify-between w-full max-w-lg mx-auto"
            style={{ overscrollBehavior: 'contain', WebkitOverflowScrolling: 'touch' }}
          >
            <div>
              {/* Drawer Top Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#C2410C] text-white flex items-center justify-center">
                    <Compass size={15} />
                  </div>
                  <div>
                    <span className="text-xs font-black text-[#0F172A]">Dubai Dune Tours</span>
                    <div className="text-[9px] font-bold text-emerald-700">Pay On Arrival · No Deposit</div>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-[#0F172A] active:scale-95 transition-transform"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-1">
                <button
                  onClick={() => handleNavClick('/')}
                  className="text-left text-sm font-bold text-[#0F172A] hover:text-[#C2410C] py-2.5 px-3 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-between"
                >
                  <span>Home Page</span>
                  <ArrowRight size={14} className="text-slate-400" />
                </button>

                {/* Desert Safari Accordion */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/70 my-1">
                  <button
                    onClick={() => setMobileSafariAccordion(!mobileSafariAccordion)}
                    className="w-full text-left text-sm font-bold text-[#0F172A] py-3 px-3.5 flex items-center justify-between"
                    aria-expanded={mobileSafariAccordion}
                  >
                    <span className="flex items-center gap-2">
                      <Compass size={16} className="text-[#C2410C]" />
                      <span>Safari Packages & Tiers</span>
                    </span>
                    <ChevronDown size={16} className={`text-slate-500 transition-transform duration-200 ${mobileSafariAccordion ? 'rotate-180' : ''}`} />
                  </button>

                  {mobileSafariAccordion && (
                    <div className="px-2.5 pb-2.5 pt-1 flex flex-col gap-1 border-t border-slate-200 bg-white">
                      {mobileMenuItems.map((sub) => (
                        <button
                          key={sub.to}
                          onClick={() => handleNavClick(sub.to)}
                          className="text-left p-2 rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-between group"
                        >
                          <div>
                            <div className="text-xs font-bold text-[#1E293B] group-hover:text-[#C2410C] transition-colors">{sub.label}</div>
                            <div className="text-[10px] text-[#56657A] font-medium">{sub.sub}</div>
                          </div>
                          <ArrowRight size={12} className="text-slate-400 group-hover:text-[#C2410C] shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleNavClick('/about')}
                  className="text-left text-sm font-bold text-[#0F172A] hover:text-[#C2410C] py-2.5 px-3 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-between"
                >
                  <span>About Our Fleet & Drivers</span>
                  <ArrowRight size={14} className="text-slate-400" />
                </button>

                <button
                  onClick={() => handleNavClick('/book')}
                  className="text-left text-sm font-bold text-[#C2410C] py-2.5 px-3 rounded-xl bg-[#C2410C]/5 hover:bg-[#C2410C]/10 transition-all flex items-center justify-between"
                >
                  <span>Book Online (form)</span>
                  <ArrowRight size={14} />
                </button>

                <button
                  onClick={() => handleNavClick('/attraction-tickets')}
                  className="text-left text-sm font-bold text-[#0F172A] hover:text-[#C2410C] py-2.5 px-3 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-between"
                >
                  <span>Attraction Tickets</span>
                  <ArrowRight size={14} className="text-slate-400" />
                </button>

                <button
                  onClick={() => handleNavClick('/transport')}
                  className="text-left text-sm font-bold text-[#0F172A] hover:text-[#C2410C] py-2.5 px-3 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-between"
                >
                  <span>Airport & Private Transfers</span>
                  <ArrowRight size={14} className="text-slate-400" />
                </button>

                <button
                  onClick={() => handleNavClick('/guides')}
                  className="text-left text-sm font-bold text-[#0F172A] hover:text-[#C2410C] py-2.5 px-3 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-between"
                >
                  <span>Travel Guides & Tips</span>
                  <ArrowRight size={14} className="text-slate-400" />
                </button>

                <button
                  onClick={() => handleNavClick('/contact')}
                  className="text-left text-sm font-bold text-[#0F172A] hover:text-[#C2410C] py-2.5 px-3 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-between"
                >
                  <span>Contact & Dispatch Location</span>
                  <ArrowRight size={14} className="text-slate-400" />
                </button>
              </nav>
            </div>

            {/* Bottom Drawer Actions */}
            <div className="flex flex-col gap-2 pt-3 mt-3 border-t border-slate-100">
              <a
                href={getWhatsAppLink('Hi! I want to book a desert safari package with Dubai Dune Tours.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => { trackWhatsAppClick('nav_drawer', undefined, undefined); setMobileMenuOpen(false); }}
                className="w-full bg-[#C2410C] hover:bg-[#9A3412] text-white text-center py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#C2410C]/25 active:scale-98"
              >
                <MessageCircle size={17} /> Instant WhatsApp Booking
              </a>
              <a
                href="tel:+971556015834"
                onClick={() => { trackPhoneClick('nav_drawer'); setMobileMenuOpen(false); }}
                className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#0F172A] text-center py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2"
              >
                <Phone size={14} className="text-[#C2410C]" /> Call Direct: +971 55 601 5834
              </a>
              <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-slate-400 text-center pt-1">
                <ShieldCheck size={12} className="text-emerald-500" />
                <span>DET Licensed Operator Since 2010</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
