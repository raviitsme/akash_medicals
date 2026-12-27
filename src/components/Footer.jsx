import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Licence', to: '/licence' },
  { label: 'Pharmacist', to: '/pharmacist' },
  { label: 'Stock', to: '/stock' },
  { label: 'Counter QR', to: '/qr' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-emeraldBrand-800/12 bg-white/80 backdrop-blur-md no-print">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emeraldBrand-700 text-white">
              <Plus className="h-4 w-4 stroke-[3]" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-emeraldBrand-900">
                {STORE_INFO.name}, Betiahata, Gorakhpur. Phone {STORE_INFO.phoneDisplay}.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                This website helps display required pharmacy licence, pharmacist, and weekly stock
                information. Bracketed details are demo placeholders.
              </p>
            </div>
          </div>

          <p className="shrink-0 text-xs font-medium text-slate-500">
            Demo prepared by <span className="font-semibold text-emeraldBrand-800">Solverix</span>
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-emeraldBrand-800/10 pt-5 text-xs font-semibold text-slate-600"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="transition hover:text-emeraldBrand-800 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
