'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { CRAFT_ITEMS, WHATSAPP_URL } from '@/lib/myc-data';
import { SafeImage } from '@/components/SafeImage';
import { SculptedPestlesVisual } from '@/components/SculptedPestlesVisual';

export function CraftShowcaseClient() {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
      }
    }
    if (selectedProduct) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [selectedProduct]);

  function openOrderModal(productName: string) {
    setSelectedProduct(productName);
    setErrorMessage(null);
    setSuccessRef(null);
  }

  function closeOrderModal() {
    setSelectedProduct(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedProduct) return;

    setSubmitting(true);
    setErrorMessage(null);
    setSuccessRef(null);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'craft-order',
          product: selectedProduct,
          phone,
          quantityNotes: notes,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error || 'Veuillez vérifier votre numéro.');
      } else {
        setSuccessRef(data.reference || 'OK');
        setPhone('');
        setNotes('');
      }
    } catch {
      setErrorMessage('Erreur réseau. Veuillez réessayer ou utiliser WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
        {CRAFT_ITEMS.map((item) => (
          <article
            key={item.id}
            className="bg-light-surface-container border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full"
          >
            <div>
              <div className="relative aspect-[4/3] overflow-hidden bg-ocre-tint">
                {item.useCustomPilonVisual ? (
                  <SculptedPestlesVisual />
                ) : (
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    fallbackBgClassName="bg-ocre-tint text-ocre-deep"
                  />
                )}
              </div>
              <div className="p-5 md:p-6 flex flex-col gap-2">
                <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
                  {item.materialTag}
                </span>
                <h3 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface">
                  {item.fullTitle}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.fullDesc}
                </p>
              </div>
            </div>
            <footer className="px-5 md:px-6 pb-5 md:pb-6 pt-2">
              <button
                type="button"
                onClick={() => openOrderModal(item.fullTitle)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-light-secondary text-light-on-secondary hover:bg-ocre-deep transition-colors duration-150 whitespace-nowrap"
              >
                <span className="font-label text-label-md">
                  Commander / Demander un prix
                </span>
              </button>
            </footer>
          </article>
        ))}
      </div>

      {/* Modal Demande de prix / Commande */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeOrderModal();
            }}
            className="fixed inset-0 z-50 bg-noir-charbon/60 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="bg-light-surface-container border border-light-outline-variant rounded-lg max-w-md w-full p-5 md:p-6 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
                    Commande artisanale
                  </span>
                  <h3
                    id="order-modal-title"
                    className="font-headline text-headline-sm text-light-on-surface"
                  >
                    Demander un prix
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeOrderModal}
                  aria-label="Fermer"
                  className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {successRef && (
                <div
                  role="status"
                  className="rounded-md bg-ocre-tint border border-light-secondary px-4 py-3 text-body-sm text-ocre-deep font-medium flex items-start gap-2.5"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Demande envoyée (réf. {successRef}) ! Notre atelier à Bamako
                    vous contactera rapidement avec le tarif.
                  </span>
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-md bg-red-50 border border-light-error px-4 py-3 text-body-sm text-light-error font-medium flex items-start gap-2.5"
                >
                  <AlertCircle
                    className="w-4 h-4 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    Pièce sélectionnée
                  </span>
                  <input
                    type="text"
                    readOnly
                    value={selectedProduct}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface font-medium"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    Votre téléphone / WhatsApp
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+223 70 00 00 00"
                    inputMode="tel"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    Quantité / Motifs souhaités
                  </span>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex. 2 pièces, motifs ocre et or"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-secondary focus:ring-1 focus:ring-light-secondary"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-light-secondary text-light-on-secondary hover:bg-ocre-deep disabled:opacity-60 transition-colors whitespace-nowrap"
                  >
                    <span className="font-label text-label-md">
                      {submitting ? 'Envoi en cours...' : 'Envoyer la demande'}
                    </span>
                  </button>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-whatsapp-green text-light-on-primary hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span className="font-label text-label-md">WhatsApp</span>
                  </a>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
