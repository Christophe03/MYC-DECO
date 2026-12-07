import type { Metadata } from 'next';
import { IMAGES } from '@/lib/myc-data';
import { SafeImage } from '@/components/SafeImage';
import { RealisationsGalleryClient } from '@/components/RealisationsGalleryClient';

export const metadata: Metadata = {
  title: 'MYC DECO — Réalisations | Portfolio Artisanat & Peinture',
  description:
    'Portfolio MYC DECO à Bamako : pièces artisanales sur mesure, chantiers de peinture intérieure et extérieure, et rénovations Avant / Après.',
};

export default function RealisationsPage() {
  return (
    <>
      <RealisationsGalleryClient />

      {/* Vue détail Avant / Après pour la peinture */}
      <section
        id="avant-apres"
        className="py-section-sm md:py-section-lg bg-light-surface-container-low border-t border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              Étude de cas · Peinture &amp; Rénovation
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Avant / Après : Rénovation complète à Hamdallaye
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Reprise complète des fissures, traitement anti-humidité, double
              couche d&apos;enduit lissé et mise en peinture blanc cassé avec mur
              d&apos;accent indigo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="px-4 md:px-5 py-3 border-b border-light-outline-variant flex items-center justify-between gap-2">
                <span className="font-label text-label-md md:text-label-lg text-light-on-surface-variant">
                  Avant travaux
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Murs fissurés &amp; écaillés
                </span>
              </div>
              <div className="relative aspect-[4/3] bg-light-surface-container-low overflow-hidden">
                <SafeImage
                  src={IMAGES.beforeRoom}
                  alt="Pièce avant travaux de peinture"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover grayscale-[78%] sepia-[22%] contrast-[0.9] brightness-[0.92]"
                />
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
                  viewBox="0 0 400 300"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M72 28 L86 64 L78 96 L92 128 M290 42 L278 88 L286 118 L272 154 M160 18 L152 54 L164 76"
                    stroke="#484743"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <ellipse cx="320" cy="110" rx="44" ry="26" fill="#9E9589" fillOpacity="0.28" />
                  <ellipse cx="95" cy="95" rx="34" ry="22" fill="#8C8378" fillOpacity="0.24" />
                </svg>
              </div>
            </div>

            <div className="bg-light-surface-container border border-light-primary rounded-lg overflow-hidden">
              <div className="px-4 md:px-5 py-3 border-b border-light-outline-variant bg-indigo-tint flex items-center justify-between gap-2">
                <span className="font-label text-label-md md:text-label-lg text-light-primary">
                  Après intervention MYC DECO
                </span>
                <span className="font-body text-body-sm text-light-primary">
                  Finition mate &amp; Indigo profond
                </span>
              </div>
              <div className="relative aspect-[4/3] bg-indigo-tint">
                <SafeImage
                  src={IMAGES.afterRoom}
                  alt="Pièce rénovée après peinture MYC DECO"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  fallbackBgClassName="bg-indigo-tint text-indigo-profond"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
