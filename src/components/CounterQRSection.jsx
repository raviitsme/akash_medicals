import React, { Suspense, lazy, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { Printer, QrCode, X, ExternalLink, Copy, Check } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { useGsapSection3D } from '../hooks/useGsapScroll';

const Standee3DScene = lazy(() => import('./Standee3DScene'));

export default function CounterQRSection() {
  const sectionRef = useRef(null);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [copied, setCopied] = useState(false);

  useGsapSection3D(sectionRef);

  const liveUrl =
    typeof window !== 'undefined' ? window.location.origin + window.location.pathname : 'https://akashmedicals.in';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(liveUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section id="qr" ref={sectionRef} className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          data-gsap-card
          className="glass-panel-strong overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Interactive 3D Acrylic A5 Standee */}
            <div
              data-gsap-left
              className="relative h-[360px] w-full rounded-2xl bg-gradient-to-br from-emeraldBrand-50/90 via-white/80 to-emeraldBrand-100/50 ring-1 ring-emeraldBrand-800/10 sm:h-[420px] lg:col-span-6"
            >
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center text-sm text-emeraldBrand-800">
                    Loading 3D standee...
                  </div>
                }
              >
                <Standee3DScene url={liveUrl} />
              </Suspense>
              <span className="glass-badge pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold text-emeraldBrand-900">
                Interactive 3D A5 Counter Standee
              </span>
            </div>

            {/* Right: Real Scannable QR & Print Actions */}
            <div data-gsap-right className="flex flex-col items-start lg:col-span-6">
              <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emeraldBrand-700/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emeraldBrand-800">
                <QrCode className="h-3.5 w-3.5" />
                Counter QR Standee
              </span>

              <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Scan at the counter
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Customers scan the printed A5 acrylic standee right at the billing counter to view
                the store&apos;s drug licence, registered pharmacist, and weekly medicine stock on
                their phone.
              </p>

              {/* Compact Real QR Box */}
              <div className="mt-6 flex w-full flex-col gap-4 rounded-2xl border border-emeraldBrand-800/12 bg-white/90 p-4 shadow-sm sm:flex-row sm:items-center">
                <div className="flex shrink-0 items-center justify-center rounded-xl border border-emeraldBrand-200 bg-white p-2.5">
                  <QRCodeSVG
                    value={liveUrl}
                    size={96}
                    fgColor="#05402c"
                    bgColor="#ffffff"
                    level="M"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emeraldBrand-800">
                    Live Scannable URL
                  </p>
                  <p className="mt-1 truncate text-sm font-medium text-slate-800">{liveUrl}</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emeraldBrand-50 px-3 py-1.5 text-xs font-semibold text-emeraldBrand-800 transition hover:bg-emeraldBrand-100"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? 'Copied' : 'Copy link'}
                    </button>
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open
                    </a>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowPrintModal(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-emeraldBrand-600 to-emeraldBrand-800 px-5 py-3 text-sm font-semibold text-white shadow-emeraldGlow transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Printer className="h-4 w-4" />
                Preview Printable A5 Standee
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Printable A5 Standee Modal */}
      <AnimatePresence>
        {showPrintModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
            onClick={() => setShowPrintModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl bg-white p-5 shadow-2xl sm:p-6"
            >
              <button
                type="button"
                onClick={() => setShowPrintModal(false)}
                aria-label="Close print preview"
                className="no-print absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Printable Card Container */}
              <div
                id="printable-standee"
                className="flex flex-col items-center rounded-2xl border-2 border-emeraldBrand-700 bg-white px-6 py-8 text-center"
              >
                <div className="mb-3 h-1.5 w-16 rounded-full bg-emeraldBrand-700" />
                <h3 className="font-display text-2xl font-extrabold text-emeraldBrand-900">
                  {STORE_INFO.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-600">{STORE_INFO.area}</p>

                <span className="mt-4 rounded-full bg-emeraldBrand-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emeraldBrand-800">
                  Scan at the counter
                </span>

                <div className="mt-4 rounded-2xl border border-emeraldBrand-200 bg-white p-4 shadow-sm">
                  <QRCodeSVG value={liveUrl} size={184} fgColor="#05402c" bgColor="#ffffff" level="H" />
                </div>

                <p className="mt-4 text-sm font-bold text-slate-900">
                  Licence, Registered Pharmacist
                  <br />
                  &amp; Weekly Medicine Stock
                </p>
                <p className="mt-3 text-sm font-bold text-emeraldBrand-800">
                  {STORE_INFO.phoneDisplay}
                </p>
                <p className="mt-1 break-all text-[11px] text-slate-500">{liveUrl}</p>
              </div>

              <div className="no-print mt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPrintModal(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl bg-emeraldBrand-700 px-5 py-2.5 text-sm font-semibold text-white shadow-emeraldGlow hover:bg-emeraldBrand-800"
                >
                  <Printer className="h-4 w-4" />
                  Print A5
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
