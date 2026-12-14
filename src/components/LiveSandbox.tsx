import React from 'react';
import { BotSimulator } from './BotSimulator';
import { PriceCalculator } from './PriceCalculator';
import { TransparencyBanner } from './TransparencyBanner';

export const LiveSandbox: React.FC = () => {
  return (
    <section
      id="sandbox"
      aria-labelledby="sandbox-heading"
      className="py-20 lg:py-28 bg-[#0A1128]/45 relative"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial 12-col Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="yt-eyebrow mb-4">Coba Langsung</p>
            <h2 id="sandbox-heading" className="yt-h2 text-white">
              Nggak usah percaya omongan doang. Cobain sendiri di sini.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-slate-300 text-[1.02rem] leading-relaxed">
              Iseng klik tombol <strong className="text-white">Bot CS WA &amp; Telegram</strong> di
              kiri biar kebayang cara kerja balas chat 24 jam, terus hitung sendiri estimasi konten,
              web, atau bot di <strong className="text-white">Kalkulator</strong> sebelah kanan.
            </p>
          </div>
        </div>

        {/* Side-by-side Interactive Components */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          <div className="lg:col-span-6">
            <BotSimulator />
          </div>
          <div className="lg:col-span-6">
            <PriceCalculator />
          </div>
        </div>

        {/* Catatan Transparansi Layanan & Pihak Ketiga */}
        <TransparencyBanner compact className="mt-8" />
      </div>
    </section>
  );
};
