import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Phone, Plus } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Licence', to: '/licence' },
  { label: 'Pharmacist', to: '/pharmacist' },
  { label: 'Stock', to: '/stock' },
  { label: 'Counter QR', to: '/qr' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 no-print ${
        scrolled
          ? 'border-b border-emeraldBrand-800/10 bg-white/85 shadow-sm backdrop-blur-xl'
          : 'bg-white/55 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand mark */}
        <Link to="/" onClick={() => setOpen(false)} className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emeraldBrand-600 to-emeraldBrand-800 text-white shadow-emeraldGlow transition-transform duration-300 group-hover:scale-105">
            <Plus className="h-5 w-5 stroke-[3]" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-base font-extrabold tracking-tight text-emeraldBrand-900 sm:text-lg">
              {STORE_INFO.name}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-wider text-emeraldBrand-700/80">
              Betiahata · Gorakhpur
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-emeraldBrand-700/12 font-semibold text-emeraldBrand-900 shadow-inner'
                    : 'text-slate-700 hover:bg-emeraldBrand-50 hover:text-emeraldBrand-800'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={STORE_INFO.phoneHref}
            className="ml-2 inline-flex items-center gap-2 rounded-xl bg-emeraldBrand-700 px-4 py-2 text-sm font-semibold text-white shadow-emeraldGlow transition-all hover:-translate-y-0.5 hover:bg-emeraldBrand-800"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emeraldBrand-800/15 bg-white/80 text-emeraldBrand-900 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="border-t border-emeraldBrand-800/10 bg-white/95 px-4 pb-4 pt-2 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-emeraldBrand-700/12 text-emeraldBrand-900'
                      : 'text-slate-800 hover:bg-emeraldBrand-50 hover:text-emeraldBrand-800'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <a
              href={STORE_INFO.phoneHref}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-emeraldBrand-700 px-4 py-3 text-sm font-semibold text-white shadow-emeraldGlow"
            >
              <Phone className="h-4 w-4" />
              Call {STORE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
