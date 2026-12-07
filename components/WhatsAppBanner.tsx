import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '@/lib/myc-data';

interface WhatsAppBannerProps {
  variant?: 'indigo' | 'ocre';
  title: string;
  subtitle: string;
  whatsappLabel: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function WhatsAppBanner({
  variant = 'indigo',
  title,
  subtitle,
  whatsappLabel,
  secondaryCtaLabel,
  secondaryCtaHref,
}: WhatsAppBannerProps) {
  const isOcre = variant === 'ocre';

  return (
    <section
      className={
        isOcre
          ? 'bg-ocre-deep text-light-on-secondary py-10 md:py-14'
          : 'bg-indigo-profond text-light-on-primary py-10 md:py-14'
      }
    >
      <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
            {title}
          </h2>
          <p
            className={`font-body text-body-md ${
              isOcre ? 'text-ocre-tint' : 'text-blanc-casse'
            }`}
          >
            {subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-whatsapp-green text-light-on-primary hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-label text-label-lg">{whatsappLabel}</span>
          </a>
          {secondaryCtaLabel && secondaryCtaHref && (
            <Link
              href={secondaryCtaHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-secondary text-light-on-secondary hover:bg-ocre-deep transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">
                {secondaryCtaLabel}
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
