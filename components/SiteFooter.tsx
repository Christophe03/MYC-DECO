import Link from 'next/link';
import {
  ADDRESS_SHORT,
  HOURS_TEXT,
  IMAGES,
  PHONE_DISPLAY,
} from '@/lib/myc-data';
import { SafeImage } from '@/components/SafeImage';

export function SiteFooter() {
  return (
    <footer className="bg-noir-charbon text-blanc-casse py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
        <div className="md:col-span-4 flex flex-col gap-3">
          <Link
            href="/"
            className="inline-flex items-center bg-blanc-casse px-3 py-1.5 rounded-md w-fit"
          >
            <SafeImage
              src={IMAGES.logo}
              alt="MYC DECO — Décoration & Peinture"
              width={132}
              height={46}
              className="h-10 w-auto object-contain mix-blend-multiply"
            />
          </Link>
          <p className="font-body text-body-sm text-light-outline-variant text-pretty">
            Décoration artisanale d&apos;objets traditionnels maliens et peinture
            professionnelle du bâtiment à Bamako.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-label text-label-lg text-or-discret">
            Navigation
          </h3>
          <Link
            href="/"
            className="font-body text-body-sm text-blanc-casse hover:underline w-fit"
          >
            Accueil
          </Link>
          <Link
            href="/decoration-artisanale"
            className="font-body text-body-sm text-blanc-casse hover:underline w-fit"
          >
            Décoration artisanale
          </Link>
          <Link
            href="/peinture-professionnelle"
            className="font-body text-body-sm text-blanc-casse hover:underline w-fit"
          >
            Peinture professionnelle
          </Link>
          <Link
            href="/realisations"
            className="font-body text-body-sm text-blanc-casse hover:underline w-fit"
          >
            Réalisations
          </Link>
        </div>

        <div className="md:col-span-2 flex flex-col gap-2.5">
          <h3 className="font-label text-label-lg text-or-discret">Maison</h3>
          <Link
            href="/a-propos"
            className="font-body text-body-sm text-blanc-casse hover:underline w-fit"
          >
            À propos
          </Link>
          <Link
            href="/contact"
            className="font-body text-body-sm text-blanc-casse hover:underline w-fit"
          >
            Contact
          </Link>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-label text-label-lg text-or-discret">
            Atelier Bamako
          </h3>
          <p className="font-body text-body-sm text-light-outline-variant text-balance">
            {ADDRESS_SHORT}
          </p>
          <p className="font-body text-body-sm text-blanc-casse tabular-nums">
            {PHONE_DISPLAY}
          </p>
          <p className="font-body text-body-sm text-light-outline-variant">
            {HOURS_TEXT}
          </p>
        </div>
      </div>
    </footer>
  );
}
