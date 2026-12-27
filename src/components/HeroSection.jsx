import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Search, Star, ShieldCheck, ArrowDownRight } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { Hero3DFallback } from './WebGLErrorBoundary';

const Hero3DScene = lazy(() => import('./Hero3DScene'));

export default function HeroSection() {
  return (
    <section
      id="top"
      className="medical-grid-bg relative overflow-hidden pb-14 pt-6 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-12"
    >
      {/* Ambient emerald glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-emeraldBrand-300/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-emeraldBrand-500/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left column: Store info & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6"
        >
          {/* Rating + compliance trust pill */}
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="glass-badge inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-emeraldBrand-900 shadow-sm">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {STORE_INFO.rating} on {STORE_INFO.ratingSource} ({STORE_INFO.ratingCount} ratings)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emeraldBrand-700/10 px-3 py-1.5 text-xs font-semibold text-emeraldBrand-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              Public Compliance Page
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-emeraldBrand-900 sm:text-5xl lg:text-[3.5rem]">
            {STORE_INFO.name}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {STORE_INFO.tagline}. View our drug licence details, registered pharmacist information,
            and weekly updated medicine stock right from your phone.
          </p>

          {/* Action Buttons — Mobile first, matching PDF brief */}
          <div className="mt-7 flex w-full flex-wrap items-center gap-3">
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-emeraldBrand-600 to-emeraldBrand-800 px-5 py-3.5 text-sm font-semibold text-white shadow-emeraldGlow transition-all hover:-translate-y-0.5 hover:shadow-lg sm:flex-none"
            >
              <Phone className="h-4 w-4" />
              Call the store
            </a>

            <a
              href={STORE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-emeraldBrand-700/80 bg-white/85 px-5 py-3 text-sm font-semibold text-emeraldBrand-800 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-emeraldBrand-50 sm:flex-none"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp us
            </a>

            <Link
              to="/stock"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emeraldBrand-700/30 bg-emeraldBrand-50/80 px-5 py-3 text-sm font-semibold text-emeraldBrand-900 transition-all hover:-translate-y-0.5 hover:border-emeraldBrand-700/60 hover:bg-emeraldBrand-100/70 sm:w-auto"
            >
              <Search className="h-4 w-4" />
              Check stock
            </Link>
          </div>

          {/* Quick highlights strip */}
          <div className="mt-8 grid w-full grid-cols-3 gap-3 border-t border-emeraldBrand-800/10 pt-6">
            <div>
              <p className="font-display text-lg font-bold text-emeraldBrand-900 sm:text-xl">Form 20 &amp; 21</p>
              <p className="text-xs text-slate-600">Licence details</p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-emeraldBrand-900 sm:text-xl">Weekly</p>
              <p className="text-xs text-slate-600">Stock updates</p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-emeraldBrand-900 sm:text-xl">QR Ready</p>
              <p className="text-xs text-slate-600">Counter standee</p>
            </div>
          </div>
        </motion.div>

        {/* Right column: Interactive 3D Glassmorphic Pharmacy Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 relative lg:order-2 lg:col-span-6"
        >
          <div className="relative mx-auto h-[320px] w-full max-w-[540px] sm:h-[420px] lg:h-[490px]">
            {/* Soft radial backdrop behind 3D sculpture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-emeraldBrand-200/45 via-white/70 to-emeraldBrand-100/50 blur-2xl"
            />

            <Suspense fallback={<Hero3DFallback />}>
              <Hero3DScene />
            </Suspense>

            {/* Floating Glass HUD chip - top right */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-badge pointer-events-none absolute right-2 top-3 hidden items-center gap-2 rounded-2xl px-3.5 py-2 shadow-glass sm:flex"
            >
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
              <span className="text-xs font-semibold text-emeraldBrand-900">Live 3D Preview</span>
            </motion.div>

            {/* Floating Glass HUD chip - bottom left */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-badge pointer-events-none absolute bottom-3 left-2 hidden items-center gap-2 rounded-2xl px-3.5 py-2 shadow-glass sm:flex"
            >
              <ArrowDownRight className="h-3.5 w-3.5 text-emeraldBrand-700" />
              <span className="text-xs font-semibold text-slate-700">Drag to rotate · Click cross</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
