import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PageHeader({ badge, title, subtitle, rightSlot }) {
  return (
    <div className="medical-grid-bg relative border-b border-emeraldBrand-800/10 pb-8 pt-8 sm:pb-10 sm:pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <div className="mb-4 flex items-center gap-2 text-xs font-medium text-slate-600">
          <Link
            to="/"
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 transition hover:bg-emeraldBrand-50 hover:text-emeraldBrand-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-semibold text-emeraldBrand-900">{title}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            {badge && (
              <span className="mb-2.5 inline-block rounded-full bg-emeraldBrand-700/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emeraldBrand-800">
                {badge}
              </span>
            )}
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-emeraldBrand-900 sm:text-4xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {subtitle}
              </p>
            )}
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </motion.div>
      </div>
    </div>
  );
}
