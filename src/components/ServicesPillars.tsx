import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Clapperboard,
  Code2,
  Clock,
  Layers,
  Sparkles,
  X,
  Check,
} from 'lucide-react';
import { PILLARS, SERVICES, PillarId, ServiceItem } from '../data/yanitechData';
import { buildWhatsAppUrl } from '../utils/contact';

type TabValue = 'all' | PillarId;

const PILLAR_ICONS: Record<PillarId, React.ReactNode> = {
  content: <Clapperboard className="w-4 h-4" />,
  automation: <Bot className="w-4 h-4" />,
  webapp: <Code2 className="w-4 h-4" />,
};

const PILLAR_ACCENT: Record<
  PillarId,
  { badge: string; code: string; dash: string; activeTab: string }
> = {
  content: {
    badge: 'bg-[#9B5CFF]/15 text-[#C49BFF] border-[#9B5CFF]/35',
    code: 'text-[#C49BFF]',
    dash: 'bg-[#9B5CFF]',
    activeTab: 'bg-gradient-to-r from-[#8B5CF6] to-[#9B5CFF] text-white border-[#9B5CFF] shadow-yt-violet',
  },
  automation: {
    badge: 'bg-[#00D4FF]/12 text-[#00D4FF] border-[#00D4FF]/30',
    code: 'text-[#00D4FF]',
    dash: 'bg-[#00D4FF]',
    activeTab: 'bg-[#00D4FF] text-[#0A1128] border-[#00D4FF] shadow-yt-neon',
  },
  webapp: {
    badge: 'bg-[#E87A2B]/15 text-[#F2A359] border-[#E87A2B]/35',
    code: 'text-[#F2A359]',
    dash: 'bg-[#E87A2B]',
    activeTab: 'bg-gradient-to-r from-[#B87333] to-[#E87A2B] text-white border-[#E87A2B] shadow-yt-copper',
  },
};

export const ServicesPillars: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabValue>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const visibleServices =
    activeTab === 'all' ? SERVICES : SERVICES.filter((s) => s.pillar === activeTab);

  const activePillarMeta = PILLARS.find((p) => p.id === activeTab);

  return (
    <section
      id="layanan"
      aria-labelledby="layanan-heading"
      className="py-20 lg:py-28 bg-[#0D1631]/55 border-y border-[#9E9E9E]/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header (12-col editorial split from BLUEPRINT.md) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 lg:mb-14">
          <div className="lg:col-span-7">
            <p className="yt-eyebrow mb-4">3 Pilar Utama YaniTech</p>
            <h2 id="layanan-heading" className="yt-h2 text-white">
              Dari konten yang bikin melirik, sampai sistem yang bikin closing.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-slate-300 text-[1.02rem] leading-relaxed">
              Pilih kategori di bawah atau klik kartu mana aja buat intip detail deliverables,
              lama pengerjaan, &amp; estimasi harganya.
            </p>
          </div>
        </div>

        {/* Interactive Pillar Tabs */}
        <div
          role="tablist"
          aria-label="Filter Pilar Layanan YaniTech"
          className="flex flex-wrap items-center gap-2.5 mb-8"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-head font-semibold text-sm border transition-all ${
              activeTab === 'all'
                ? 'bg-[#00D4FF] text-[#0A1128] border-[#00D4FF] shadow-yt-neon'
                : 'bg-[#162038]/80 text-slate-200 border-[#9E9E9E]/25 hover:border-[#00D4FF]/60'
            }`}
          >
            <Layers className="w-4 h-4" />
            Semua Pilar ({SERVICES.length})
          </button>

          {PILLARS.map((pillar) => {
            const count = SERVICES.filter((s) => s.pillar === pillar.id).length;
            const isActive = activeTab === pillar.id;
            return (
              <button
                key={pillar.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(pillar.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-head font-semibold text-sm border transition-all ${
                  isActive
                    ? PILLAR_ACCENT[pillar.id].activeTab
                    : 'bg-[#162038]/80 text-slate-200 border-[#9E9E9E]/25 hover:border-[#9B5CFF]/70'
                }`}
              >
                {PILLAR_ICONS[pillar.id]}
                <span>
                  {pillar.number}. {pillar.label}
                </span>
                <span
                  className={`text-xs font-mono px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-black/20 text-current' : 'bg-[#0A1128] text-[#9E9E9E]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Context Banner */}
        {activePillarMeta && (
          <div
            data-yt-card="true"
            className="mb-8 rounded-editorial bg-gradient-to-r from-[#162038]/60 via-[#191E3E]/60 to-[#162038]/60 border border-[#9B5CFF]/35 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div>
              <p className={`text-xs font-mono uppercase tracking-[0.12em] ${PILLAR_ACCENT[activePillarMeta.id].code}`}>
                Pilar {activePillarMeta.number} — {activePillarMeta.label}
              </p>
              <p className="mt-1 font-head font-bold text-lg text-white">
                {activePillarMeta.tagline}
              </p>
              <p className="mt-1 text-sm text-slate-300 max-w-3xl">{activePillarMeta.summary}</p>
            </div>
            <a
              href="#paket"
              className="shrink-0 inline-flex items-center gap-1.5 text-sm font-head font-semibold text-[#F2A359] hover:text-white transition-colors"
            >
              Cek daftar harga <ArrowRight className="w-4 h-4 yt-arrow" />
            </a>
          </div>
        )}

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleServices.map((service) => {
            const pillarInfo = PILLARS.find((p) => p.id === service.pillar)!;
            const accent = PILLAR_ACCENT[service.pillar];
            return (
              <article
                key={service.id}
                data-yt-card="true"
                onClick={() => setSelectedService(service)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedService(service);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Lihat detail layanan ${service.title}`}
                className="group cursor-pointer rounded-editorial bg-[#162038]/60 border border-[#9E9E9E]/20 hover:border-[#9B5CFF]/65 hover:-translate-y-0.5 p-6 flex flex-col transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`font-mono text-xs font-semibold tracking-wider ${accent.code}`}>
                    {service.code}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[0.7rem] font-head font-semibold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full border ${accent.badge}`}
                  >
                    {PILLAR_ICONS[service.pillar]}
                    {pillarInfo.shortLabel}
                  </span>
                </div>

                <h3 className="font-head font-bold text-[1.22rem] text-white leading-snug group-hover:text-[#00D4FF] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-1 text-[0.86rem] font-medium text-[#F2A359]">{service.subtitle}</p>
                <p className="mt-3 text-[0.92rem] text-slate-300 leading-relaxed">
                  {service.description}
                </p>

                {/* Special UGC 2-mode preview inside card */}
                {service.subModes && (
                  <div className="mt-4 space-y-2 rounded-editorial bg-[#0A1128]/75 border border-[#9B5CFF]/30 p-3">
                    {service.subModes.map((mode) => (
                      <div key={mode.name} className="text-xs leading-relaxed">
                        <span className="font-head font-bold text-[#C49BFF] inline-flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> {mode.name}:
                        </span>{' '}
                        <span className="text-slate-300">{mode.detail}</span>
                      </div>
                    ))}
                  </div>
                )}

                <ul className="mt-4 mb-6 space-y-2 text-[0.86rem] text-slate-300 flex-1">
                  {service.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className={`w-3 h-[2px] ${accent.dash} mt-[0.65em] shrink-0`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#9E9E9E]/15 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[0.72rem] uppercase tracking-wider text-[#9E9E9E] font-head">
                      Estimasi Mulai
                    </p>
                    <p className="font-head font-bold text-sm text-white">
                      {service.startingPrice}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-head font-semibold text-[#00D4FF]">
                    Rincian
                    <ArrowRight className="w-3.5 h-3.5 yt-arrow" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-editorial bg-[#111A36] border border-[#00D4FF]/35 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-semibold text-[#00D4FF]">
                  {selectedService.code} ·{' '}
                  {PILLARS.find((p) => p.id === selectedService.pillar)?.label}
                </span>
                <h3
                  id="service-modal-title"
                  className="mt-1.5 font-head font-bold text-2xl text-white"
                >
                  {selectedService.title}
                </h3>
                <p className="mt-1 text-sm text-[#E3A466] font-medium">
                  {selectedService.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Tutup detail layanan"
                className="p-2 rounded-full border border-[#9E9E9E]/30 text-slate-300 hover:text-white hover:border-[#00D4FF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-slate-300 text-[0.96rem] leading-relaxed">
              {selectedService.description}
            </p>

            {selectedService.subModes && (
              <div className="mt-5 grid grid-cols-1 gap-3">
                {selectedService.subModes.map((mode) => (
                  <div
                    key={mode.name}
                    className="rounded-editorial bg-[#0A1128] border border-[#00D4FF]/25 p-4"
                  >
                    <p className="font-head font-bold text-sm text-[#00D4FF]">{mode.name}</p>
                    <p className="mt-1 text-sm text-slate-300 leading-relaxed">{mode.detail}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5">
              <p className="font-head font-semibold text-xs uppercase tracking-[0.12em] text-[#9E9E9E] mb-3">
                Yang Anda Dapatkan
              </p>
              <ul className="space-y-2.5">
                {selectedService.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <Check className="w-4 h-4 text-[#00D4FF] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[#9E9E9E]/20 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs font-head uppercase tracking-wider text-[#9E9E9E]">
                  Harga Mulai
                </p>
                <p className="mt-1 font-head font-bold text-white">
                  {selectedService.startingPrice}
                </p>
              </div>
              <div>
                <p className="text-xs font-head uppercase tracking-wider text-[#9E9E9E]">
                  Estimasi Pengerjaan
                </p>
                <p className="mt-1 font-head font-bold text-white inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#00D4FF]" />
                  {selectedService.turnaround}
                </p>
              </div>
            </div>

            {selectedService.disclaimer && (
              <p className="mt-4 rounded-editorial bg-[#0A1128]/80 border border-[#9E9E9E]/20 px-3.5 py-2.5 text-xs text-[#9E9E9E] leading-relaxed">
                {selectedService.disclaimer}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Halo YaniTech, saya ingin konsultasi tentang layanan *${selectedService.ctaPackageName}*. Boleh minta detail prosesnya?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full bg-[#B87333] hover:bg-[#CC823E] text-white font-head font-semibold text-sm shadow-yt-copper transition-colors"
              >
                Tanya Layanan Ini via WhatsApp
                <ArrowRight className="w-4 h-4 yt-arrow" />
              </a>
              <a
                href="#sandbox"
                onClick={() => setSelectedService(null)}
                className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-full border border-[#9E9E9E]/35 hover:border-[#00D4FF] text-slate-200 font-head font-semibold text-sm transition-colors"
              >
                Simulasi Harga
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
