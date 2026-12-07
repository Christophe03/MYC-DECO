import type { Metadata } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { PageTransition } from '@/components/PageTransition';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MYC DECO — Décoration artisanale & Peinture professionnelle à Bamako',
  description:
    "Décoration artisanale d'objets traditionnels maliens et peinture professionnelle du bâtiment à Bamako.",
  openGraph: {
    title: 'MYC DECO — Décoration artisanale & Peinture professionnelle à Bamako',
    description:
      "Décoration artisanale d'objets traditionnels maliens et peinture professionnelle du bâtiment à Bamako.",
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MYC DECO — Décoration artisanale & Peinture professionnelle à Bamako',
    description:
      "Décoration artisanale d'objets traditionnels maliens et peinture professionnelle du bâtiment à Bamako.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${playfairDisplay.variable} ${dmSans.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-light-surface text-light-on-surface font-body antialiased"
      >
        <div className="min-h-screen flex flex-col">
          <SiteHeader />
          <main className="flex-1 flex flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
