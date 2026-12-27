import React from 'react';
import { Download, CheckCircle2, Smartphone } from 'lucide-react';
import QRCode from 'qrcode';
import PageHeader from '../components/PageHeader';
import CounterQRSection from '../components/CounterQRSection';
import TiltCard from '../components/TiltCard';

export default function CounterQRPage() {
  const liveUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://akashmedicals.in';

  const handleDownloadQR = async () => {
    try {
      const dataUrl = await QRCode.toDataURL(liveUrl, {
        width: 1024,
        margin: 2,
        color: { dark: '#05402c', light: '#ffffff' },
      });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'akash-medicals-counter-qr.png';
      a.click();
    } catch {
      // Ignore download failure
    }
  };

  return (
    <div>
      <PageHeader
        badge="Counter Standee"
        title="Counter QR"
        subtitle="Interactive 3D acrylic A5 counter standee with a live scannable QR code pointing directly to Akash Medicals."
        rightSlot={
          <button
            type="button"
            onClick={handleDownloadQR}
            className="inline-flex items-center gap-2 rounded-xl bg-emeraldBrand-700 px-4 py-2.5 text-sm font-semibold text-white shadow-emeraldGlow transition hover:bg-emeraldBrand-800"
          >
            <Download className="h-4 w-4" />
            Download QR PNG
          </button>
        }
      />

      <CounterQRSection />

      <section className="pb-20 sm:pb-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 sm:grid-cols-3 sm:px-6">
          {[
            {
              icon: Smartphone,
              title: '1. Place at Billing Counter',
              desc: 'Print the A5 standee and place it visibly beside the counter for walk-in customers.',
            },
            {
              icon: CheckCircle2,
              title: '2. Test Scan Before Launch',
              desc: 'Always scan the printed standee on both Android and iPhone cameras to verify the link.',
            },
            {
              icon: Download,
              title: '3. High-Resolution PNG',
              desc: 'Use the Download QR PNG button above for vinyl stickers, counter mats, or receipts.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <TiltCard key={title} maxTilt={4.5} className="glass-panel rounded-2xl p-5 sm:p-6">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emeraldBrand-50 text-emeraldBrand-700">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-sm font-bold text-slate-900">{title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{desc}</p>
            </TiltCard>
          ))}
        </div>
      </section>
    </div>
  );
}
