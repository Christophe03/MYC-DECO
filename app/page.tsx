import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import {
  CRAFT_ITEMS,
  IMAGES,
  PAINTING_SERVICES,
  TESTIMONIALS,
} from '@/lib/myc-data';
import { SafeImage } from '@/components/SafeImage';
import { BogolanDivider } from '@/components/BogolanDivider';
import { WhatsAppBanner } from '@/components/WhatsAppBanner';
import { SculptedPestlesVisual } from '@/components/SculptedPestlesVisual';

export default function HomePage() {
  const homePaintingCards = PAINTING_SERVICES.slice(0, 3);

  return (
    <>
      {/* Split Hero */}
      <section className="grid grid-cols-1 md:grid-cols-2 md:min-h-[580px] border-b border-light-outline-variant">
        {/* Left: Décoration artisanale */}
        <div className="relative overflow-hidden flex items-end min-h-[340px] md:min-h-[580px] p-6 md:p-12 bg-ocre-deep">
          <SafeImage
            src={IMAGES.heroCraft}
            alt="Objets traditionnels maliens sculptés et décorés à la main"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            fallbackBgClassName="bg-ocre-deep text-ocre-tint"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir-charbon/95 via-noir-charbon/75 to-noir-charbon/25" />
          <div className="relative z-10 max-w-lg flex flex-col items-start gap-3 md:gap-4">
            <span className="font-label text-label-md text-or-tint uppercase tracking-widest">
              Savoir-faire malien
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Décoration artisanale
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-blanc-casse text-pretty">
              Mortiers, calebasses, pilons et tabourets kourou sublimés par des
              motifs bogolan peints à la main.
            </p>
            <Link
              href="/decoration-artisanale"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 md:px-6 md:py-3 rounded-md bg-light-secondary text-light-on-secondary hover:bg-ocre-deep transition-colors duration-150 mt-1 md:mt-2 whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">
                Explorer l&apos;artisanat
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: Peinture professionnelle */}
        <div className="relative overflow-hidden flex items-end min-h-[340px] md:min-h-[580px] p-6 md:p-12 bg-indigo-profond border-t md:border-t-0 md:border-l border-light-outline-variant">
          <SafeImage
            src={IMAGES.heroPainting}
            alt="Peintre professionnel appliquant une finition indigo"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            fallbackBgClassName="bg-indigo-profond text-indigo-tint"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-profond/95 via-indigo-profond/80 to-indigo-profond/30" />
          <div className="relative z-10 max-w-lg flex flex-col items-start gap-3 md:gap-4">
            <span className="font-label text-label-md text-or-discret uppercase tracking-widest">
              Bâtiment &amp; Architecture
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Peinture professionnelle
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-blanc-casse text-pretty">
              Intérieur, extérieur et finitions décoratives durables pour
              villas, bureaux et commerces à Bamako.
            </p>
            <Link
              href="/peinture-professionnelle"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 md:px-6 md:py-3 rounded-md bg-light-primary text-light-on-primary border border-blanc-casse/30 hover:bg-indigo-profond/90 transition-colors duration-150 mt-1 md:mt-2 whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">
                Découvrir la peinture
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Subtle Bogolan Divider */}
      <BogolanDivider />

      {/* Présentation de l'entreprise */}
      <section className="py-section-sm md:py-section-lg max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-6 flex flex-col gap-4 md:gap-5">
            <span className="font-label text-label-md text-light-tertiary uppercase tracking-widest">
              Maison MYC DECO · Bamako
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Deux métiers exigeants, une même passion du détail.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              Fondée à Bamako, MYC DECO réunit d&apos;un côté un atelier dédié à
              la valorisation des objets du patrimoine malien, et de l&apos;autre
              une équipe de peintres en bâtiment reconnue pour la propreté de ses
              chantiers et la précision de ses finitions.
            </p>
            <div className="flex items-center gap-4 pt-1">
              <Link
                href="/a-propos"
                className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline"
              >
                <span>Lire notre histoire</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="md:col-span-6 grid grid-cols-3 gap-3 sm:gap-6">
            <div className="bg-light-surface-container border border-light-outline-variant rounded-lg p-3.5 sm:p-6 flex flex-col gap-1 sm:gap-2">
              <span className="font-display text-headline-lg-mobile sm:text-display-lg text-light-secondary tabular-nums">
                12+
              </span>
              <span className="font-label text-label-md sm:text-label-lg text-light-on-surface">
                Expérience
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Savoir-faire transmis à Bamako
              </span>
            </div>
            <div className="bg-light-surface-container border border-light-outline-variant rounded-lg p-3.5 sm:p-6 flex flex-col gap-1 sm:gap-2">
              <span className="font-display text-headline-lg-mobile sm:text-display-lg text-light-primary tabular-nums">
                340
              </span>
              <span className="font-label text-label-md sm:text-label-lg text-light-on-surface">
                Projets
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Villas, bureaux et pièces sur mesure
              </span>
            </div>
            <div className="bg-light-surface-container border border-light-outline-variant rounded-lg p-3.5 sm:p-6 flex flex-col gap-1 sm:gap-2">
              <span className="font-display text-headline-lg-mobile sm:text-display-lg text-light-tertiary tabular-nums">
                98%
              </span>
              <span className="font-label text-label-md sm:text-label-lg text-light-on-surface">
                Satisfaction
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Délais respectés et finitions contrôlées
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Aperçu des réalisations : Décoration artisanale */}
      <section className="py-section-sm md:py-section-lg bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                Univers 01 · Artisanat
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Sélection d&apos;objets traditionnels décorés
              </h2>
            </div>
            <Link
              href="/decoration-artisanale"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-light-secondary text-light-secondary bg-light-surface-container hover:bg-ocre-tint transition-colors duration-150 shrink-0 self-start md:self-auto whitespace-nowrap"
            >
              <span className="font-label text-label-lg">
                Tout l&apos;artisanat
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 items-stretch">
            {CRAFT_ITEMS.map((item) => (
              <Link
                key={item.id}
                href="/decoration-artisanale"
                className="group bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full hover:border-light-secondary transition-colors duration-150"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ocre-tint">
                  {item.useCustomPilonVisual ? (
                    <div className="w-full h-full group-hover:scale-105 transition-transform duration-200">
                      <SculptedPestlesVisual />
                    </div>
                  ) : (
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-200"
                      fallbackBgClassName="bg-ocre-tint text-ocre-deep"
                    />
                  )}
                </div>
                <div className="p-5 flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-secondary">
                    {item.categoryLabel}
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {item.shortTitle}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {item.shortDesc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Aperçu des réalisations : Peinture professionnelle */}
      <section className="py-section-sm md:py-section-lg max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-label-md text-light-primary uppercase tracking-widest">
              Univers 02 · Peinture
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Chantiers de peinture et finitions
            </h2>
          </div>
          <Link
            href="/peinture-professionnelle"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-light-primary text-light-primary bg-light-surface-container hover:bg-indigo-tint transition-colors duration-150 shrink-0 self-start md:self-auto whitespace-nowrap"
          >
            <span className="font-label text-label-lg">Services peinture</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
          {homePaintingCards.map((service) => (
            <Link
              key={service.id}
              href="/peinture-professionnelle"
              className="group bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full hover:border-light-primary transition-colors duration-150"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-indigo-tint">
                <SafeImage
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-200"
                  fallbackBgClassName="bg-indigo-tint text-indigo-profond"
                />
              </div>
              <div className="p-5 md:p-6 flex flex-col gap-2">
                <span className="font-label text-label-md text-light-primary">
                  {service.tag}
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {service.homeTitle}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {service.homeDesc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-section-sm md:py-section-lg bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-label-md text-light-tertiary uppercase tracking-widest">
              Témoignages
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              La confiance de nos clients à Bamako
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.author}
                className="bg-light-surface-container border border-light-outline-variant rounded-lg p-5 md:p-6 flex flex-col justify-between gap-4 h-full"
              >
                <div className="flex flex-col gap-3">
                  <div
                    className="flex items-center gap-1 text-light-tertiary"
                    aria-label="5 étoiles sur 5"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    {item.quote}
                  </p>
                </div>
                <header className="pt-3 border-t border-light-outline-variant">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {item.author}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {item.role}
                  </p>
                </header>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bandeau CTA WhatsApp */}
      <WhatsAppBanner
        variant="indigo"
        title="Un projet de peinture ou une pièce artisanale sur mesure ?"
        subtitle="Discutez directement avec notre atelier à Bamako pour obtenir un devis sous 24 heures."
        whatsappLabel="Écrire sur WhatsApp"
        secondaryCtaLabel="Demander un devis"
        secondaryCtaHref="/contact"
      />
    </>
  );
}
