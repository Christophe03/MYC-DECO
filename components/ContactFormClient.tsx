'use client';

import { useState } from 'react';
import { Phone, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { WHATSAPP_URL } from '@/lib/myc-data';

const SERVICES = [
  'Peinture professionnelle (Intérieur / Extérieur)',
  'Décoration artisanale (Mortier, Calebasse, Pilon, Kourou)',
  'Finition décorative murale',
  'Les deux activités',
];

export function ContactFormClient() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICES[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setSuccessRef(null);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name,
          phone,
          service,
          message,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(
          data.error || 'Veuillez vérifier les informations saisies.'
        );
      } else {
        setSuccessRef(data.reference || 'OK');
        setName('');
        setPhone('');
        setService(SERVICES[0]);
        setMessage('');
      }
    } catch {
      setErrorMessage(
        'Erreur de connexion. Vous pouvez également nous écrire directement sur WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-light-surface-container border border-light-outline-variant rounded-lg p-5 md:p-8 flex flex-col gap-5"
    >
      {successRef && (
        <div
          role="status"
          className="rounded-md bg-indigo-tint border border-light-primary px-4 py-3 text-body-md text-light-primary font-medium flex items-start gap-2.5"
        >
          <CheckCircle2
            className="w-5 h-5 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>
            Merci ! Votre demande de devis (réf. {successRef}) a bien été
            enregistrée. Notre équipe à Bamako vous répond sous 24 heures.
          </span>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="rounded-md bg-red-50 border border-light-error px-4 py-3 text-body-md text-light-error font-medium flex items-start gap-2.5"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-light-on-surface">
          Nom complet
        </span>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex. Moussa Coulibaly"
          className="w-full rounded-md border border-light-outline-variant bg-light-surface-container px-4 py-3 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-light-on-surface">
          Téléphone / WhatsApp
        </span>
        <div className="relative flex items-center">
          <Phone
            aria-hidden="true"
            className="w-4 h-4 absolute left-3.5 text-light-on-surface-variant"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+223 70 00 00 00"
            inputMode="tel"
            className="w-full rounded-md border border-light-outline-variant bg-light-surface-container pl-11 pr-4 py-3 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-light-on-surface">
          Service souhaité
        </span>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full rounded-md border border-light-outline-variant bg-light-surface-container px-4 py-3 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
        >
          {SERVICES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-light-on-surface">
          Message
        </span>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Précisez la surface approximative, le quartier à Bamako ou l'objet souhaité..."
          className="w-full rounded-md border border-light-outline-variant bg-light-surface-container px-4 py-3 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
        />
      </label>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-light-primary text-light-on-primary hover:bg-indigo-profond/90 disabled:opacity-60 transition-colors duration-150 whitespace-nowrap"
        >
          <span className="font-label text-label-lg">
            {submitting ? 'Envoi en cours...' : 'Envoyer ma demande'}
          </span>
        </button>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-whatsapp-green text-light-on-primary hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span className="font-label text-label-lg">WhatsApp direct</span>
        </a>
      </div>
    </form>
  );
}
