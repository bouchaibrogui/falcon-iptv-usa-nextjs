import Link from 'next/link';
import CtaPair from '@/components/CtaPair';

export default function TrialBanner({
  title = 'Try before you pay',
  text = 'Get 24 hours free — every channel, every movie, every game. No card details needed. Subscribe only when you are 100% convinced.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Free trial">
      <div className="rounded-3xl border-2 border-brand/40 bg-gradient-to-br from-[#fff7ed] via-white to-[#e8eef4] p-8 text-center shadow-lg shadow-slate-900/5">
        <p className="text-sm font-extrabold tracking-[0.25em] text-[#0b2a4a]">TRY BEFORE YOU PAY</p>
        <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-wide text-slate-900">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-600">{text}</p>
        <div className="mx-auto mt-6 max-w-sm">
          <CtaPair buyLabel="BUY NOW" trialLabel="START MY FREE 24-HOUR TRIAL" />
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Ready to buy now? <Link href="/plans" className="font-bold text-brand-dark">See all plans &amp; prices</Link> — every card has Buy on top and a free trial underneath.
        </p>
      </div>
    </section>
  );
}
