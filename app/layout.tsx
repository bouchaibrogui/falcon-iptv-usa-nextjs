import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://falcon-iptv-usa.com'),
  title: {
    default: 'Falcon IPTV USA | 57,000+ Channels in 4K',
    template: '%s | Falcon IPTV USA',
  },
  description:
    'Premium IPTV in the USA: 57,000+ live channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO, Showtime, Starz. Free 24-hour trial.',
  keywords: ['falconusa tv iptv', 'falconusa tv', 'falconusa tv review', 'iptv usa', 'iptv 4k 8k usa', 'iptv free trial', 'falconusa tv price'],
  alternates: {
    canonical: 'https://falcon-iptv-usa.com/',
    languages: { en: 'https://falcon-iptv-usa.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://falcon-iptv-usa.com/',
    siteName: 'Falcon IPTV USA',
    title: 'Falcon IPTV USA | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League. Free 24-hour trial.',
    images: [{ url: '/hero-falconusa.jpg', width: 1600, height: 900, alt: 'Watch premium IPTV in 4K at home in the USA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Falcon IPTV USA | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. Free 24-hour trial.',
    images: ['/hero-falconusa.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-falconusa.svg', type: 'image/svg+xml' }], apple: '/logo-falconusa.svg' },
  verification: {
    other: { 'msvalidate.01': 'E37583D7AAC066138F23618DBD2D9E87' },
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
