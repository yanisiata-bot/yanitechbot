import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Clapperboard,
  Code2,
  Sparkles,
  CheckCircle2,
  Zap,
} from 'lucide-react';

type GlowTheme = 'default' | 'violet' | 'neon' | 'copper';

const GLOW_PALETTES: Record<GlowTheme, { c1: string; c2: string; c3: string }> = {
  default: {
    c1: 'rgba(0, 212, 255, 0.85)',
    c2: 'rgba(155, 92, 255, 0.72)',
    c3: 'rgba(232, 122, 43, 0.45)',
  },
  violet: {
    c1: 'rgba(196, 155, 255, 0.92)',
    c2: 'rgba(155, 92, 255, 0.82)',
    c3: 'rgba(232, 122, 43, 0.42)',
  },
  neon: {
    c1: 'rgba(0, 212, 255, 0.95)',
    c2: 'rgba(0, 212, 255, 0.65)',
    c3: 'rgba(155, 92, 255, 0.45)',
  },
  copper: {
    c1: 'rgba(242, 163, 89, 0.92)',
    c2: 'rgba(232, 122, 43, 0.78)',
    c3: 'rgba(155, 92, 255, 0.4)',
  },
};

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const silhouetteWrapRef = useRef<HTMLDivElement | null>(null);
  const [pointerActive, setPointerActive] = useState(false);
  const [glowTheme, setGlowTheme] = useState<GlowTheme>('default');

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const sec = sectionRef.current;
    const sil = silhouetteWrapRef.current;
    if (!sec || !sil) return;

    const secRect = sec.getBoundingClientRect();
    const silRect = sil.getBoundingClientRect();

    // Spotlight coordinate relative to silhouette container
    const relX = e.clientX - silRect.left;
    const relY = e.clientY - silRect.top;
    sil.style.setProperty('--spot-x', `${relX}px`);
    sil.style.setProperty('--spot-y', `${relY}px`);

    // Subtle parallax offset (-8px..+8px)
    const nx = (e.clientX - secRect.left) / secRect.width - 0.5;
    const ny = (e.clientY - secRect.top) / secRect.height - 0.5;
    sil.style.setProperty('--px', `${(nx * -14).toFixed(1)}px`);
    sil.style.setProperty('--py', `${(ny * -10).toFixed(1)}px`);

    if (!pointerActive) setPointerActive(true);
  };

  const handlePointerLeave = () => {
    setPointerActive(false);
    setGlowTheme('default');
    if (silhouetteWrapRef.current) {
      silhouetteWrapRef.current.style.setProperty('--px', '0px');
      silhouetteWrapRef.current.style.setProperty('--py', '0px');
    }
  };

  const palette = GLOW_PALETTES[glowTheme];

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28 yt-grid-bg"
    >
      {/* Atmospheric Radial Accents synced to YaniTech Logo (Violet + Ember + Neon) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-[#9B5CFF]/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/4 w-[320px] h-[320px] rounded-full bg-[#00D4FF]/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#E87A2B]/12 blur-[115px]"
      />

      {/* Subtle Interactive Glowing Silhouette Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={silhouetteWrapRef}
          style={
            {
              '--rim-c1': palette.c1,
              '--rim-c2': palette.c2,
              '--rim-c3': palette.c3,
              transform: 'translate3d(calc(-50% + var(--px, 0px)), var(--py, 0px), 0)',
              transition: 'transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1)',
            } as React.CSSProperties
          }
          className="absolute left-1/2 lg:left-[47%] top-4 sm:top-6 lg:top-8 w-[360px] sm:w-[480px] lg:w-[560px] xl:w-[620px] yt-silhouette-mask"
        >
          {/* Layer 1: Samar-samar ambient silhouette rim glow (subtle idle breathing) */}
          <img
            src="./assets/yanitech-hero-silhouette.png"
            alt=""
            width={900}
            height={912}
            className="absolute inset-0 w-full h-auto object-contain yt-silhouette-rim"
          />

          {/* Layer 2: Interactive cursor-following spotlight rim glow */}
          <img
            src="./assets/yanitech-hero-silhouette.png"
            alt=""
            width={900}
            height={912}
            className={`absolute inset-0 w-full h-auto object-contain yt-silhouette-rim-active ${
              pointerActive ? 'opacity-75' : 'opacity-0'
            }`}
          />

          {/* Layer 3: Subtle atmospheric silhouette artwork */}
          <img
            src="./assets/yanitech-hero-silhouette.png"
            alt=""
            width={900}
            height={912}
            className={`relative w-full h-auto object-contain transition-opacity duration-500 ${
              pointerActive
                ? 'opacity-[0.28] sm:opacity-[0.34] lg:opacity-[0.42]'
                : 'opacity-[0.22] sm:opacity-[0.26] lg:opacity-[0.34]'
            }`}
          />
        </div>

        {/* Soft legibility scrim on left text side & bottom fade into Midnight Blue */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1128]/90 via-[#0A1128]/42 to-[#0A1128]/20" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A1128] to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column (1-7) */}
          <div className="lg:col-span-7">
            <p className="yt-eyebrow mb-6">
              Human-First Content • Connected AI • Web &amp; Apps
            </p>

            <h1 id="hero-heading" className="yt-h1 text-white">
              Konten Bikin Relate &amp; Stop Scroll.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] via-[#C49BFF] to-[#F2994A]">
                Sistem Bikin Customer Nyaman Closing 24/7.
              </span>
            </h1>

            <p className="mt-6 text-[1.06rem] sm:text-[1.18rem] leading-[1.68] text-slate-300 max-w-[36em]">
              Produk bagus doang sekarang nggak cukup — orang beli dari brand yang kerasa{' '}
              <em>manusiawi</em>, ngerti masalah mereka, dan fast-response pas diajak ngobrol.{' '}
              <strong className="text-white font-semibold">YaniTech</strong> bantuin beresin dari
              visual yang punya cerita (bukan template kaku), website yang enak diklik, sampai Bot
              CS WA &amp; Telegram 24/7 — biar <em>customer journey</em> kamu nyambung mulus dari
              scroll sampai repeat order.
            </p>

            {/* Dual CTA — Action-driven & low friction */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#sandbox"
                onMouseEnter={() => setGlowTheme('copper')}
                onMouseLeave={() => setGlowTheme('default')}
                className="group inline-flex items-center gap-2.5 min-h-[52px] px-6 rounded-full bg-gradient-to-r from-[#B87333] via-[#D47A2C] to-[#E87A2B] hover:brightness-110 text-white font-head font-semibold text-[0.98rem] shadow-yt-copper transition-all"
              >
                Coba Demo Bot &amp; Hitung Budget
                <ArrowRight className="w-[18px] h-[18px] yt-arrow" />
              </a>

              <a
                href="#paket"
                onMouseEnter={() => setGlowTheme('violet')}
                onMouseLeave={() => setGlowTheme('default')}
                className="group inline-flex items-center gap-2.5 min-h-[52px] px-6 rounded-full border border-[#9B5CFF]/45 hover:border-[#00D4FF] bg-[#162038]/75 hover:bg-[#1B2244] text-white font-head font-semibold text-[0.98rem] transition-all"
              >
                Intip Paket Mulai Rp 300rb
                <ArrowRight className="w-[18px] h-[18px] text-[#C49BFF] group-hover:text-[#00D4FF] yt-arrow" />
              </a>
            </div>

            {/* Trust Micro-Bar — Concrete objection-killers */}
            <div className="mt-9 pt-6 border-t border-[#9E9E9E]/15 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.86rem] text-slate-300">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C49BFF]" />
                Cukup kirim bahan dari HP
              </span>
              <span className="inline-flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#E87A2B]" />
                Beres 2–4 Hari Kerja
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00D4FF]" />
                Akun &amp; Aset 100% Milikmu
              </span>
            </div>
          </div>

          {/* Right Bento Grid Column (8-12): 3 Interactive Capability Cards */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Bento Card 1: Visual & UGC Studio + Brand Crest Hook */}
              <a
                href="#layanan"
                data-yt-card="true"
                onMouseEnter={() => setGlowTheme('violet')}
                onMouseLeave={() => setGlowTheme('default')}
                className="group sm:col-span-2 rounded-editorial bg-gradient-to-br from-[#191D3D]/60 via-[#151D3A]/55 to-[#221A36]/60 border border-[#9B5CFF]/35 hover:border-[#E87A2B]/70 p-5 sm:p-6 shadow-yt-violet transition-all duration-300 relative overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#9B5CFF]/18 blur-2xl group-hover:bg-[#E87A2B]/20 transition-colors"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-head font-semibold uppercase tracking-[0.1em] text-[#C49BFF] bg-[#9B5CFF]/15 border border-[#9B5CFF]/30 px-2.5 py-1 rounded-full">
                      <Clapperboard className="w-3.5 h-3.5" />
                      Pilar 01 · Story &amp; Visual Studio
                    </span>
                    <h2 className="mt-3 font-head font-bold text-xl text-white">
                      Visual &amp; UGC yang Punya Rasa
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                      Image Set, Carousel yang bikin orang nge-save, Video 9:16 &amp; AI UGC — relate buat audiens, tanpa ribet syuting.
                    </p>
                  </div>
                  <div className="shrink-0 w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-xl bg-[#0A1128]/90 border border-[#9B5CFF]/45 group-hover:border-[#E87A2B]/80 p-2 flex items-center justify-center shadow-[0_0_26px_-6px_rgba(155,92,255,0.42)] transition-all">
                    <img
                      src="./assets/yanitech-mark.png"
                      alt="YaniTech Emblem"
                      width={56}
                      height={56}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>

                {/* Mini visual storyboard pills */}
                <div className="mt-4 pt-4 border-t border-[#9E9E9E]/15 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 rounded bg-[#0A1128] text-slate-200 border border-[#9B5CFF]/25">
                      10 Image Polish
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#0A1128] text-slate-200 border border-[#9B5CFF]/25">
                      9:16 AI UGC
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#0A1128] text-slate-200 border border-[#9B5CFF]/25">
                      Carousel 5-Slide
                    </span>
                  </div>
                  <span className="text-[#F2A359] font-semibold">Mulai Rp 300rb</span>
                </div>
              </a>

              {/* Bento Card 2: 24/7 WA & Telegram CS Bot */}
              <a
                href="#sandbox"
                data-yt-card="true"
                onMouseEnter={() => setGlowTheme('neon')}
                onMouseLeave={() => setGlowTheme('default')}
                className="group rounded-editorial bg-[#162038]/60 border border-[#9E9E9E]/20 hover:border-[#00D4FF]/60 p-5 shadow-yt-card transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-editorial bg-[#00D4FF]/12 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                      <Bot className="w-5 h-5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Online 24/7
                    </span>
                  </div>
                  <h2 className="mt-4 font-head font-bold text-[1.08rem] text-white leading-snug">
                    24/7 WA &amp; Telegram CS Bot
                  </h2>
                  <p className="mt-1.5 text-[0.84rem] text-slate-300 leading-relaxed">
                    Nyapa buyer ramah 24/7, share katalog, rekap lead ke Sheets, &amp; mulus oper ke admin.
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#9E9E9E]/15 flex items-center justify-between gap-2 text-[0.72rem] whitespace-nowrap">
                  <span className="font-mono text-[#00D4FF]">&lt; 0.8 dtk</span>
                  <span className="inline-flex items-center gap-1 text-slate-200 font-head font-semibold">
                    Test Live <ArrowRight className="w-3.5 h-3.5 yt-arrow" />
                  </span>
                </div>
              </a>

              {/* Bento Card 3: Fast Web & Mobile Apps */}
              <a
                href="#portofolio"
                data-yt-card="true"
                onMouseEnter={() => setGlowTheme('copper')}
                onMouseLeave={() => setGlowTheme('default')}
                className="group rounded-editorial bg-gradient-to-br from-[#162038]/60 to-[#1D243C]/60 border border-[#B87333]/40 hover:border-[#E87A2B] p-5 shadow-yt-card transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-editorial bg-[#B87333]/18 border border-[#B87333]/40 flex items-center justify-center text-[#E3A466]">
                      <Code2 className="w-5 h-5" />
                    </span>
                    <span className="inline-flex items-center gap-1 text-[0.72rem] font-mono text-[#E3A466]">
                      <Sparkles className="w-3.5 h-3.5" />
                      Web · iOS · Android
                    </span>
                  </div>
                  <h2 className="mt-4 font-head font-bold text-[1.08rem] text-white leading-snug">
                    Fast Web &amp; Mobile Apps
                  </h2>
                  <p className="mt-1.5 text-[0.84rem] text-slate-300 leading-relaxed">
                    Landing page yang naikin trust, mini-catalog, kalkulator harga, &amp; app praktis.
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#9E9E9E]/15 flex items-center justify-between text-xs">
                  <span className="font-mono text-[#E3A466]">Mobile-First</span>
                  <span className="inline-flex items-center gap-1 text-slate-200 font-head font-semibold">
                    Lihat Karya <ArrowRight className="w-3.5 h-3.5 yt-arrow" />
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
