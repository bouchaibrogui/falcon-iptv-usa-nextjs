'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';
import CtaPair from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'HOME' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/blog', label: 'BLOG' },
  { href: '/about', label: 'ABOUT' },
  { href: '/installation-help', label: 'SETUP HELP' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 shadow-md shadow-slate-900/5">
      <div className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#ffc93c] via-[#ffa51f] to-[#e07b00] px-4 py-2 text-center text-xs font-bold tracking-wide text-black sm:text-sm">
        <a href={TRIAL_LINK}>
          TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
        </a>
        <span aria-hidden="true">·</span>
        <a href={BUY_LINK} className="underline">Buy now</a>
      </div>
      <div className="usa-stripe h-1" aria-hidden="true" />
      {/* Row 1: logo + stacked Buy / Trial */}
      <div className="bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Falcon IPTV USA home">
            <Image src="/logo-falconusa.svg" alt="Falcon IPTV USA logo" width={190} height={43} className="h-10 w-auto" priority />
          </Link>
          <div className="hidden w-60 sm:block">
            <CtaPair buyLabel="BUY NOW" trialLabel="FREE 24-HOUR TRIAL" note={false} className="gap-1.5" />
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-xl border-2 border-[#0b2a4a] px-3 py-2 font-bold text-[#0b2a4a] lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
      </div>
      {/* Row 2: steel-blue nav bar */}
      <nav className="hidden bg-[#0b2a4a] lg:block" aria-label="Main navigation">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-1 px-4">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-lg px-4 py-2.5 text-sm font-bold tracking-wide transition ${pathname === n.href ? 'bg-white/15 text-[#ffc93c]' : 'text-white/90 hover:bg-white/10 hover:text-white'}`}
            >
              {n.label}
            </Link>
          ))}
        </div>
      </nav>
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="grid grid-cols-2 gap-1" aria-label="Mobile navigation">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 font-bold text-slate-800 hover:bg-slate-100">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4">
            <CtaPair buyLabel="BUY NOW" trialLabel="FREE 24-HOUR TRIAL" note={false} />
          </div>
        </div>
      )}
    </header>
  );
}
