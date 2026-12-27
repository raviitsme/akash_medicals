import React from 'react';
import { Info, Phone, MessageCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StockSection from '../components/StockSection';
import { STORE_INFO } from '../data/storeData';

export default function StockPage() {
  return (
    <div>
      <PageHeader
        badge="Weekly Directory"
        title="Medicine Stock"
        subtitle="Searchable list of commonly stocked medicines updated every week. Directory only — no online ordering or home delivery checkout."
        rightSlot={
          <div className="flex flex-wrap gap-2">
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-emeraldBrand-700 px-4 py-2.5 text-sm font-semibold text-white shadow-emeraldGlow transition hover:bg-emeraldBrand-800"
            >
              <Phone className="h-4 w-4" />
              Call to confirm
            </a>
            <a
              href={STORE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emeraldBrand-700/40 bg-white/90 px-4 py-2.5 text-sm font-semibold text-emeraldBrand-800 transition hover:bg-emeraldBrand-50"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        }
      />

      <StockSection />

      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="glass-panel flex items-start gap-3.5 rounded-2xl p-5 sm:p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emeraldBrand-50 text-emeraldBrand-700">
              <Info className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                Prescription &amp; Availability Notice
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Stock status reflects the most recent weekly update. Real-time quantities may change
                during the day — please call <strong>{STORE_INFO.phoneDisplay}</strong> before
                visiting. Prescription medicines require a valid doctor&apos;s prescription.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
