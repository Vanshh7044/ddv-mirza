import { Link, useLocation } from 'react-router-dom';
import { Check, ChevronDown } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import PackageCard from '../components/PackageCard';
import FinalCTA from '../components/sections/FinalCTA';
import { SAFARI_PACKAGES, getWhatsAppLink, aed } from '../data/safariPackages';
import { getTopicPage } from '../data/topicPages';
import { getBreadcrumbSchema, getFaqSchema, BASE_URL } from '../data/schemaData';
import { srcSet, CARD_SIZES } from '../utils/img';
import NotFoundPage from './NotFoundPage';

export default function TopicPage() {
  const { pathname } = useLocation();
  const page = getTopicPage(pathname.replace(/\/$/, ''));
  if (!page) return <NotFoundPage />;

  const packages = page.packageIds.flatMap((id) => SAFARI_PACKAGES.filter((p) => p.id === id));
  const breadcrumbs = [{ label: 'Home', to: '/' }, { label: page.label }];
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: page.label,
    itemListElement: packages.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${BASE_URL}${p.detailPath}`, name: p.title })),
  };

  return (
    <>
      <SEO
        title={page.seoTitle}
        description={page.seoDescription}
        canonical={page.path}
        ogImage={page.photos[0].src}
        schema={[getBreadcrumbSchema(breadcrumbs, page.path), getFaqSchema(page.faqs), itemList]}
      />
      <PageHero
        dark={true}
        label={page.label}
        title={page.title}
        titleEm={page.titleEm}
        subtitle={page.subtitle}
        breadcrumbs={breadcrumbs}
        primaryCta={{ label: 'Book on WhatsApp', href: getWhatsAppLink(page.whatsAppText) }}
        price={`From ${aed(page.fromPrice)}`}
        priceNote={`${page.fromUnit} · pay on arrival`}
      />

      {/* Explainer + photos */}
      <section className="py-8 sm:py-14 bg-[#F8F6F0]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-start">
          <div className="space-y-4">
            {page.intro.map((para) => (
              <p key={para.slice(0, 30)} className="text-sm sm:text-base text-[#334155] font-medium leading-relaxed">{para}</p>
            ))}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {page.points.map((pt) => (
                <li key={pt.title} className="bg-white rounded-2xl border border-sand p-4">
                  <div className="flex items-center gap-2 font-extrabold text-[#0F172A] text-sm">
                    <Check size={15} strokeWidth={3} className="text-emerald-700 shrink-0" /> {pt.title}
                  </div>
                  <p className="text-xs sm:text-sm text-[#475569] font-medium mt-1">{pt.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {page.photos.map((ph, i) => (
              <img
                key={ph.src}
                src={ph.src}
                srcSet={srcSet(ph.src)}
                sizes={CARD_SIZES}
                alt={ph.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={`w-full rounded-2xl object-cover shadow-md ${i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/5]'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-8 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-4xl font-black text-[#0F172A] tracking-tight mb-2">{page.label} packages</h2>
          <p className="text-sm sm:text-base text-[#475569] font-medium mb-6 sm:mb-8">Tap a package for the full details, itinerary and booking.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {packages.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} />)}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-8 sm:py-14 bg-[#F8F6F0]">
        <div className="max-w-3xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight mb-5">{page.label}: questions</h2>
          <div className="space-y-3">
            {page.faqs.map((f) => (
              <details key={f.q} className="group bg-white rounded-2xl border border-sand p-4 sm:p-5">
                <summary className="flex items-center justify-between gap-3 cursor-pointer list-none font-extrabold text-[#0F172A] text-sm sm:text-base">
                  {f.q}
                  <ChevronDown size={18} className="shrink-0 text-[#C2410C] transition-transform group-open:rotate-180" />
                </summary>
                <p className="text-sm text-[#475569] font-medium mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-6">
            {page.related.map((r) => (
              <Link key={r.to} to={r.to} className="inline-flex items-center h-10 px-4 rounded-full border border-sand bg-white text-sm font-semibold text-[#0F172A] hover:border-[#C2410C] hover:text-[#C2410C] transition-colors">
                {r.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
