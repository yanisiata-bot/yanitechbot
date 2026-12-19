import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Camera,
  Car,
  Check,
  ExternalLink,
  FileText,
  Globe,
  Lock,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Table2,
  X,
  Play,
} from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/yanitechData';
import { buildWhatsAppUrl } from '../utils/contact';

const FILTER_CATEGORIES: PortfolioCategory[] = [
  'Semua',
  'Web & App',
  'Bot & Calculator',
  'Konten & Video',
];

type PencilsLinePreviewTab = 'search' | 'desk' | 'admin';

/** Interactive live preview for Toko Pencils Line BSD: Smart AI Search, Visual Desk & Hidden Owner Admin */
const PencilsLineVisualPreview: React.FC = () => {
  const [tab, setTab] = useState<PencilsLinePreviewTab>('search');

  return (
    <div
      className="relative h-56 rounded-editorial overflow-hidden border border-amber-400/35 bg-[#0A1128] select-none flex flex-col"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Mini Browser Chrome + Feature Switcher */}
      <div className="relative z-10 px-3 py-1.5 bg-[#0A1128]/95 border-b border-white/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="text-[0.62rem] font-mono text-amber-300 truncate">
            tokopencilsline-bsd
          </span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {(
            [
              { id: 'search', label: 'Cari AI' },
              { id: 'desk', label: 'Meja Visual' },
              { id: 'admin', label: 'Admin Owner' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-2 py-0.5 rounded-full text-[0.58rem] font-head font-bold transition-colors ${
                tab === item.id
                  ? item.id === 'admin'
                    ? 'bg-[#9B5CFF] text-white'
                    : 'bg-amber-400 text-[#0A1128]'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Preview Stage */}
      <div className="relative flex-1 overflow-hidden">
        {/* Background Visual */}
        <img
          src="./assets/showcase/web/pencilsline-siang.jpg"
          alt="Tampilan Website Interaktif Toko Pencils Line BSD"
          className={`w-full h-full object-cover object-center transition-all duration-300 ${
            tab === 'desk' ? 'scale-100 brightness-95' : 'scale-105 blur-[2px] brightness-[0.38]'
          }`}
        />

        {tab === 'search' && (
          <div className="absolute inset-0 p-3 flex flex-col justify-between bg-gradient-to-t from-[#0A1128]/95 via-[#0A1128]/70 to-[#0A1128]/55">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/45 text-[0.6rem] font-mono font-semibold text-amber-200">
                <Sparkles className="w-2.5 h-2.5 text-amber-300" />
                1.811 Produk Live
              </span>
              <span className="text-[0.6rem] font-mono text-emerald-300">
                Pencarian Pintar + Foto
              </span>
            </div>

            {/* Interactive Search Bar Mock matching live site */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <div className="flex-1 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#111827]/95 border border-amber-400/55 text-[0.66rem] text-white font-mono">
                  <Search className="w-3 h-3 text-amber-300 shrink-0" />
                  <span className="truncate">pulpen</span>
                </div>
                <span
                  title="Cari lewat Foto Kamera"
                  className="px-2 py-1.5 rounded-lg bg-[#0EA5E9]/25 border border-[#00D4FF]/50 text-[#7DE7FF] flex items-center"
                >
                  <Camera className="w-3 h-3" />
                </span>
                <span className="px-2 py-1.5 rounded-lg bg-amber-400 text-[#0A1128] font-head font-bold text-[0.6rem] inline-flex items-center gap-1 shrink-0">
                  <Sparkles className="w-2.5 h-2.5" />
                  Tanya AI
                </span>
              </div>
              <p className="text-[0.58rem] font-mono text-emerald-300 truncate">
                Padanan otomatis: bolpen, bolpoin, balpen, pena, gel pen
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#162038]/90 border border-white/10 text-[0.62rem]">
              <span className="text-white font-head font-semibold truncate">
                119 hasil ketemu instan · Stok real time
              </span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[0.56rem] shrink-0">
                Tersedia
              </span>
            </div>
          </div>
        )}

        {tab === 'desk' && (
          <>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1128]/85 via-transparent to-transparent" />
            <span
              title="Alat Tulis & Sekolah"
              className="absolute left-[34%] top-[46%] w-3 h-3 rounded-full bg-amber-400 border border-white shadow-[0_0_12px_rgba(251,191,36,0.95)] animate-pulse"
            />
            <span
              title="Printer & Jasa Cetak"
              className="absolute left-[79%] top-[53%] w-3 h-3 rounded-full bg-[#00D4FF] border border-white shadow-[0_0_12px_rgba(0,212,255,0.95)] animate-pulse"
            />
            <span
              title="Pramuka, Kado & Prakarya"
              className="absolute left-[14%] top-[41%] w-3 h-3 rounded-full bg-pink-400 border border-white shadow-[0_0_12px_rgba(244,114,182,0.95)] animate-pulse"
            />
            <div className="absolute bottom-2 inset-x-3 flex items-center justify-between text-[0.62rem] font-mono text-slate-200">
              <span className="px-2 py-0.5 rounded bg-black/70 border border-amber-400/35 text-amber-200">
                Sentuh Barang · 17 Kategori
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-300">
                Live di Vercel
              </span>
            </div>
          </>
        )}

        {tab === 'admin' && (
          <div className="absolute inset-0 p-3 flex flex-col justify-between bg-gradient-to-br from-[#0D132B]/95 via-[#13183A]/92 to-[#1C1238]/95">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#9B5CFF]/25 border border-[#9B5CFF]/55 text-[0.58rem] font-mono font-bold text-[#D5B8FF]">
                <Lock className="w-2.5 h-2.5" />
                Akses Tersembunyi · Pemilik
              </span>
              <span className="inline-flex items-center gap-1 text-[0.58rem] font-mono text-emerald-300">
                <ShieldCheck className="w-3 h-3" />
                Terproteksi
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-[0.6rem]">
              <div className="rounded-lg bg-[#0A1128]/90 border border-[#00D4FF]/30 p-2">
                <p className="font-mono text-[0.54rem] text-[#00D4FF] uppercase">Sync Kasir iPos 5</p>
                <p className="font-head font-bold text-white mt-0.5">1.811 SKU Live</p>
              </div>
              <div className="rounded-lg bg-[#0A1128]/90 border border-emerald-400/30 p-2">
                <p className="font-mono text-[0.54rem] text-emerald-300 uppercase">Status Toko</p>
                <p className="font-head font-bold text-white mt-0.5">Kontrol 1 Klik</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#0A1128]/85 border border-[#9B5CFF]/30 text-[0.58rem] font-mono text-slate-200">
              <span className="truncate">Kelola katalog, harga, promo &amp; AI dari HP</span>
              <span className="text-[#C49BFF] shrink-0">Owner Only</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/** Interactive Before/After comparison card (adapted from mereka.si .ba__frame) */
const BeforeAfterVisualPreview: React.FC = () => {
  const [pos, setPos] = useState(52);

  return (
    <div
      className="relative h-56 rounded-editorial overflow-hidden border border-[#9E9E9E]/25 bg-[#0A1128] select-none"
      onClick={(e) => e.stopPropagation()}
    >
      {/* AFTER layer (Polished Studio Feed & 9:16 UGC Look) */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#171B42] via-[#1C1B44] to-[#2F1D2E] p-4 flex flex-col justify-between">
        <div className="flex justify-end">
          <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#9B5CFF] to-[#00D4FF] text-white font-head font-bold text-[0.65rem] uppercase tracking-wider">
            Sesudah · Studio + AI UGC
          </span>
        </div>
        <div className="flex items-center justify-center gap-3 my-auto">
          <div className="w-24 h-28 rounded-lg bg-gradient-to-b from-[#9B5CFF]/30 to-[#E87A2B]/35 border border-[#9B5CFF]/55 p-2 flex flex-col justify-between shadow-lg">
            <span className="text-[0.58rem] font-mono text-[#C49BFF]">FEED 4:5</span>
            <div className="w-10 h-10 mx-auto rounded-full bg-gradient-to-tr from-[#E87A2B] to-[#F4C48E] shadow" />
            <div className="h-1.5 w-14 bg-white/80 rounded mx-auto" />
          </div>
          <div className="w-20 h-32 rounded-xl bg-[#0A1128] border border-[#E87A2B]/75 p-2 flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-[0.55rem] font-mono text-[#F2A359]">9:16 UGC</span>
              <Play className="w-2.5 h-2.5 text-[#9B5CFF] fill-[#9B5CFF]" />
            </div>
            <div className="space-y-1">
              <div className="px-1.5 py-0.5 rounded bg-gradient-to-r from-[#B87333] to-[#E87A2B] text-[0.55rem] font-head font-bold text-white text-center">
                HOOK 3 DTK
              </div>
              <div className="px-1 py-0.5 rounded bg-black/60 text-[0.5rem] text-slate-200 text-center">
                Subtitle Dinamis
              </div>
            </div>
          </div>
        </div>
        <p className="text-[0.68rem] font-mono text-right text-slate-300">
          Lighting Rapi · Tipografi Konsisten · SFX
        </p>
      </div>

      {/* BEFORE layer clipped by --pos */}
      <div
        className="absolute inset-0 bg-[#1B1F2A] p-4 flex flex-col justify-between"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#9E9E9E]/25 text-slate-200 font-head font-bold text-[0.65rem] uppercase tracking-wider">
            Sebelum · Foto HP Mentah
          </span>
        </div>
        <div className="my-auto flex items-center justify-center">
          <div className="w-32 h-24 rounded border border-dashed border-[#9E9E9E]/45 bg-[#252A37] p-3 flex flex-col items-center justify-center text-center">
            <div className="w-9 h-9 rounded-full bg-[#646B7A] opacity-60 mb-2" />
            <span className="text-[0.62rem] font-mono text-[#9E9E9E]">
              RAW_IMG_HP.jpg
            </span>
            <span className="text-[0.56rem] text-[#9E9E9E]/80">Cahaya kurang merata</span>
          </div>
        </div>
        <p className="text-[0.68rem] font-mono text-[#9E9E9E]">Geser pembatas ↔</p>
      </div>

      {/* Divider Handle */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 w-0.5 bg-white shadow pointer-events-none"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white text-[#0A1128] shadow-lg flex items-center justify-center">
          <SlidersHorizontal className="w-3.5 h-3.5" />
        </div>
      </div>

      <input
        type="range"
        min={10}
        max={90}
        value={pos}
        aria-label="Geser untuk membandingkan foto HP mentah dengan hasil studio YaniTech"
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
      />
    </div>
  );
};

const ProjectVisualCanvas: React.FC<{ type: PortfolioProject['visualType'] }> = ({ type }) => {
  if (type === 'pencilsline-web') {
    return <PencilsLineVisualPreview />;
  }

  if (type === 'visual-ugc') {
    return <BeforeAfterVisualPreview />;
  }

  if (type === 'automotive-web') {
    // Dual-device desktop + phone layout inspired by mereka.si .site-shots
    return (
      <div className="h-56 rounded-editorial bg-gradient-to-br from-[#0A1128] to-[#172447] border border-[#9E9E9E]/20 p-4 flex items-end gap-3 overflow-hidden">
        {/* Desktop Frame */}
        <div className="flex-1 h-full rounded-md bg-[#0F1833] border border-[#9E9E9E]/25 p-3 flex flex-col justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#B87333]" />
            <span className="w-2 h-2 rounded-full bg-[#00D4FF]/60" />
            <span className="text-[0.6rem] font-mono text-[#9E9E9E] ml-1">
              catalog.workshop.id
            </span>
          </div>
          <div className="space-y-1.5 my-2">
            <span className="inline-flex items-center gap-1 text-[0.6rem] font-mono text-[#00D4FF]">
              <Car className="w-3 h-3" /> DETAILING &amp; AUDIO CATALOG
            </span>
            <p className="font-head font-bold text-xs text-white leading-snug">
              Nano Ceramic &amp; Sound Upgrade Interaktif
            </p>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <div className="rounded bg-[#162038] p-1.5 border border-[#00D4FF]/30">
                <p className="text-[0.58rem] text-[#9E9E9E]">SUV Coating</p>
                <p className="font-mono text-[0.65rem] font-bold text-[#E3A466]">Rp 2,4jt</p>
              </div>
              <div className="rounded bg-[#162038] p-1.5 border border-[#9E9E9E]/20">
                <p className="text-[0.58rem] text-[#9E9E9E]">Audio DSP</p>
                <p className="font-mono text-[0.65rem] font-bold text-white">Rp 1,8jt</p>
              </div>
            </div>
          </div>
          <div className="h-5 rounded-full bg-[#B87333] text-[0.6rem] font-head font-bold text-white flex items-center justify-center">
            Booking via WhatsApp →
          </div>
        </div>

        {/* Mobile Frame */}
        <div className="w-24 h-[90%] rounded-xl bg-[#0A1128] border-2 border-[#9E9E9E]/35 p-2 flex flex-col justify-between shrink-0 shadow-lg">
          <div className="w-8 h-1 rounded-full bg-[#9E9E9E]/40 mx-auto" />
          <div className="space-y-1.5">
            <div className="h-2 w-14 bg-[#00D4FF]/60 rounded" />
            <div className="h-9 rounded bg-[#162038] border border-[#9E9E9E]/20 p-1">
              <div className="h-1.5 w-10 bg-white/70 rounded mb-1" />
              <div className="h-1.5 w-8 bg-[#E3A466] rounded" />
            </div>
            <div className="h-9 rounded bg-[#162038] border border-[#9E9E9E]/20 p-1">
              <div className="h-1.5 w-12 bg-white/70 rounded mb-1" />
              <div className="h-1.5 w-7 bg-[#00D4FF] rounded" />
            </div>
          </div>
          <div className="h-4 rounded-full bg-[#B87333] text-[0.5rem] text-white font-bold flex items-center justify-center">
            Order WA
          </div>
        </div>
      </div>
    );
  }

  if (type === 'catatpintar-ai') {
    return (
      <div className="h-56 rounded-editorial bg-gradient-to-br from-[#0A1128] via-[#131F40] to-[#0D213B] border border-[#00D4FF]/25 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-[#00D4FF]">
            <Sparkles className="w-3.5 h-3.5" /> CatatPintar AI · v1.0
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#00D4FF]/15 text-[#00D4FF] font-mono text-[0.62rem]">
            Auto-Quiz Ready
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 my-auto">
          <div className="rounded bg-[#0A1128]/90 border border-[#9E9E9E]/20 p-2.5">
            <p className="text-[0.62rem] font-head font-bold text-[#9E9E9E] flex items-center gap-1">
              <FileText className="w-3 h-3" /> Input Catatan
            </p>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full bg-slate-600/60 rounded" />
              <div className="h-1.5 w-5/6 bg-slate-600/60 rounded" />
              <div className="h-1.5 w-4/6 bg-slate-600/60 rounded" />
            </div>
          </div>

          <div className="rounded bg-[#162038] border border-[#00D4FF]/40 p-2.5">
            <p className="text-[0.62rem] font-head font-bold text-[#00D4FF]">
              Ringkasan &amp; Kuis
            </p>
            <ul className="mt-1.5 space-y-1 text-[0.62rem] text-slate-200">
              <li className="flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-400" /> 3 Poin Utama
              </li>
              <li className="flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-400" /> 5 Soal Pilihan
              </li>
              <li className="flex items-center gap-1">
                <Check className="w-3 h-3 text-[#E3A466]" /> Skor Instan
              </li>
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-between text-[0.66rem] font-mono text-slate-300">
          <span>Catatan Mentah → Evaluasi Interaktif</span>
          <span className="text-[#E3A466]">~3 Detik</span>
        </div>
      </div>
    );
  }

  // omni-bot visual
  return (
    <div className="h-56 rounded-editorial bg-gradient-to-br from-[#0A1128] to-[#11253B] border border-[#00D4FF]/25 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[0.68rem] font-mono">
        <span className="inline-flex items-center gap-1.5 text-emerald-300">
          <Bot className="w-3.5 h-3.5" /> Omni-Bot Engine
        </span>
        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
          24/7 Active
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 items-center my-auto text-center">
        <div className="rounded bg-[#075E54]/40 border border-[#25D366]/40 p-2.5">
          <p className="font-head font-bold text-xs text-white">WA Cloud API</p>
          <p className="text-[0.6rem] text-emerald-200 mt-0.5">Official Resmi</p>
        </div>
        <div className="rounded bg-[#2AABEE]/15 border border-[#2AABEE]/45 p-2.5">
          <p className="font-head font-bold text-xs text-white">Telegram</p>
          <p className="text-[0.6rem] text-sky-200 mt-0.5">Unlimited Bot</p>
        </div>
        <div className="rounded bg-[#B87333]/20 border border-[#B87333]/50 p-2.5">
          <Table2 className="w-4 h-4 text-[#E3A466] mx-auto" />
          <p className="font-head font-bold text-[0.68rem] text-white mt-0.5">G-Sheets</p>
        </div>
      </div>

      <div className="rounded bg-[#0A1128]/90 border border-[#9E9E9E]/20 px-3 py-1.5 flex items-center justify-between text-[0.65rem] font-mono">
        <span className="text-slate-300">Lead #YT-204 → Synced</span>
        <span className="text-[#00D4FF]">Handover Ready</span>
      </div>
    </div>
  );
};

export const PortfolioShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('Semua');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filtered =
    activeCategory === 'Semua'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portofolio"
      aria-labelledby="portofolio-heading"
      className="py-20 lg:py-28 bg-[#0A1128]/45"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="yt-eyebrow mb-4">Portofolio &amp; Studi Kasus</p>
            <h2 id="portofolio-heading" className="yt-h2 text-white">
              Beberapa kerjaan yang udah kita bikin dan langsung kepake di lapangan.
            </h2>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <div
              role="tablist"
              aria-label="Filter kategori portofolio"
              className="flex flex-wrap gap-2"
            >
              {FILTER_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full font-head font-semibold text-xs sm:text-sm border transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00D4FF] text-white border-[#9B5CFF] shadow-yt-violet'
                        : 'bg-[#162038]/80 text-slate-200 border-[#9E9E9E]/25 hover:border-[#9B5CFF]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4 Interactive Showcase Cards (2-col editorial grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <article
              key={project.id}
              data-yt-card="true"
              className="group rounded-editorial bg-[#162038]/60 border border-[#9E9E9E]/20 hover:border-[#00D4FF]/60 p-5 sm:p-6 flex flex-col transition-all duration-200 shadow-yt-card"
            >
              <ProjectVisualCanvas type={project.visualType} />

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#0A1128] border border-[#00D4FF]/30 text-[#00D4FF] font-head font-semibold text-[0.7rem] uppercase tracking-[0.08em]">
                  {project.typeBadge}
                </span>
                <span className="text-xs font-mono text-[#9E9E9E]">{project.category}</span>
              </div>

              <h3 className="mt-3 font-head font-bold text-xl sm:text-[1.35rem] text-white leading-snug">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#E3A466]">{project.clientTag}</p>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed flex-1">
                {project.summary}
              </p>

              {/* Key Metrics Row */}
              <dl className="mt-5 pt-4 border-t border-[#9E9E9E]/15 grid grid-cols-3 gap-2">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="text-[0.68rem] font-head uppercase tracking-wider text-[#9E9E9E]">
                      {m.label}
                    </dt>
                    <dd className="mt-0.5 font-mono font-bold text-xs sm:text-sm text-white">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Deliverables Chips + Detail Trigger */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.stackOrDeliverables.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-[#0A1128] text-slate-300 border border-[#9E9E9E]/20 text-[0.72rem] font-head"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 hover:text-white font-head font-semibold text-xs transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      Buka Web Live
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 font-head font-semibold text-sm text-[#00D4FF] hover:text-white border-b border-[#00D4FF]/40 hover:border-[#00D4FF] pb-0.5 transition-colors"
                  >
                    Bedah Studi Kasus
                    <ArrowRight className="w-4 h-4 yt-arrow" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-editorial bg-[#111A36] border border-[#00D4FF]/35 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-[#00D4FF] uppercase tracking-wider">
                  {selectedProject.typeBadge} · {selectedProject.category}
                </span>
                <h3
                  id="case-modal-title"
                  className="mt-1.5 font-head font-bold text-2xl text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm text-[#E3A466]">{selectedProject.clientTag}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup studi kasus"
                className="p-2 rounded-full border border-[#9E9E9E]/30 text-slate-300 hover:text-white hover:border-[#00D4FF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5">
              <ProjectVisualCanvas type={selectedProject.visualType} />
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="font-head font-bold text-sm uppercase tracking-wider text-[#9E9E9E] mb-2">
                  Masalah Awal di Lapangan
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedProject.problem}
                </p>
              </div>
              <div>
                <h4 className="font-head font-bold text-sm uppercase tracking-wider text-[#00D4FF] mb-2">
                  Cara YaniTech Beresin
                </h4>
                <ul className="space-y-2 text-sm text-slate-200">
                  {selectedProject.solution.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#00D4FF] mt-0.5 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#9E9E9E]/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stackOrDeliverables.map((d) => (
                  <span
                    key={d}
                    className="px-2.5 py-1 rounded-full bg-[#0A1128] border border-[#9E9E9E]/25 text-xs text-slate-200 font-head"
                  >
                    {d}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-[#00D4FF]/55 hover:border-[#00D4FF] bg-[#0A1128] text-[#00D4FF] hover:text-white font-head font-semibold text-sm transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                    Kunjungi Website
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <a
                  href={buildWhatsAppUrl(
                    `Halo YaniTech, saya habis lihat showcase *${selectedProject.title}* di website dan tertarik bikin yang mirip buat bisnis saya.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#B87333] hover:bg-[#CC823E] text-white font-head font-semibold text-sm shadow-yt-copper transition-colors"
                >
                  Bikin yang Mirip Buat Brandmu
                  <ArrowRight className="w-4 h-4 yt-arrow" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
