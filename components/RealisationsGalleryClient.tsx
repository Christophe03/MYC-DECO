'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { PORTFOLIO_PROJECTS } from '@/lib/myc-data';
import { SafeImage } from '@/components/SafeImage';

type FilterCategory = 'all' | 'craft' | 'paint';

export function RealisationsGalleryClient() {
  const [filter, setFilter] = useState<FilterCategory>('all');

  const filteredProjects =
    filter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <section className="py-10 md:py-14 max-w-7xl mx-auto px-page-margin-mobile md:px-page-margin-desktop flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-label-md text-light-tertiary uppercase tracking-widest">
            Portfolio MYC DECO
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Nos réalisations à Bamako
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            Découvrez nos pièces artisanales sur mesure et nos chantiers de
            peinture intérieure et extérieure.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 md:gap-3"
          role="group"
          aria-label="Filtrer les réalisations"
        >
          <button
            type="button"
            aria-pressed={filter === 'all'}
            onClick={() => setFilter('all')}
            className={`inline-flex items-center px-4 md:px-5 py-2 md:py-2.5 rounded-lg font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150 ${
              filter === 'all'
                ? 'bg-light-primary text-light-on-primary'
                : 'border border-light-outline-variant bg-light-surface-container text-light-on-surface hover:border-light-primary'
            }`}
          >
            Tout
          </button>
          <button
            type="button"
            aria-pressed={filter === 'craft'}
            onClick={() => setFilter('craft')}
            className={`inline-flex items-center px-4 md:px-5 py-2 md:py-2.5 rounded-lg font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150 ${
              filter === 'craft'
                ? 'bg-light-secondary text-light-on-secondary'
                : 'border border-light-outline-variant bg-light-surface-container text-light-on-surface hover:border-light-secondary'
            }`}
          >
            Décoration artisanale
          </button>
          <button
            type="button"
            aria-pressed={filter === 'paint'}
            onClick={() => setFilter('paint')}
            className={`inline-flex items-center px-4 md:px-5 py-2 md:py-2.5 rounded-lg font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150 ${
              filter === 'paint'
                ? 'bg-light-primary text-light-on-primary'
                : 'border border-light-outline-variant bg-light-surface-container text-light-on-surface hover:border-light-primary'
            }`}
          >
            Peinture
          </button>
        </div>
      </div>

      {/* Galerie de cartes avec survol */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {filteredProjects.map((project) => {
          const isCraft = project.category === 'craft';
          return (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <Link
                href={project.href}
                className={`group bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden flex flex-col transition-colors duration-200 h-full ${
                  isCraft
                    ? 'hover:border-light-secondary'
                    : 'hover:border-light-primary'
                }`}
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden ${
                    isCraft ? 'bg-ocre-tint' : 'bg-indigo-tint'
                  }`}
                >
                  <SafeImage
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-200"
                    fallbackBgClassName={
                      isCraft
                        ? 'bg-ocre-tint text-ocre-deep'
                        : 'bg-indigo-tint text-indigo-profond'
                    }
                  />
                </div>
                <div className="p-5 md:p-6 flex flex-col gap-1.5">
                  <span
                    className={`font-label text-label-md uppercase tracking-wider ${
                      isCraft ? 'text-light-secondary' : 'text-light-primary'
                    }`}
                  >
                    {project.categoryTag}
                  </span>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    {project.title}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {project.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
