import type { Metadata } from 'next';
import { Hammer, Paintbrush, BadgeCheck } from 'lucide-react';
import { IMAGES } from '@/lib/myc-data';
import { SafeImage } from '@/components/SafeImage';
import { CraftShowcaseClient } from '@/components/CraftShowcaseClient';
import { WhatsAppBanner } from '@/components/WhatsAppBanner';

export const metadata: Metadata = {
  title:
    'MYC DECO — Décoration artisanale | Mortiers, Calebasses, Pilons & Kourou',
  description:
    'Objets traditionnels maliens décorés à la main : mortiers, pilons, calebasses et tabourets kourou ornés de motifs bogolan authentiques.',
};

const CRAFT_STEPS = [
  {
    icon: Hammer,
    title: "1. Choix de l'objet",
    description:
      'Sélection rigoureuse des bois secs (karité, balazan) et calebasses auprès de nos artisans partenaires.',
  },
  {
    icon: Paintbrush,
    title: '2. Tracé des motifs',
    description:
      'Pyrogravure et peinture à main levée de motifs géométriques bogolan dans les tons ocre, charbon et or.',
  },
  {
    icon: BadgeCheck,
    title: '3. Finition & Protection',
    description:
      "Application de cire naturelle ou vernis satiné protecteur pour garantir l'éclat durable de chaque pièce.",
  },
];

export default function DecorationArtisanalePage() {
  return (
    <>
      {/* Page Hero (Warm Ochre Universe) */}
      <section className="bg-ocre-tint border-b border-light-outline-variant py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-md text-ocre-deep uppercase tracking-widest">
              Atelier d&apos;artisanat · Bamako
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Objets traditionnels maliens décorés à la main
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Chaque mortier, pilon, calebasse et tabouret kourou est sélectionné
              auprès de maîtres sculpteurs puis orné de motifs bogolan
              authentiques pour enrichir votre intérieur.
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-light-outline-variant bg-ocre-deep">
              <SafeImage
                src={IMAGES.heroCraft}
                alt="Atelier de décoration artisanale MYC DECO"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
                fallbackBgClassName="bg-ocre-deep text-ocre-tint"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Grille des produits */}
      <section className="py-section-sm md:py-section-lg max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col gap-2 max-w-xl">
          <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
            Collection permanente
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Nos pièces artisanales
          </h2>
        </div>

        <CraftShowcaseClient />
      </section>

      {/* Notre savoir-faire */}
      <section className="py-section-sm md:py-section-lg bg-ocre-tint border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-label-md text-ocre-deep uppercase tracking-widest">
              Processus de création
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Notre savoir-faire en 3 étapes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
            {CRAFT_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="bg-light-surface-container border border-light-outline-variant rounded-lg p-5 md:p-6 flex flex-col gap-3"
                >
                  <Icon
                    className="w-6 h-6 text-light-secondary"
                    aria-hidden="true"
                  />
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bandeau CTA WhatsApp */}
      <WhatsAppBanner
        variant="ocre"
        title="Vous souhaitez personnaliser une pièce ou commander un lot ?"
        subtitle="Contactez notre atelier à Bamako pour connaître les disponibilités et tarifs."
        whatsappLabel="Commander sur WhatsApp"
      />
    </>
  );
}
