import React, { useRef } from 'react';
import { UserRound, BadgeCheck, Camera } from 'lucide-react';
import { PHARMACISTS } from '../data/storeData';
import { useGsapSection3D } from '../hooks/useGsapScroll';
import TiltCard from './TiltCard';

export default function PharmacistSection() {
  const sectionRef = useRef(null);
  useGsapSection3D(sectionRef);

  return (
    <section id="pharmacist" ref={sectionRef} className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-gsap-heading className="mb-8 sm:mb-10">
          <span className="mb-2 inline-block rounded-full bg-emeraldBrand-700/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emeraldBrand-800">
            Qualified Supervision
          </span>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Registered pharmacist
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-slate-600 sm:text-base">
            Layout supports one or more registered pharmacists. Real photo and registration details are
            published only with written consent.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PHARMACISTS.map((person, idx) => (
            <div
              key={person.id}
              {...(idx % 2 === 0 ? { 'data-gsap-left': '' } : { 'data-gsap-right': '' })}
            >
              <TiltCard
                maxTilt={5}
                className={`h-full rounded-2xl p-5 transition-all sm:p-6 ${
                  person.active
                    ? 'glass-panel-strong hover:shadow-glassLg'
                    : 'border border-dashed border-emeraldBrand-700/30 bg-white/55 backdrop-blur-md'
                }`}
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  {/* Photo placeholder frame */}
                  <div className="flex h-28 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-emeraldBrand-700/30 bg-gradient-to-br from-emeraldBrand-50/90 to-white text-center">
                    {person.active ? (
                      <UserRound className="h-9 w-9 text-emeraldBrand-700/70" />
                    ) : (
                      <Camera className="h-7 w-7 text-emeraldBrand-700/50" />
                    )}
                    <span className="mt-1.5 px-1 text-[10px] font-medium leading-tight text-emeraldBrand-800/75">
                      Pharmacist photo
                    </span>
                  </div>

                  {/* Pharmacist Details */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          person.active
                            ? 'bg-emeraldBrand-700/10 text-emeraldBrand-800'
                            : 'bg-slate-200/70 text-slate-600'
                        }`}
                      >
                        <BadgeCheck className="h-3.5 w-3.5" />
                        {person.role}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          Name
                        </p>
                        <p className="font-display text-base font-bold text-slate-900 sm:text-lg">
                          {person.name}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          Registration number
                        </p>
                        <p className="text-sm font-semibold text-emeraldBrand-900">
                          {person.regNumber}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs text-slate-500">
                      {person.qualification} · {person.consentNote}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
