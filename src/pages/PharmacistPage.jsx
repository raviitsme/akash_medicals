import React from 'react';
import { ShieldCheck, Camera, FileCheck, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PharmacistSection from '../components/PharmacistSection';
import TiltCard from '../components/TiltCard';

const GUIDELINES = [
  {
    icon: Users,
    title: 'Multi-Pharmacist Ready',
    desc: 'Supports one or more registered pharmacists working in shifts without changing page layout.',
  },
  {
    icon: FileCheck,
    title: 'Certificate Verified',
    desc: 'Names and registration numbers are entered directly from UP State Pharmacy Council certificates.',
  },
  {
    icon: Camera,
    title: 'Photo Consent First',
    desc: 'Pharmacist portraits are added only after receiving signed consent from the individual.',
  },
  {
    icon: ShieldCheck,
    title: 'Always Up To Date',
    desc: 'Details can be updated promptly whenever a store updates staff or renews registrations.',
  },
];

export default function PharmacistPage() {
  return (
    <div>
      <PageHeader
        badge="Qualified Supervision"
        title="Registered Pharmacist"
        subtitle="Verified details of the registered pharmacist(s) supervising dispensing at Akash Medicals, Betiahata, Gorakhpur."
      />

      <PharmacistSection />

      <section className="pb-20 pt-2 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GUIDELINES.map(({ icon: Icon, title, desc }) => (
              <TiltCard key={title} maxTilt={5} className="glass-panel rounded-2xl p-5">
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emeraldBrand-50 text-emeraldBrand-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-sm font-bold text-slate-900">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
