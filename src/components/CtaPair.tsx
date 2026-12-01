import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

/**
 * Stacked CTA pair — the only CTA button pattern on this site.
 * BUY always on top, FREE TRIAL directly underneath, same width.
 */
export default function CtaPair({
  buyLabel = 'BUY NOW',
  trialLabel = 'START FREE 24-HOUR TRIAL',
  className = '',
  note = true,
  tone = 'light',
}: {
  buyLabel?: string;
  trialLabel?: string;
  className?: string;
  note?: boolean;
  /** light: steel Buy + orange Trial. dark: orange Buy + white Trial (for dark backgrounds). */
  tone?: 'light' | 'dark';
}) {
  const buyCls =
    tone === 'dark'
      ? 'grad-btn'
      : 'bg-[#0b2a4a] text-white shadow-lg shadow-[#0b2a4a]/25 hover:bg-[#1f4e79]';
  const trialCls =
    tone === 'dark'
      ? 'bg-white text-[#0b2a4a] shadow-lg shadow-black/20 hover:bg-slate-100'
      : 'grad-btn pulse-glow';
  return (
    <div className={`flex w-full flex-col gap-2.5 ${className}`}>
      <a
        href={BUY_LINK}
        className={`block w-full rounded-2xl px-6 py-3.5 text-center text-sm font-extrabold tracking-wide transition ${buyCls}`}
      >
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`block w-full rounded-2xl px-6 py-3.5 text-center text-sm font-extrabold tracking-wide transition ${trialCls}`}
      >
        {trialLabel}
      </a>
      {note && (
        <p className="text-center text-xs leading-relaxed text-slate-500">
          Try free for 24 hours first — no card needed — or buy now. Both are one click.
        </p>
      )}
    </div>
  );
}
