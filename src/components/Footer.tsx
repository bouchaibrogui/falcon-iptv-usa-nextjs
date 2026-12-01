import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, WHATSAPP_DISPLAY } from '@/lib/site';
import CtaPair from '@/components/CtaPair';

export default function Footer() {
  return (
    <footer className="bg-[#0b2a4a] text-white">
      <div className="usa-stripe h-1.5" aria-hidden="true" />
      {/* CTA band */}
      <div className="mx-auto max-w-7xl px-4 pt-12 text-center">
        <h2 className="font-display text-4xl font-bold uppercase tracking-wide">Try it free. Pay only when you are 100% convinced.</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/70">24 hours of full access — every channel, every sport, every movie. No card details needed, no pressure, cancel anytime.</p>
        <div className="mx-auto mt-6 max-w-sm">
          <CtaPair buyLabel="BUY NOW" trialLabel="START MY FREE 24-HOUR TRIAL" note={false} tone="dark" />
        </div>
        <p className="mt-4 text-xs text-white/60">Try free for 24 hours first — no card needed — or buy now. Both are one click.</p>
      </div>
      {/* Link columns */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/logo-falconusa.svg" alt="Falcon IPTV USA logo" width={190} height={43} className="h-10 w-auto rounded-lg bg-white px-2 py-1" loading="lazy" />
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Falcon IPTV USA review and setup guide — a premium IPTV subscription with 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — NFL, NBA, UFC PPV and Champions League included.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-[#ffc93c]">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            <li><Link href="/about" className="hover:text-white">About Falcon IPTV USA</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-[#ffc93c]">Support</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/install" className="hover:text-white">Installation guide</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K Media TV</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-[#ffc93c]">Contact us</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            <li>{WHATSAPP_DISPLAY} — WhatsApp</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
            <li>Free 24-hour trial, no card needed</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-5 text-center text-xs text-white/60">
        © 2026 Falcon IPTV USA. All rights reserved. Not affiliated with Falcon TV IPTV — an independent review and setup guide. <Link href="/disclaimer" className="font-bold text-white/80 underline">Disclaimer</Link>
      </div>
    </footer>
  );
}
