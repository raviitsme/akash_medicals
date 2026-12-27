import React, { useRef } from 'react';
import { MapPin, Clock, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { useGsapSection3D } from '../hooks/useGsapScroll';

export default function ContactSection() {
  const sectionRef = useRef(null);
  useGsapSection3D(sectionRef);

  return (
    <section id="contact" ref={sectionRef} className="relative pb-20 pt-14 sm:pb-24 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-gsap-heading className="mb-8 sm:mb-10">
          <span className="mb-2 inline-block rounded-full bg-emeraldBrand-700/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emeraldBrand-800">
            Visit The Pharmacy
          </span>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Location &amp; hours
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-slate-600 sm:text-base">
            Conveniently located in Betiahata on Shastri Chowk Road, Gorakhpur.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Details Card */}
          <div
            data-gsap-left
            className="glass-panel-strong flex flex-col justify-between rounded-3xl p-6 lg:col-span-5"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emeraldBrand-50 text-emeraldBrand-700 ring-1 ring-emeraldBrand-700/15">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-emeraldBrand-800/80">
                    Address
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-900 sm:text-base">
                    {STORE_INFO.name}
                    <br />
                    {STORE_INFO.area}
                    <br />
                    {STORE_INFO.state}, India
                  </p>
                  <a
                    href={STORE_INFO.mapExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emeraldBrand-700 hover:underline"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emeraldBrand-50 text-emeraldBrand-700 ring-1 ring-emeraldBrand-700/15">
                  <Clock className="h-5 w-5" />
                </span>
                <div className="w-full">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emeraldBrand-800/80">
                    Opening hours
                  </p>
                  <div className="mt-1.5 space-y-1.5 text-sm">
                    {STORE_INFO.hours.map((row) => (
                      <div key={row.day} className="flex items-center justify-between gap-2">
                        <span className="text-slate-600">{row.day}</span>
                        <span className="font-semibold text-slate-900">{row.time}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-amber-800">{STORE_INFO.hoursNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emeraldBrand-50 text-emeraldBrand-700 ring-1 ring-emeraldBrand-700/15">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-emeraldBrand-800/80">
                    Phone
                  </p>
                  <a
                    href={STORE_INFO.phoneHref}
                    className="mt-1 block font-display text-lg font-bold text-emeraldBrand-900 hover:underline"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-emeraldBrand-800/10 pt-5">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emeraldBrand-700 px-4 py-3 text-sm font-semibold text-white shadow-emeraldGlow transition hover:bg-emeraldBrand-800"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <a
                href={STORE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-emeraldBrand-700/75 bg-white px-4 py-2.5 text-sm font-semibold text-emeraldBrand-800 transition hover:bg-emeraldBrand-50"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Interactive Map Embed */}
          <div
            data-gsap-right
            className="glass-panel-strong overflow-hidden rounded-3xl lg:col-span-7"
          >
            <iframe
              title="Akash Medicals location map in Betiahata, Gorakhpur"
              src={STORE_INFO.mapEmbedUrl}
              loading="lazy"
              className="h-[320px] w-full border-0 sm:h-full sm:min-h-[380px]"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
