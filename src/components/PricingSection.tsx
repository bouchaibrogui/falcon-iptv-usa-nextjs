'use client';

import { useState } from 'react';
import { BASIC_FEATURES, BASIC_PLANS, BUY_LINK, PREMIUM_FEATURES, PREMIUM_PLANS, TRIAL_LINK } from '@/lib/site';

function Crown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M3 17h18M4 17l-1.2-8L8 13l4-7 4 7 5.2-4L20 17" />
    </svg>
  );
}

function planBadge(name: string): string | undefined {
  if (name === '3 months') return 'Save 17%';
  if (name === '6 months') return 'Best value';
  if (name === '12 months') return 'MOST POPULAR';
  return undefined;
}

function PlanCard({ tier, name, price, perMonth, baseMonthly, features, badge, elevated }: {
  tier: 'Basic' | 'Premium'; name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string; elevated?: boolean;
}) {
  const [whole, cents] = price.toFixed(2).split('.');
  return (
    <article className={`relative flex flex-col rounded-3xl border bg-white p-6 shadow-lg shadow-slate-900/5 ${elevated ? 'z-10 border-brand bg-[#fffaf0] shadow-2xl shadow-brand/20 ring-2 ring-brand lg:-translate-y-3 lg:scale-[1.04]' : 'border-slate-200'}`}>
      <span className="absolute inset-x-0 top-0 h-1.5 rounded-t-3xl bg-gradient-to-r from-[#1f4e79] via-[#ffa51f] to-[#b91c1c]" aria-hidden="true" />
      {badge === 'MOST POPULAR' ? (
        <span className="grad-btn absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold">
          <Crown />MOST POPULAR
        </span>
      ) : badge ? (
        <span className="absolute right-3 top-4 rounded-full bg-[#e8eef4] px-3 py-1 text-xs font-bold text-[#0b2a4a]">{badge}</span>
      ) : null}
      <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#0b2a4a]">{name}</h3>
      {perMonth && <p className="mt-1 text-xs text-slate-500">{perMonth} (instead of {'$'}{baseMonthly}/mo)</p>}
      <p className="mt-3 flex items-start text-slate-900">
        <span className="mt-2 text-lg font-bold">$</span>
        <span className="font-display text-5xl font-bold leading-none">{whole}</span>
        <span className="mt-2 text-lg font-bold">.{cents}</span>
      </p>
      <ul className="mt-5 flex-1 space-y-1.5 text-sm text-slate-600">
        {features.map((f) => <li key={f}>✓ {f}</li>)}
      </ul>
      {/* Stacked CTA pair: BUY on top, FREE TRIAL directly underneath, same width. */}
      <div className="mt-5 flex w-full flex-col gap-2.5">
        <a href={BUY_LINK} className="block w-full rounded-2xl bg-[#0b2a4a] px-4 py-3 text-center text-sm font-extrabold tracking-wide text-white shadow-lg shadow-[#0b2a4a]/25 transition hover:bg-[#1f4e79]">
          Buy Now
        </a>
        <a href={TRIAL_LINK} className="grad-btn block w-full rounded-2xl px-4 py-3 text-center text-sm font-extrabold tracking-wide">
          Start Free Trial
        </a>
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">
        Try free for 24 hours first — no card needed — or buy now. Both are one click.
      </p>
    </article>
  );
}

export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // prices; the inactive tier is CSS-hidden + aria-hidden (same fix as 4kmediatv.com).
  const tierGrid = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    // Bento pricing: featured trio (1 / 6 / 12 months) in a 3-column grid with
    // the 12-month card elevated in the middle, then the remaining plans below.
    const featured = [plans[0], plans[2], plans[3]];
    const rest = [plans[1], plans[4], plans[5], plans[6]];
    return (
      <>
        <div className="grid gap-5 md:grid-cols-3">
          {featured.map((p, i) => (
            <PlanCard key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} elevated={i === 2} />
          ))}
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((p) => (
            <PlanCard key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} />
          ))}
        </div>
      </>
    );
  };
  return (
    <section aria-label="Pricing plans">
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-full border-2 border-[#0b2a4a]/15 bg-[#e8eef4] p-1">
          <button onClick={() => setPremium(false)} className={`rounded-full px-5 py-2 text-sm font-bold ${!premium ? 'bg-[#0b2a4a] text-white' : 'text-slate-600'}`} aria-pressed={!premium}>BASIC</button>
          <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold ${premium ? 'grad-btn' : 'text-slate-600'}`} aria-pressed={premium}><Crown />PREMIUM</button>
        </div>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {tierGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {tierGrid(false)}
      </div>
    </section>
  );
}
