import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import PackageGrid from '../components/sections/PackageGrid';
import WhyDirect from '../components/sections/WhyDirect';
import FinalCTA from '../components/sections/FinalCTA';
import { CITY_TOURS, PRICES, aed, getWhatsAppLink } from '../data/safariPackages';
import { getBreadcrumbSchema, BASE_URL } from '../data/schemaData';

export default function CityToursPage() {
  const breadcrumbs = [{ label: 'Home', to: '/' }, { label: 'City Tours & Cruises' }];

  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Dubai & Abu Dhabi City Tours',
    itemListElement: CITY_TOURS.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${BASE_URL}${t.detailPath}`,
      name: t.title,
    })),
  };

  return (
    <>
      <SEO
        title={`Dubai & Abu Dhabi City Tours from ${aed(PRICES.dubaiCityShared)}`}
        description={`Dubai city tours from ${aed(PRICES.dubaiCityShared)} per person sharing or ${aed(PRICES.dubaiCityTour)} per private car, Abu Dhabi from ${aed(PRICES.abuDhabiShared)} per person or ${aed(PRICES.abuDhabiPrivate)} per car, Marina dhow cruise dinner (${aed(PRICES.dhowCruise)}) and city + safari combos. Free hotel pickup, pay on arrival.`}
        canonical="/city-tours"
        schema={[getBreadcrumbSchema(breadcrumbs, '/city-tours'), listSchema]}
      />
      <PageHero
        label="City Tours · Cruises · Combos"
        title="Dubai & Abu Dhabi"
        titleEm="City Tours"
        subtitle="Shared tours priced per person, private cars for up to 6 people, plus Marina dinner cruises. Pickup from Dubai, Sharjah or Ajman, no deposit — pay on the day."
        breadcrumbs={breadcrumbs}
        primaryCta={{ label: 'Ask About City Tours', href: getWhatsAppLink('Hi! I would like information about your Dubai / Abu Dhabi city tours.') }}
        price={aed(PRICES.dubaiCityShared)}
        priceNote="per person, sharing"
      />
      <PackageGrid initialTab="city" />
      <WhyDirect />
      <FinalCTA />
    </>
  );
}
