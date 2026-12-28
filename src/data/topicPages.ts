import { PRICES, aed, FREE_PICKUP_AREAS } from './safariPackages';

/**
 * Indexable topic pages for high-intent Google searches. Each lists the real packages for that
 * topic, a short explainer, photos and FAQs (FAQPage schema). Prices come from PRICES.
 */
export interface TopicPage {
  path: string;
  seoTitle: string;
  seoDescription: string;
  label: string;
  title: string;
  titleEm: string;
  subtitle: string;
  intro: string[];
  points: { title: string; text: string }[];
  packageIds: string[];
  photos: { src: string; alt: string }[];
  faqs: { q: string; a: string }[];
  related: { label: string; to: string }[];
  whatsAppText: string;
  fromPrice: number;
  fromUnit: string;
}

const pickupList = FREE_PICKUP_AREAS.slice(0, -1).join(', ');

export const TOPIC_PAGES: TopicPage[] = [
  {
    path: '/private-desert-safari-dubai',
    seoTitle: `Private Desert Safari Dubai from ${aed(PRICES.privateShort)} per Car`,
    seoDescription: `Private desert safari in Dubai in a private Land Cruiser, from ${aed(PRICES.privateShort)} per car, not per person. Sunrise, morning or evening. Private pickup, pay on the day.`,
    label: 'Private Desert Safari Dubai',
    title: 'Private Desert Safari',
    titleEm: 'in Dubai',
    subtitle: `A private Land Cruiser with a driver, just for your group. One price for the whole car, from ${aed(PRICES.privateShort)}. Pick a short tour, a full evening with dinner, or a night in the desert.`,
    intro: [
      'A private desert safari means we send a car and driver just for your group: no strangers, a pickup time you choose and no rushing on the dunes. You pay one price for the whole car, not per person, which works out cheaper than shared tours for families and groups.',
      `Short private tours run at sunrise, in the morning or in the evening and take 3–5 hours with dune bashing, sandboarding and a camel stop. Full evening private safaris add the desert camp with BBQ dinner and live shows, and the premium packages add a dune buggy, a private gazebo or a whole night under the stars.`,
    ],
    points: [
      { title: 'One price per car', text: 'Pay for the vehicle, not each guest. Most private tours seat up to 6.' },
      { title: 'Your own timing', text: 'Sunrise, morning or evening pickup from your hotel or home.' },
      { title: 'No strangers', text: 'Just your group in the Land Cruiser, with a licensed driver.' },
      { title: 'Pay on the day', text: 'No deposit. Book on WhatsApp and pay cash or card on the tour.' },
    ],
    packageIds: ['private-short-safari', 'sunrise-safari', 'morning-safari', 'private-evening-safari', 'standard-private-car', 'premium-private-car', 'standard-private-buggy', 'premier-private-buggy', 'lama-private-setup', 'can-am-buggy', 'private-overnight-safari'],
    photos: [
      { src: '/images/real/land-cruiser-sunset-front-v2.webp', alt: 'Private Land Cruiser on the red dunes at sunset' },
      { src: '/images/real/group-land-cruiser-dunes.webp', alt: 'A family on a private desert safari next to their Land Cruiser' },
      { src: '/images/real/friends-dune-top.webp', alt: 'Friends sitting on a dune top during a private safari' },
    ],
    faqs: [
      { q: 'How much is a private desert safari in Dubai?', a: `Our private desert safaris start from ${aed(PRICES.privateShort)} for the whole car on a short tour. A full private evening with camp, BBQ dinner and shows is ${aed(PRICES.eveningStandardPrivate)} (Standard) or ${aed(PRICES.eveningPremiumPrivate)} (Premium) per car.` },
      { q: 'Is the private safari price per person or per car?', a: 'Per car. You pay one price for the vehicle and your group, not per guest.' },
      { q: 'What is the difference between a short private tour and a private evening safari?', a: `A short private tour (${aed(PRICES.privateShort)}) is 3–5 hours of dune bashing, sandboarding and a camel stop without the camp. A private evening safari adds the desert camp with BBQ dinner and live shows.` },
      { q: 'Where do you pick up from?', a: `Free pickup from ${pickupList} and selected areas of Sharjah. For other areas, message us on WhatsApp before booking.` },
      { q: 'Do I need to pay in advance?', a: 'No. There is no deposit. Book on WhatsApp and pay by cash or card on the day of the tour.' },
    ],
    related: [
      { label: 'Overnight desert safari', to: '/evening-safari/private-overnight-safari' },
      { label: 'Dune buggy safari', to: '/dune-buggy-dubai' },
      { label: 'Evening desert safari', to: '/evening-desert-safari' },
    ],
    whatsAppText: 'Hi! I want to book a private desert safari. Please share availability for my date.',
    fromPrice: PRICES.privateShort,
    fromUnit: 'per car',
  },
  {
    path: '/quad-bike-dubai',
    seoTitle: `Quad Bike Dubai: Desert Safari + 30-min Quad from ${aed(PRICES.standardQuad)}`,
    seoDescription: `Quad biking in the Dubai desert with a full evening safari: 30-minute guided quad ride, dune bashing, camel ride, BBQ dinner and shows. From ${aed(PRICES.standardQuad)} per person.`,
    label: 'Quad Bike Dubai',
    title: 'Quad Bike Desert Safari',
    titleEm: 'in Dubai',
    subtitle: `A 30-minute guided quad bike ride on the red dunes, plus the full evening safari with dinner and shows. From ${aed(PRICES.standardQuad)} per person with hotel pickup.`,
    intro: [
      'Our quad bike safaris add a 30-minute guided quad ride to a complete evening in the desert. You ride on a marked track in the red dunes behind a guide, then carry on with dune bashing in a Land Cruiser, a camel ride, sandboarding and dinner at the camp.',
      `Choose Standard + Quad (${aed(PRICES.standardQuad)}) with the classic evening safari, or Premium + Quad (${aed(PRICES.premiumQuad)}) with smaller groups, longer dune bashing, priority majlis seating and a live-grill BBQ.`,
    ],
    points: [
      { title: '30-minute guided ride', text: 'A marked quad track on the red dunes, with a guide leading.' },
      { title: 'Safety gear included', text: 'Helmet, goggles and a safety briefing before you ride.' },
      { title: 'Full safari included', text: 'Dune bashing, camel ride, sandboarding, BBQ dinner and shows.' },
      { title: 'Hotel pickup', text: 'Pickup 3:00–3:30 PM, back at your hotel around 9:30 PM.' },
    ],
    packageIds: ['standard-quad', 'premium-quad'],
    photos: [
      { src: '/images/real/premier-quad-guest.webp', alt: 'Guest riding a quad bike on the Dubai dunes' },
      { src: '/images/real/quad-bike.webp', alt: 'Two guests on a red quad bike in the desert' },
      { src: '/images/real/dune-jump.webp', alt: 'Friends jumping on the red dunes during a safari' },
    ],
    faqs: [
      { q: 'How much is quad biking in the Dubai desert?', a: `Our quad bike safaris are ${aed(PRICES.standardQuad)} per person (Standard + 30-min Quad) or ${aed(PRICES.premiumQuad)} per person (Premium + 30-min Quad), including the full evening safari, dinner and hotel pickup.` },
      { q: 'How long is the quad bike ride?', a: '30 minutes on a guided track in the red dunes.' },
      { q: 'Do I need a driving licence to ride a quad bike?', a: 'No driving licence is needed for the guided ride. Solo riders are usually 16 or older; younger guests can ride with an adult. Tell us the ages when you book and we will confirm.' },
      { q: 'Is safety equipment provided?', a: 'Yes. Helmets and goggles are provided, and you get a safety briefing before the ride.' },
      { q: 'What else is included?', a: 'Land Cruiser dune bashing, a camel ride, sandboarding, sunset photo stops, BBQ buffet dinner, live shows and unlimited soft drinks and water, with hotel pickup and drop-off.' },
    ],
    related: [
      { label: 'Dune buggy safari', to: '/dune-buggy-dubai' },
      { label: 'Quad biking guide', to: '/guides/quad-biking-dubai-desert' },
      { label: 'Evening desert safari', to: '/evening-desert-safari' },
    ],
    whatsAppText: 'Hi! I want to book a desert safari with quad bike. Please share availability for my date.',
    fromPrice: PRICES.standardQuad,
    fromUnit: 'per person',
  },
  {
    path: '/dune-buggy-dubai',
    seoTitle: `Dune Buggy Dubai: Private Safari + Buggy from ${aed(PRICES.standardPrivateBuggy)}`,
    seoDescription: `Dune buggy desert safari in Dubai: private Land Cruiser, dune buggy ride, camp with BBQ dinner and shows. From ${aed(PRICES.standardPrivateBuggy)} per car. Pay on the day.`,
    label: 'Dune Buggy Dubai',
    title: 'Dune Buggy Safari',
    titleEm: 'in Dubai',
    subtitle: `Drive a dune buggy on the red dunes as part of a private safari, with a private Land Cruiser, dinner and shows. From ${aed(PRICES.standardPrivateBuggy)} for the whole car.`,
    intro: [
      `Our buggy packages are private safaris with a dune buggy ride included. The Exclusive Private Safari (${aed(PRICES.standardPrivateBuggy)}) gives you a 30-minute buggy ride and the standard camp. The Luxury Private Safari (${aed(PRICES.premierBuggy)}) adds the premium camp.`,
      `For the full VIP experience, the Premium VIP Desert Safari (${aed(PRICES.canAmBuggy)}) includes a Can-Am buggy, horse riding, falcon photos and VIP seating, and the Luxury Private Overnight package (${aed(PRICES.privateOvernightSafari)}) adds a night in your own desert camp.`,
    ],
    points: [
      { title: 'Buggy ride included', text: 'A dune buggy ride on the red dunes is part of every package here.' },
      { title: 'Private Land Cruiser', text: 'Your group only, with private hotel pickup and drop-off.' },
      { title: 'Dinner and shows', text: 'Desert camp with BBQ buffet dinner and live entertainment.' },
      { title: 'One price per car', text: 'Not per person. Pay by cash or card on the day.' },
    ],
    packageIds: ['standard-private-buggy', 'premier-private-buggy', 'can-am-buggy', 'private-overnight-safari'],
    photos: [
      { src: '/images/real/buggy-teryx-guest.webp', alt: 'Guest with a dune buggy on the red dunes' },
      { src: '/images/real/premier-buggy.webp', alt: 'Two guests on a dune buggy in the Dubai desert' },
      { src: '/images/real/canam-buggy-guest.webp', alt: 'Can-Am buggy on a dune top' },
    ],
    faqs: [
      { q: 'How much is a dune buggy safari in Dubai?', a: `Our private buggy safaris are ${aed(PRICES.standardPrivateBuggy)} (Exclusive, 30-minute buggy) and ${aed(PRICES.premierBuggy)} (Luxury, premium camp) per car, with the Can-Am VIP safari at ${aed(PRICES.canAmBuggy)}.` },
      { q: 'Is the price per person or per car?', a: 'Per car. Each buggy package is one price for your private group.' },
      { q: 'How long is the buggy ride?', a: 'The Exclusive Private Safari includes a 30-minute dune buggy ride. Ask us on WhatsApp for the ride time on the other packages.' },
      { q: 'Who can drive the buggy?', a: 'Tell us who will be driving when you book and we will confirm the age and licence requirements for your group.' },
      { q: 'Is dinner included?', a: 'Yes. Every buggy package includes the desert camp with a BBQ buffet dinner, live shows and soft drinks.' },
    ],
    related: [
      { label: 'Quad bike safari', to: '/quad-bike-dubai' },
      { label: 'Private desert safari', to: '/private-desert-safari-dubai' },
      { label: 'Overnight desert safari', to: '/evening-safari/private-overnight-safari' },
    ],
    whatsAppText: 'Hi! I want to book a dune buggy safari. Please share availability for my date.',
    fromPrice: PRICES.standardPrivateBuggy,
    fromUnit: 'per car',
  },
];

export const getTopicPage = (path: string) => TOPIC_PAGES.find((p) => p.path === path);
