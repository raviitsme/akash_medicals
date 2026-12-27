import React, { Suspense, lazy } from 'react';
import { CheckCircle2, FileText, ShieldAlert, Printer } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import LicenceSection from '../components/LicenceSection';
import TiltCard from '../components/TiltCard';

const Licence3DSeal = lazy(() => import('../components/Licence3DSeal'));

const VERIFICATION_STEPS = [
  'Match Firm Name word-for-word against the original retail drug licence certificate.',
  'Confirm Form 20 & Form 21 licence numbers and exact validity dates.',
  'Verify licence holder name and full licensed premises address.',
  'Keep original paper copies available at the counter during any inspection.',
];

export default function LicencePage() {
  return (
    <div>
      <PageHeader
        badge="Official Records"
        title="Licence Details"
        subtitle="Public display of Form 20 and Form 21 drug licence details, licence holder, and licensed premises for Akash Medicals, Betiahata, Gorakhpur."
        rightSlot={
          <div className="flex items-center gap-3">
            <Suspense fallback={null}>
              <Licence3DSeal />
            </Suspense>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-emeraldBrand-700/25 bg-white/85 px-4 py-2.5 text-sm font-semibold text-emeraldBrand-900 shadow-sm transition hover:bg-emeraldBrand-50 no-print"
            >
              <Printer className="h-4 w-4" />
              Print Page
            </button>
          </div>
        }
      />

      <LicenceSection />

      {/* Regulatory context & verification checklist */}
      <section className="pb-20 pt-2 sm:pb-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TiltCard maxTilt={3.5} className="glass-panel-strong h-full rounded-3xl p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emeraldBrand-50 text-emeraldBrand-700">
                  <FileText className="h-5 w-5" />
                </span>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Go-Live Verification Checklist
                </h2>
              </div>
              <ul className="space-y-3">
                {VERIFICATION_STEPS.map((step) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emeraldBrand-600" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </div>

          <div className="lg:col-span-5">
            <TiltCard maxTilt={3.5} className="h-full rounded-3xl border border-amber-300/70 bg-amberBanner-50/90 p-6 backdrop-blur-md sm:p-7">
              <div className="mb-3 flex items-center gap-2.5 text-amberBanner-800">
                <ShieldAlert className="h-5 w-5 shrink-0" />
                <h2 className="font-display text-lg font-bold">Important Compliance Note</h2>
              </div>
              <p className="text-sm leading-relaxed text-amberBanner-800/90">
                This website is designed to help the pharmacy display required licence, pharmacist,
                and weekly stock information clearly for customers and inspections.
              </p>
              <p className="mt-3 text-xs font-medium text-amberBanner-800/80">
                It does not replace official regulatory filings or guarantee compliance. Always
                verify all numbers against the original papers before publishing.
              </p>
            </TiltCard>
          </div>
        </div>
      </section>
    </div>
  );
}
