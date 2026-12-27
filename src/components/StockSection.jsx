import React, { useMemo, useRef, useState } from 'react';
import { Search, Pill, CalendarClock, Phone, X } from 'lucide-react';
import { MEDICINE_STOCK, STOCK_META, STORE_INFO } from '../data/storeData';
import { useGsapSection3D } from '../hooks/useGsapScroll';

const STATUS_STYLES = {
  'In stock': {
    pill: 'bg-emerald-50 text-emerald-800 ring-emerald-600/20',
    dot: 'bg-emerald-500',
  },
  Low: {
    pill: 'bg-amber-50 text-amber-800 ring-amber-600/25',
    dot: 'bg-amber-500',
  },
  'Out of stock': {
    pill: 'bg-rose-50 text-rose-800 ring-rose-600/20',
    dot: 'bg-rose-500',
  },
};

const FILTERS = ['All', 'In stock', 'Low', 'Out of stock'];

export default function StockSection() {
  const sectionRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  useGsapSection3D(sectionRef);

  const filteredStock = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MEDICINE_STOCK.filter((item) => {
      const matchesFilter = activeFilter === 'All' || item.status === activeFilter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.form.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [query, activeFilter]);

  const counts = useMemo(() => {
    return MEDICINE_STOCK.reduce(
      (acc, item) => {
        acc[item.status] = (acc[item.status] || 0) + 1;
        return acc;
      },
      { All: MEDICINE_STOCK.length }
    );
  }, []);

  return (
    <section id="stock" ref={sectionRef} className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          data-gsap-heading
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end"
        >
          <div>
            <span className="mb-2 inline-block rounded-full bg-emeraldBrand-700/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emeraldBrand-800">
              Availability Directory
            </span>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Medicine stock
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
              {STOCK_META.disclaimer}
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-emeraldBrand-800/15 bg-white/85 px-3.5 py-2 text-xs font-semibold text-emeraldBrand-900 shadow-sm backdrop-blur-md">
            <CalendarClock className="h-4 w-4 text-emeraldBrand-700" />
            <span>
              Last updated: <span className="font-bold">{STOCK_META.lastUpdated}</span> ·{' '}
              {STOCK_META.cadence}
            </span>
          </div>
        </div>

        <div
          data-gsap-card
          data-gsap-table
          className="glass-panel-strong overflow-hidden rounded-3xl"
        >
          {/* Search & filter controls */}
          <div className="flex flex-col gap-3 border-b border-emeraldBrand-800/10 bg-white/60 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a medicine (e.g. Paracetamol, Tablet)"
                aria-label="Search a medicine"
                className="w-full rounded-xl border border-emeraldBrand-800/15 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm outline-none transition focus:border-emeraldBrand-600 focus:ring-2 focus:ring-emeraldBrand-500/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-emeraldBrand-700 text-white shadow-sm'
                        : 'bg-white/90 text-slate-700 ring-1 ring-emeraldBrand-800/15 hover:bg-emeraldBrand-50'
                    }`}
                  >
                    {filter}
                    <span
                      className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                        active ? 'bg-white/20 text-white' : 'bg-emeraldBrand-50 text-emeraldBrand-800'
                      }`}
                    >
                      {counts[filter] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-emeraldBrand-800/10 bg-emeraldBrand-50/45 text-xs font-semibold uppercase tracking-wider text-emeraldBrand-900">
                  <th className="px-6 py-3.5">Medicine</th>
                  <th className="px-6 py-3.5">Form</th>
                  <th className="px-6 py-3.5">Category</th>
                  <th className="px-6 py-3.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emeraldBrand-800/8">
                {filteredStock.map((med) => {
                  const style = STATUS_STYLES[med.status] || STATUS_STYLES['In stock'];
                  return (
                    <tr
                      key={med.id}
                      data-gsap-row
                      className="transition-colors hover:bg-emeraldBrand-50/40"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emeraldBrand-50 text-emeraldBrand-700">
                            <Pill className="h-4 w-4" />
                          </span>
                          <span className="text-sm font-semibold text-slate-900">{med.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{med.form}</td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-500">
                        {med.category}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${style.pill}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                          {med.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="divide-y divide-emeraldBrand-800/10 sm:hidden">
            {filteredStock.map((med) => {
              const style = STATUS_STYLES[med.status] || STATUS_STYLES['In stock'];
              return (
                <div key={med.id} className="flex items-center justify-between gap-3 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emeraldBrand-50 text-emeraldBrand-700">
                      <Pill className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">{med.name}</p>
                      <p className="text-xs text-slate-500">
                        {med.form} · {med.category}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${style.pill}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                    {med.status}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Empty state */}
          {filteredStock.length === 0 && (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-semibold text-slate-700">
                No matching medicines found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Please call the store directly to confirm real-time stock.
              </p>
              <a
                href={STORE_INFO.phoneHref}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emeraldBrand-700 px-4 py-2 text-xs font-semibold text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                Call {STORE_INFO.phoneDisplay}
              </a>
            </div>
          )}

          {/* Footer note reminding no online ordering */}
          <div className="flex flex-col items-start justify-between gap-3 border-t border-emeraldBrand-800/10 bg-emeraldBrand-50/35 px-5 py-3.5 text-xs text-slate-600 sm:flex-row sm:items-center">
            <span>
              Showing <strong>{filteredStock.length}</strong> of {MEDICINE_STOCK.length} listed items
              · Directory only (no online ordering).
            </span>
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-emeraldBrand-800 hover:underline"
            >
              <Phone className="h-3.5 w-3.5" />
              Call to confirm availability
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
