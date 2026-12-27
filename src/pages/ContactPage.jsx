import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ContactSection from '../components/ContactSection';
import { STORE_INFO } from '../data/storeData';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        badge="Visit Or Reach Us"
        title="Contact & Location"
        subtitle={`Find ${STORE_INFO.name} on Shastri Chowk Road, Betiahata, Gorakhpur, check opening hours, or send a quick enquiry.`}
      />

      <ContactSection />

      {/* Client-side quick enquiry form (no online medicine ordering) */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="glass-panel-strong rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
              Quick availability enquiry
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Demo enquiry form — please do not submit medical orders. Call{' '}
              <strong>{STORE_INFO.phoneDisplay}</strong> for urgent queries.
            </p>

            {submitted ? (
              <div className="mt-6 flex flex-col items-center rounded-2xl border border-emeraldBrand-200 bg-emeraldBrand-50/70 p-6 text-center">
                <CheckCircle2 className="h-10 w-10 text-emeraldBrand-700" />
                <p className="mt-3 font-display text-lg font-bold text-emeraldBrand-900">
                  Enquiry recorded (Demo)
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Thank you, {form.name}. In the live site, the store owner receives this message
                  directly or replies on {form.phone}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm({ name: '', phone: '', message: '' });
                    setSubmitted(false);
                  }}
                  className="mt-4 rounded-xl bg-emeraldBrand-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emeraldBrand-800"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full rounded-xl border border-emeraldBrand-800/15 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-emeraldBrand-600 focus:ring-2 focus:ring-emeraldBrand-500/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-xl border border-emeraldBrand-800/15 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-emeraldBrand-600 focus:ring-2 focus:ring-emeraldBrand-500/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Question (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Ask about store timings or confirm if a medicine is in stock..."
                    className="w-full rounded-xl border border-emeraldBrand-800/15 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-emeraldBrand-600 focus:ring-2 focus:ring-emeraldBrand-500/20"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-emeraldBrand-600 to-emeraldBrand-800 px-6 py-3 text-sm font-semibold text-white shadow-emeraldGlow transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <Send className="h-4 w-4" />
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
