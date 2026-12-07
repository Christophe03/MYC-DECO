import type { Metadata } from 'next';
import { MapPin, Clock, Phone } from 'lucide-react';
import { ADDRESS_FULL, PHONE_DISPLAY } from '@/lib/myc-data';
import { ContactFormClient } from '@/components/ContactFormClient';

export const metadata: Metadata = {
  title: 'MYC DECO — Contact | Demander un devis à Bamako',
  description:
    'Contactez MYC DECO à Bamako pour vos projets de peinture professionnelle ou de décoration artisanale sur mesure. Réponse sous 24 heures.',
};

export default function ContactPage() {
  return (
    <div className="py-section-sm md:py-section-lg max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop w-full">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {/* Formulaire */}
        <div className="md:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              Contact &amp; Devis
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
              Parlons de votre projet
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
              Décrivez votre besoin en peinture ou en décoration artisanale,
              nous vous répondons sous 24 heures.
            </p>
          </div>

          <ContactFormClient />
        </div>

        {/* Coordonnées, Carte & Horaires */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <div className="bg-light-surface-container border border-light-outline-variant rounded-lg p-6 flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Atelier &amp; Show-room Bamako
            </h2>
            <div className="flex items-start gap-3">
              <MapPin
                className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="font-body text-body-md text-light-on-surface-variant">
                {ADDRESS_FULL}
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Clock
                className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="font-body text-body-md text-light-on-surface-variant">
                Lundi au Samedi · 08h00 – 18h30
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Phone
                className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <a
                href="tel:+22376421890"
                className="font-body text-body-md text-light-on-surface tabular-nums hover:underline"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          {/* Carte stylisée */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-light-on-surface">
                Localisation ACI 2000
              </span>
              <span className="font-label text-label-md text-light-primary">
                Bamako
              </span>
            </div>
            <div className="h-48 rounded-md bg-light-surface border border-light-outline-variant relative overflow-hidden flex items-center justify-center">
              <svg
                className="w-full h-full"
                viewBox="0 0 400 200"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0 60H400M0 130H400M90 0V200M220 0V200M330 0V200"
                  stroke="#E6E2DC"
                  strokeWidth="6"
                />
                <path
                  d="M40 170L360 40"
                  stroke="#C9C6C0"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                />
                <circle cx="220" cy="100" r="14" fill="#1F2A5A" />
                <circle cx="220" cy="100" r="5" fill="#C9A24B" />
              </svg>
              <span className="absolute bottom-3 left-3 bg-light-surface-container px-3 py-1 rounded-md border border-light-outline-variant font-label text-label-md text-light-on-surface">
                MYC DECO · Rue 312
              </span>
            </div>
          </div>

          {/* Réseaux sociaux */}
          <div className="bg-light-surface-container border border-light-outline-variant rounded-lg p-6 flex items-center justify-between gap-4">
            <span className="font-title text-title-md text-light-on-surface">
              Suivez nos chantiers
            </span>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-md border border-light-outline-variant font-label text-label-md text-light-on-surface hover:border-light-primary transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-md border border-light-outline-variant font-label text-label-md text-light-on-surface hover:border-light-primary transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
