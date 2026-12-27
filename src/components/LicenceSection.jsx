import React, { Suspense, lazy, useRef } from 'react';
import { FileCheck2, Building2, Shield, UserCheck, MapPin } from 'lucide-react';
import { LICENCE_DETAILS } from '../data/storeData';
import { useGsapSection3D } from '../hooks/useGsapScroll';
import TiltCard from './TiltCard';

const Licence3DSeal = lazy(() => import('./Licence3DSeal'));

const ICONS = {
  firm: Building2,
  form20: FileCheck2,
  form21: Shield,
  holder: UserCheck,
  premises: MapPin,
};

export default function LicenceSection() {
  const sectionRef = useRef(null);
  useGsapSection3D(sectionRef, { stagger: 0.1 });

  return (
    <section id="licence" ref={sectionRef} className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          data-gsap-heading
          className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end"
        >
          <div className="flex items-center gap-4">
            <Suspense fallback={<div className="h-16 w-16 shrink-0" />}>
              <Licence3DSeal />
            </Suspense>
            <div>
              <span className="mb-2 inline-block rounded-full bg-emeraldBrand-700/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emeraldBrand-800">
                Official Records
              </span>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Licence details
              </h2>
              <p className="mt-1.5 max-w-xl text-sm text-slate-600 sm:text-base">
                Displayed to match the store&apos;s original drug licence papers exactly. Sample placeholders
                shown until verification.
              </p>
            </div>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-300/70 bg-amberBanner-50 px-3 py-1.5 text-xs font-medium text-amberBanner-800">
            Verify numbers against original papers
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
          {LICENCE_DETAILS.map((item) => {
            const Icon = ICONS[item.id] || FileCheck2;
            return (
              <div
                key={item.id}
                data-gsap-card
                className={item.wide ? 'sm:col-span-2' : ''}
              >
                <TiltCard
                  maxTilt={4.5}
                  className="glass-panel h-full rounded-2xl p-5 transition-shadow duration-300 hover:shadow-glassLg sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emeraldBrand-50 to-emeraldBrand-100 text-emeraldBrand-700 ring-1 ring-emeraldBrand-700/15">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-emeraldBrand-800/80">
                          {item.label}
                        </p>
                        <p className="mt-1.5 font-display text-base font-bold text-slate-900 sm:text-lg">
                          {item.value}
                        </p>
                        <p className="mt-1 text-xs text-slate-500 sm:text-sm">{item.note}</p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-emeraldBrand-50 px-2.5 py-1 text-[11px] font-semibold text-emeraldBrand-800 ring-1 ring-emeraldBrand-700/15">
                      {item.badge}
                    </span>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
