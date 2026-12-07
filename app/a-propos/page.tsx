import type { Metadata } from 'next';
import { Handshake, Compass, Award } from 'lucide-react';
import { IMAGES } from '@/lib/myc-data';
import { SafeImage } from '@/components/SafeImage';

export const metadata: Metadata = {
  title: 'MYC DECO — À propos | Histoire, Atelier & Engagements à Bamako',
  description:
    "Fondée par Moussa Y. Coulibaly à Bamako, MYC DECO allie la rigueur de la peinture du bâtiment et l'âme de l'artisanat malien.",
};

const VALUES = [
  {
    icon: Handshake,
    iconColorClass: 'text-light-secondary',
    title: 'Transmission locale',
    description:
      'Collaboration directe avec les sculpteurs et artisans maliens pour préserver les motifs bogolan et le travail du bois.',
  },
  {
    icon: Compass,
    iconColorClass: 'text-light-primary',
    title: "Précision d'exécution",
    description:
      'Chaque chantier suit un protocole strict : préparation des murs, protection complète et finitions contrôlées.',
  },
  {
    icon: Award,
    iconColorClass: 'text-light-tertiary',
    title: 'Matériaux durables',
    description:
      'Bois séchés avec soin, pigments résistants et peintures professionnelles adaptées au climat sahélien.',
  },
];

export default function AProposPage() {
  return (
    <>
      {/* Story & Atelier Hero */}
      <section className="py-section-sm md:py-section-lg max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-6 flex flex-col gap-4 md:gap-5">
            <span className="font-label text-label-md text-light-tertiary uppercase tracking-widest">
              Notre histoire · Bamako
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Allier la rigueur du bâtiment à l&apos;âme de l&apos;artisanat
              malien
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              Fondée par Moussa Y. Coulibaly à Bamako, MYC DECO est née
              d&apos;une conviction simple : nos espaces de vie méritent à la
              fois la précision technique des peintures modernes et la chaleur
              authentique des objets façonnés au Mali.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Aujourd&apos;hui, notre atelier d&apos;Hamdallaye ACI 2000
              rassemble des peintres compagnons et des décorateurs sur bois qui
              collaborent au quotidien tout en gardant chaque métier fidèle à ses
              exigences.
            </p>
          </div>
          <div className="md:col-span-6">
            <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <SafeImage
                src={IMAGES.aboutAtelier}
                alt="Atelier MYC DECO à Bamako"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs & Engagement Qualité */}
      <section className="py-section-sm md:py-section-lg bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              Nos valeurs
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Un engagement qualité sans compromis
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-light-surface-container border border-light-outline-variant rounded-lg p-5 md:p-6 flex flex-col gap-3"
                >
                  <Icon
                    className={`w-6 h-6 ${val.iconColorClass}`}
                    aria-hidden="true"
                  />
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {val.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
