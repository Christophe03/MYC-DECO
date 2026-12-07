import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Home,
  FileText,
  PaintRoller,
  CheckCircle2,
  Shield,
  Clock,
  Sparkles,
} from 'lucide-react';
import { IMAGES, PAINTING_SERVICES } from '@/lib/myc-data';
import { SafeImage } from '@/components/SafeImage';

export const metadata: Metadata = {
  title:
    'MYC DECO — Peinture professionnelle | Intérieur, Extérieur & Finitions à Bamako',
  description:
    'Peinture professionnelle du bâtiment à Bamako : intérieur, façade extérieure, finitions décoratives et rénovation complète.',
};

const METHOD_STEPS = [
  {
    icon: Home,
    title: '1. Visite technique',
    description:
      'Relevé des surfaces, diagnostic des murs et conseil sur les teintes et finitions.',
  },
  {
    icon: FileText,
    title: '2. Devis clair',
    description:
      'Chiffrage détaillé sous 24 heures incluant matériaux, préparation et calendrier précis.',
  },
  {
    icon: PaintRoller,
    title: '3. Exécution soignée',
    description:
      'Protection intégrale des sols et mobiliers, ponçage, sous-couche et deux couches de finition.',
  },
  {
    icon: CheckCircle2,
    title: '4. Livraison contrôlée',
    description:
      'Nettoyage complet du chantier et inspection finale pièce par pièce avec le client.',
  },
];

const GUARANTEES = [
  {
    icon: Shield,
    title: 'Peintures certifiées',
    description:
      'Sélection de marques professionnelles durables et sans odeur persistante.',
  },
  {
    icon: Clock,
    title: 'Respect des délais',
    description:
      'Planning engagé dès la signature du devis avec suivi quotidien.',
  },
  {
    icon: Sparkles,
    title: 'Chantier impeccable',
    description:
      'Bâchage complet et restitution des espaces propres prêts à vivre.',
  },
];

export default function PeintureProfessionnellePage() {
  return (
    <>
      {/* Page Hero (Indigo Technical Universe) */}
      <section className="bg-indigo-profond text-light-on-primary py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-md text-or-discret uppercase tracking-widest">
              Peinture bâtiment · Bamako
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Peinture professionnelle et finitions architecturales
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-blanc-casse text-pretty max-w-prose">
              Des murs impeccables pour vos villas, bureaux et commerces.
              Préparation soignée des supports, peintures haute tenue adaptées
              au climat malien et chantiers propres.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-secondary text-light-on-secondary hover:bg-ocre-deep transition-colors duration-150 whitespace-nowrap"
              >
                <span className="font-label text-label-lg">
                  Planifier une visite technique
                </span>
              </Link>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-blanc-casse/20 bg-indigo-profond">
              <SafeImage
                src={IMAGES.heroPainting}
                alt="Peintre professionnel MYC DECO en action"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
                fallbackBgClassName="bg-indigo-profond text-indigo-tint"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Services */}
      <section className="py-section-sm md:py-section-lg max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col gap-2 max-w-xl">
          <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
            Nos prestations
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Des solutions adaptées à chaque surface
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {PAINTING_SERVICES.map((service) => (
            <article
              key={service.id}
              className="bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-indigo-tint">
                <SafeImage
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  fallbackBgClassName="bg-indigo-tint text-indigo-profond"
                />
              </div>
              <div className="p-5 md:p-6 flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface">
                  {service.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {service.fullDesc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Méthode en 4 étapes */}
      <section className="py-section-sm md:py-section-lg bg-indigo-tint border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              Méthode de travail
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Un chantier maîtrisé en 4 étapes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 items-stretch">
            {METHOD_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="bg-light-surface-container border border-light-outline-variant rounded-lg p-5 md:p-6 flex flex-col gap-3"
                >
                  <Icon
                    className="w-6 h-6 text-light-primary"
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

      {/* Garanties */}
      <section className="py-12 md:py-16 max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop">
        <div className="bg-light-surface-container border border-light-outline-variant rounded-lg p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {GUARANTEES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-4">
                <Icon
                  className="w-6 h-6 text-light-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
