import React, { useState } from 'react';
import { ArrowRight, Clock, Sparkles, Tag } from 'lucide-react';
import { PRICING_PACKAGES } from '../data/yanitechData';
import { buildWhatsAppUrl } from '../utils/contact';
import { TransparencyBanner } from './TransparencyBanner';

type PricingTab = 'hemat' | 'growth';

export const PricingCatalog: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PricingTab>('hemat');

  const packages = PRICING_PACKAGES.filter((p) => p.tier === activeTab);

  return (
    <section
      id="paket"
      aria-labelledby="paket-heading"
      className="py-20 lg:py-28 bg-[#0D1631]/55 border-y border-[#9E9E9E]/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header + Mode Switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="yt-eyebrow mb-4">Paket &amp; Harga</p>
            <h2 id="paket-heading" className="yt-h2 text-white">
              Harga blak-blakan di depan. Mulai Rp 300rb sampai Full Custom.
            </h2>
            <p className="mt-4 text-slate-300 text-[1.02rem] leading-relaxed max-w-[42em]">
              Mau <em>test the waters</em> dulu lewat{' '}
              <strong className="text-white">Paket Hemat UMKM</strong> (bahan cukup dari HP), atau
              langsung tancap gas pakai{' '}
              <strong className="text-white">Paket Growth, Retainer, &amp; Full Custom</strong> biar
              brand kamu makin konsisten &amp; auto-connected.
            </p>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div
              role="tablist"
              aria-label="Pilih kategori paket harga YaniTech"
              className="w-full sm:w-auto inline-grid grid-cols-2 p-1.5 rounded-full bg-[#0A1128] border border-[#9E9E9E]/25"
            >
              <button
                role="tab"
                type="button"
                aria-selected={activeTab === 'hemat'}
                onClick={() => setActiveTab('hemat')}
                className={`px-4 sm:px-5 py-2.5 rounded-full font-head font-bold text-xs sm:text-sm transition-all ${
                  activeTab === 'hemat'
                    ? 'bg-gradient-to-r from-[#B87333] via-[#D47A2C] to-[#E87A2B] text-white shadow-yt-copper'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Paket Hemat UMKM
                <span className="block text-[0.68rem] font-normal opacity-85">
                  300rb – 1jt · 9 Paket
                </span>
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={activeTab === 'growth'}
                onClick={() => setActiveTab('growth')}
                className={`px-4 sm:px-5 py-2.5 rounded-full font-head font-bold text-xs sm:text-sm transition-all ${
                  activeTab === 'growth'
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00D4FF] text-white shadow-yt-violet'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Paket Growth &amp; Custom
                <span className="block text-[0.68rem] font-normal opacity-90">
                  Retainer, Bundle &amp; Full Custom · 9 Paket
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Tier Info Strip */}
        <div
          data-yt-card="true"
          className="mb-8 rounded-editorial bg-[#162038]/55 border border-[#9E9E9E]/20 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-sm"
        >
          <div className="flex items-center gap-2.5 text-slate-200">
            <Sparkles className="w-4 h-4 text-[#00D4FF] shrink-0" />
            {activeTab === 'hemat' ? (
              <span>
                <strong className="text-white">Paket Hemat &amp; Express (Rp 300rb – Rp 1jt):</strong>{' '}
                Foto/rekaman/teks dari kamu · Pengerjaan sat-set <strong className="text-[#00D4FF]">2–4 Hari Kerja</strong>.
              </span>
            ) : (
              <span>
                <strong className="text-white">Paket Growth, Retainer Bulanan, &amp; Full Custom:</strong>{' '}
                Bebas atur konten bulanan, maintenance Bot CS rutin, bundle hemat sampai{' '}
                <strong className="text-[#F2A359]">Rp 1,6 juta</strong>, sampai proyek Full Custom.
              </span>
            )}
          </div>
          <a
            href="#price-calculator"
            className="text-xs font-head font-semibold text-[#00D4FF] hover:underline shrink-0"
          >
            Atau rakit sendiri di Kalkulator →
          </a>
        </div>

        {/* Equal-Height Pricing Cards Grid (BLUEPRINT.md .prices pattern) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              data-yt-card="true"
              className={`rounded-editorial p-6 sm:p-7 flex flex-col transition-all duration-200 ${
                pkg.flagship
                  ? 'bg-gradient-to-b from-[#231C3F]/65 via-[#192040]/60 to-[#131B36]/65 border-2 border-[#E87A2B] shadow-yt-copper'
                  : pkg.highlighted
                    ? 'bg-gradient-to-b from-[#1B1F42]/65 to-[#151E38]/60 border-2 border-[#9B5CFF] shadow-yt-violet'
                    : 'bg-[#162038]/60 border border-[#9E9E9E]/20 hover:border-[#9B5CFF]/55'
              }`}
            >
              {/* Top Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2 min-h-[26px] mb-3">
                {pkg.badge ? (
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-head font-bold text-[0.7rem] uppercase tracking-[0.08em] ${
                      pkg.flagship
                        ? 'bg-gradient-to-r from-[#B87333] to-[#E87A2B] text-white'
                        : pkg.highlighted
                          ? 'bg-gradient-to-r from-[#8B5CF6] to-[#9B5CFF] text-white'
                          : 'bg-[#9B5CFF]/20 text-[#C49BFF] border border-[#9B5CFF]/40'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[0.72rem] font-mono text-[#9E9E9E]">
                    <Clock className="w-3.5 h-3.5 text-[#00D4FF]" />
                    {pkg.turnaround}
                  </span>
                )}

                {pkg.savings && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 font-head font-bold text-[0.7rem] uppercase tracking-[0.06em]">
                    <Tag className="w-3 h-3" />
                    {pkg.savings}
                  </span>
                )}
              </div>

              <h3 className="font-head font-bold text-[1.28rem] text-white leading-snug">
                {pkg.name}
              </h3>
              <p className="mt-1.5 text-[0.86rem] text-[#9E9E9E] leading-relaxed">
                {pkg.audience}
              </p>

              {/* Price Block */}
              <div className="mt-5 pb-5 border-b border-[#9E9E9E]/15">
                <p className="font-head font-extrabold text-[1.75rem] sm:text-[1.95rem] leading-none text-white tracking-tight">
                  {pkg.priceLabel}
                </p>
                <p className="mt-1.5 text-xs font-mono text-[#00D4FF]">{pkg.priceNote}</p>
              </div>

              {/* Feature List (flex-1 ensures CTA buttons align across cards) */}
              <ul className="mt-5 mb-7 space-y-2.5 text-[0.9rem] text-slate-200 flex-1">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="w-3 h-[2px] bg-[#00D4FF] mt-[0.7em] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Contextual Pre-filled WA CTA */}
              <a
                href={buildWhatsAppUrl(pkg.waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full font-head font-semibold text-sm transition-all ${
                  pkg.highlighted
                    ? 'bg-[#B87333] hover:bg-[#CC823E] text-white shadow-yt-copper'
                    : 'border border-[#9E9E9E]/35 hover:border-[#00D4FF] bg-[#0A1128]/50 hover:bg-[#0A1128] text-white'
                }`}
              >
                Tanya Paket Ini
                <ArrowRight className="w-4 h-4 yt-arrow" />
              </a>

              {pkg.disclaimer && (
                <p className="mt-4 pt-3 border-t border-[#9E9E9E]/15 text-[0.73rem] text-[#9E9E9E] leading-relaxed">
                  {pkg.disclaimer}
                </p>
              )}
            </article>
          ))}
        </div>

        {/* Catatan Transparansi Layanan & Pihak Ketiga */}
        <TransparencyBanner className="mt-10" />
      </div>
    </section>
  );
};
