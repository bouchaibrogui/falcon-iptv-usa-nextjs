import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair from '@/components/CtaPair';
import { FULL_ARTICLES } from '@/lib/articles';
import { HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Falcon IPTV USA | 57,000+ Channels in 4K',
  },
  description:
    'Premium IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://falcon-iptv-usa.com/', languages: { en: 'https://falcon-iptv-usa.com/' } },
};

const returnPolicy7 = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'US',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 7,
  returnFees: 'https://schema.org/FreeReturn',
  returnMethod: 'https://schema.org/ReturnByMail',
};
const returnPolicy30 = { ...returnPolicy7, merchantReturnDays: 30 };
const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Falcon IPTV USA Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://falcon-iptv-usa.com/hero-falconusa.jpg',
  brand: { '@type': 'Brand', name: 'Falcon IPTV USA' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Falcon IPTV USA',
  url: 'https://falcon-iptv-usa.com/',
  logo: 'https://falcon-iptv-usa.com/logo-falconusa.svg',
  description: 'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@falcon-iptv-usa.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@falcon-iptv-usa.com',
    availableLanguage: ['English'],
  },
};

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

const INSTALL_STEPS = [
  { n: '1', t: 'Buy or start the free trial', d: 'Message us on WhatsApp — activation takes a few minutes, no card details needed for the trial.' },
  { n: '2', t: 'Install the player app', d: 'Firestick: IBO Pro Player via Downloader (ask on WhatsApp for the current code). Smart TV, Android, iOS and more.' },
  { n: '3', t: 'Send your MAC + key', d: 'Open the app, copy the MAC address and key from the screen, and send them to us on WhatsApp.' },
  { n: '4', t: 'We activate your playlist', d: 'We switch your channels on, usually within minutes, and message you when it is ready.' },
  { n: '5', t: 'Restart the app and watch', d: 'The channels and the TV guide load by themselves. Pick a game and enjoy.' },
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />

      {/* HERO — BENTO: text left, collage right */}
      <section className="bg-gradient-to-b from-[#e8eef4] via-white to-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:py-16 lg:grid-cols-5 lg:items-stretch">
          <div className="flex flex-col justify-center lg:col-span-2">
            <p className="text-xs font-extrabold tracking-[0.25em] text-[#b91c1c] sm:text-sm">MORE THAN 185,000+ STREAMS · USA</p>
            <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-[0.95] tracking-wide text-[#0b2a4a] sm:text-6xl lg:text-7xl">
              <span className="block">Soar past cable —</span>
              <span className="grad-text block pb-1">every game, every show, live</span>
              <span className="mt-2 block text-[0.5em] normal-case leading-[1.2] tracking-normal text-slate-600">— Falcon IPTV USA in 4K &amp; 8K</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try before you pay: test everything free for 24 hours, no card details needed.
            </p>
            <div className="mt-7 max-w-md">
              <CtaPair buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" />
            </div>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-500">Worried it might be a scam, or that the quality will not hold up? You pay nothing first. Test the real service for 24 hours, see the channels and the picture with your own eyes, then decide. No pressure, no card, walk away anytime.</p>
          </div>
          {/* Bento collage */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-3" aria-label="Service at a glance">
            <div className="relative col-span-2 overflow-hidden rounded-3xl shadow-xl shadow-slate-900/10">
              <Image
                src="/hero-falconusa.jpg"
                alt="Falcon IPTV USA — 4K sports and movies at home"
                width={1600}
                height={900}
                className="kenburns h-full min-h-[260px] w-full object-cover"
                priority
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-[#0b2a4a]/90 px-4 py-1.5 text-xs font-extrabold tracking-wide text-white">NFL · NBA · MLB · UFC PPV · 4K</span>
            </div>
            <div className="rounded-3xl bg-[#0b2a4a] p-5 text-white shadow-lg">
              <p className="font-display text-4xl font-bold leading-none">57,000+</p>
              <p className="mt-2 text-sm font-semibold text-white/80">Live channels</p>
            </div>
            <div className="rounded-3xl bg-[#ffa51f] p-5 text-black shadow-lg">
              <p className="font-display text-4xl font-bold leading-none">185,000+</p>
              <p className="mt-2 text-sm font-semibold text-black/70">Movies &amp; series</p>
            </div>
            <div className="rounded-3xl border-2 border-[#0b2a4a]/15 bg-white p-5 shadow-lg">
              <p className="font-display text-4xl font-bold leading-none text-[#0b2a4a]">49,000+</p>
              <p className="mt-2 text-sm font-semibold text-slate-500">Series in the library</p>
            </div>
            <div className="rounded-3xl border-2 border-[#b91c1c]/30 bg-[#fff5f5] p-5 shadow-lg">
              <p className="font-display text-4xl font-bold leading-none text-[#b91c1c]">24h free</p>
              <p className="mt-2 text-sm font-semibold text-slate-600">Full access, no card needed</p>
            </div>
          </div>
        </div>
        <div className="usa-stripe mx-auto h-1.5 max-w-7xl rounded-full" aria-hidden="true" />
      </section>

      {/* BENTO FEATURES */}
      <section className="mx-auto max-w-7xl px-4 py-14" aria-label="Why Falcon IPTV USA">
        <p className="text-center text-sm font-extrabold tracking-[0.25em] text-[#b91c1c]">WHY FALCON IPTV USA</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold uppercase tracking-wide text-slate-900 sm:text-5xl">One subscription. <span className="grad-text">Every screen.</span></h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-[#0b2a4a] p-7 text-white shadow-xl md:col-span-2">
            <h3 className="font-display text-3xl font-bold uppercase tracking-wide">Premium sports &amp; PPV</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-white/80">NFL Sunday games, NBA, UFC and boxing pay-per-views, Champions League and every major league — included in Premium, no extra pay-per-view fees. <Link href="/blog/falcon-iptv-usa-for-sports-fans" className="font-bold text-[#ffc93c] underline">Every league in one place →</Link></p>
          </div>
          <div className="rounded-3xl bg-[#ffa51f] p-7 text-black shadow-xl">
            <h3 className="font-display text-3xl font-bold uppercase tracking-wide">True 4K &amp; 8K</h3>
            <p className="mt-3 text-sm leading-relaxed text-black/75">Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.</p>
          </div>
          <div className="rounded-3xl border-2 border-[#0b2a4a]/10 bg-white p-7 shadow-lg">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#0b2a4a]">57,000+ channels</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">ABC, NBC, CBS, FOX, ESPN, HBO, Showtime, Starz — plus news, kids, documentaries and international channels.</p>
          </div>
          <div className="rounded-3xl border-2 border-brand/50 bg-[#fff7ed] p-7 shadow-lg md:col-span-2">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-slate-900">See it with your own eyes</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Test the real channels, the real picture and the real guide for 24 hours before you pay anything. No card details needed, no pressure, walk away anytime. <Link href="/blog/falcon-iptv-usa-free-trial" className="font-bold text-brand-dark underline">How the free trial works →</Link></p>
          </div>
          <div className="rounded-3xl border-2 border-[#0b2a4a]/10 bg-white p-7 shadow-lg">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#0b2a4a]">WhatsApp support</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">A real person answers on WhatsApp, in English — including free remote installation.</p>
          </div>
          <div className="rounded-3xl border-2 border-[#0b2a4a]/10 bg-white p-7 shadow-lg">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#0b2a4a]">Cancel anytime</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">No lock-in. Your plan ends when you say so, and nothing renews by itself.</p>
          </div>
          <div className="rounded-3xl bg-[#b91c1c] p-7 text-white shadow-xl">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide">One login, every screen</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/85">Firestick, Smart TV, Android, iPhone, Apple TV, Windows, Mac — and multi-device plans for the whole house.</p>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-center text-sm font-extrabold tracking-[0.25em] text-[#b91c1c]">OUR IPTV PLANS</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold uppercase tracking-wide text-slate-900 sm:text-5xl">Try it free — <span className="grad-text">no risk, no pressure</span></h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-500">Pick a plan — Buy on top, free trial right underneath, on every card. No card details needed for the trial.</p>
        <div className="mt-10"><PricingSection /></div>
      </section>

      {/* SPORTS STRIP */}
      <section className="bg-[#0b2a4a] py-14 text-white" aria-label="Tonight on TV">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold tracking-[0.25em] text-[#ffc93c]">TONIGHT ON TV</p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-wide">What to watch tonight</h2>
            </div>
            <Link href="/blog/falcon-iptv-usa-for-sports-fans" className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10">Every league in one place →</Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TONIGHT.map((t) => (
              <div key={t.ch + t.time} className="rounded-3xl bg-white/10 p-5 backdrop-blur">
                <p className="font-display text-2xl font-bold text-[#ffc93c]">{t.time}</p>
                <p className="mt-1 text-lg font-bold">{t.ch}</p>
                <p className="mt-1 text-sm text-white/75">{t.show}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: '/blog/falcon-iptv-nfl', label: 'NFL — every game' },
              { href: '/blog/falcon-iptv-nba', label: 'NBA — every game live' },
              { href: '/blog/falcon-iptv-mlb', label: 'MLB — home & away' },
              { href: '/blog/falcon-iptv-usa-4k', label: 'Watch it all in 4K' },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="rounded-2xl border border-white/25 px-5 py-3.5 text-center text-sm font-bold text-white transition hover:bg-white/10">{l.label} →</Link>
            ))}
          </div>
          <div className="mx-auto mt-10 max-w-sm">
            <CtaPair buyLabel="BUY NOW" trialLabel="START FREE 24-HOUR TRIAL" note={false} tone="dark" />
          </div>
        </div>
      </section>

      {/* INSTALL STEPS */}
      <section className="mx-auto max-w-7xl px-4 py-14" aria-label="Install in 5 steps">
        <p className="text-center text-sm font-extrabold tracking-[0.25em] text-[#b91c1c]">SETUP IN 5 STEPS</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold uppercase tracking-wide text-slate-900 sm:text-5xl">From box to first game in 5 steps</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-5">
          {INSTALL_STEPS.map((s) => (
            <div key={s.n} className="rounded-3xl border-2 border-[#0b2a4a]/10 bg-white p-5 shadow-lg">
              <p className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0b2a4a] font-display text-2xl font-bold text-white">{s.n}</p>
              <h3 className="mt-3 font-bold leading-snug text-slate-900">{s.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{s.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center">
          <Link href="/install" className="font-bold text-brand-dark">See the full installation guide for every device →</Link>
        </p>
        <div className="mx-auto mt-8 max-w-sm">
          <CtaPair buyLabel="BUY NOW" trialLabel="START FREE 24-HOUR TRIAL" />
        </div>
      </section>

      {/* LATEST GUIDES */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-center text-sm font-extrabold tracking-[0.25em] text-[#b91c1c]">PREMIUM IPTV GUIDES</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold uppercase tracking-wide text-slate-900 sm:text-5xl">Latest premium guides</h2>
        <p className="mt-3 text-center text-slate-500">{FULL_ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <p className="mt-8 text-center"><Link href="/blog" className="font-bold text-brand-dark">See all guides →</Link></p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className="text-center font-display text-4xl font-bold uppercase tracking-wide text-slate-900 sm:text-5xl">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="rounded-3xl border-2 border-[#0b2a4a]/10 bg-white p-5 shadow-lg">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-sm">
          <CtaPair buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" />
        </div>
      </section>
    </>
  );
}
