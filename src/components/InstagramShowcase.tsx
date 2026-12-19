import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Eye,
  ExternalLink,
  Film,
  Globe,
  Images,
  Instagram,
  Maximize2,
  Play,
  X,
  Youtube,
} from 'lucide-react';
import {
  IG_SHOWCASE_ITEMS,
  IgShowcaseItem,
  ShowcaseCategory,
  TOTAL_SAMPLE_VIEWS,
} from '../data/igShowcaseData';

type FilterMode = 'all' | ShowcaseCategory;

/** Compute shortest circular offset in [-floor(n/2), floor(n/2)] */
function getCircularOffset(index: number, active: number, length: number): number {
  let diff = index - active;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}

export const InstagramShowcase: React.FC = () => {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [slideMap, setSlideMap] = useState<Record<string, number>>({});
  const [lightboxItem, setLightboxItem] = useState<IgShowcaseItem | null>(null);
  const touchStartX = useRef<number | null>(null);

  const counts = useMemo(
    () => ({
      all: IG_SHOWCASE_ITEMS.length,
      website: IG_SHOWCASE_ITEMS.filter((i) => i.category === 'website').length,
      reels: IG_SHOWCASE_ITEMS.filter((i) => i.category === 'reels').length,
      ads: IG_SHOWCASE_ITEMS.filter((i) => i.category === 'ads').length,
      rideretro: IG_SHOWCASE_ITEMS.filter((i) => i.category === 'rideretro').length,
      writer: IG_SHOWCASE_ITEMS.filter((i) => i.category === 'writer').length,
      carousel: IG_SHOWCASE_ITEMS.filter((i) => i.category === 'carousel').length,
    }),
    []
  );

  const items = useMemo(() => {
    if (filter === 'all') return IG_SHOWCASE_ITEMS;
    return IG_SHOWCASE_ITEMS.filter((i) => i.category === filter);
  }, [filter]);

  const safeActiveIndex = items.length > 0 ? activeIndex % items.length : 0;
  const activeItem = items[safeActiveIndex];

  const handleFilterChange = (next: FilterMode) => {
    setFilter(next);
    setActiveIndex(0);
    setPlayingId(null);
  };

  const goPrev = () => {
    setPlayingId(null);
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goNext = () => {
    setPlayingId(null);
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const selectIndex = (idx: number) => {
    if (idx !== safeActiveIndex) {
      setPlayingId(null);
      setActiveIndex(idx);
    }
  };

  const getSlideIdx = (item: IgShowcaseItem) => slideMap[item.id] ?? 0;

  const stepCarouselSlide = (item: IgShowcaseItem, delta: number) => {
    if (!item.slides || item.slides.length === 0) return;
    setSlideMap((prev) => {
      const cur = prev[item.id] ?? 0;
      const next = (cur + delta + item.slides!.length) % item.slides!.length;
      return { ...prev, [item.id]: next };
    });
  };

  // Keyboard support for Lightbox
  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      else if (e.key === 'ArrowRight') stepCarouselSlide(lightboxItem, 1);
      else if (e.key === 'ArrowLeft') stepCarouselSlide(lightboxItem, -1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  return (
    <section
      id="karya-ig"
      aria-labelledby="ig-showcase-heading"
      className="relative py-20 lg:py-28 bg-[#070D20]/60 border-t border-[#9B5CFF]/20 overflow-hidden"
    >
      {/* Subtle Ambient Aura Behind 3D Deck */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[#9B5CFF]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/3 w-[320px] h-[320px] rounded-full bg-[#00D4FF]/10 blur-[120px]"
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#9B5CFF]/45 bg-[#9B5CFF]/12 text-[#C49BFF] font-head font-bold text-[0.72rem] uppercase tracking-[0.14em]">
            <Instagram className="w-3.5 h-3.5" />
            Karya Real · @yanitech · @rideretro · @yanisiatawriter · Web Live
          </span>

          <h2
            id="ig-showcase-heading"
            className="mt-5 font-head font-extrabold text-[clamp(1.9rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-white"
          >
            KARYA ASLI YANG BIKIN{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] via-[#C49BFF] to-[#F2994A]">
              ORANG BETAH NONTON.
            </span>
          </h2>

          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Semua ini beneran bikinan kita sendiri. Ada{' '}
            <strong className="text-white">Website Pencarian AI &amp; Panel Admin Pemilik</strong>{' '}
            <strong className="text-[#00D4FF]">Toko Pencils Line BSD</strong>,{' '}
            <strong className="text-white">6 Reels</strong>{' '}
            <strong className="text-[#00D4FF]">@yanitech</strong> (tembus{' '}
            <strong className="text-[#F2A359]">
              {TOTAL_SAMPLE_VIEWS.toLocaleString('id-ID')}+ organic views
            </strong>
            ), <strong className="text-white">2 Video Iklan &amp; Brand</strong>,{' '}
            <strong className="text-white">3 konten otomotif</strong>{' '}
            <strong className="text-[#C49BFF]">@rideretro</strong>,{' '}
            <strong className="text-white">2 cerita visual</strong>{' '}
            <strong className="text-[#00D4FF]">@yanisiatawriter</strong>, plus{' '}
            <strong className="text-white">3 Carousel edukasi &amp; promo</strong>. Tinggal klik
            play atau geser slide-nya langsung di sini.
          </p>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter kategori karya YaniTech"
            className="mt-7 inline-flex flex-wrap justify-center gap-2"
          >
            {(
              [
                { id: 'all', label: `Semua (${counts.all})` },
                { id: 'website', label: `Website Live (${counts.website})` },
                { id: 'reels', label: `Reels @yanitech (${counts.reels})` },
                { id: 'ads', label: `Iklan & Brand (${counts.ads})` },
                { id: 'rideretro', label: `@rideretro (${counts.rideretro})` },
                { id: 'writer', label: `@yanisiatawriter (${counts.writer})` },
                { id: 'carousel', label: `Carousel (${counts.carousel})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`px-4 py-2 rounded-full font-head font-semibold text-xs sm:text-sm border transition-all ${
                    active
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00D4FF] text-white border-[#9B5CFF] shadow-yt-violet'
                      : 'bg-[#162038]/80 text-slate-300 border-[#9E9E9E]/25 hover:border-[#9B5CFF]/70 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D FANNED COVERFLOW STAGE */}
        <div
          className="relative mt-10 sm:mt-12 flex items-center justify-center"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (dx > 45) goPrev();
            else if (dx < -45) goNext();
          }}
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Konten sebelumnya"
            className="absolute left-0 sm:left-4 lg:left-10 z-40 w-11 h-11 rounded-full bg-[#162038]/90 hover:bg-[#1E2B4D] border border-[#9E9E9E]/30 hover:border-[#00D4FF] text-white flex items-center justify-center shadow-lg transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* 3D Perspective Stage */}
          <div
            className="relative w-full max-w-[920px] h-[490px] sm:h-[550px] flex items-center justify-center"
            style={{ perspective: '1200px' }}
          >
            {items.map((item, idx) => {
              const offset = getCircularOffset(idx, safeActiveIndex, items.length);
              const abs = Math.abs(offset);
              const isVisible = items.length <= 2 ? abs <= 1 : abs <= 2;
              if (!isVisible) return null;

              const isCenter = offset === 0;
              const isPlaying = isCenter && playingId === item.id;
              const curSlide = getSlideIdx(item);
              const displayImg =
                item.type === 'carousel' && item.slides ? item.slides[curSlide] : item.coverUrl;

              // 3D Fan Deck Geometry
              let transform = 'translateX(0%) scale(1) rotateY(0deg) rotateZ(0deg)';
              let opacity = 1;
              let zIndex = 30;
              let filterCss = 'brightness(1)';

              if (offset === -1) {
                transform = 'translateX(-58%) scale(0.84) rotateY(14deg) rotateZ(-3.5deg)';
                opacity = 0.72;
                zIndex = 20;
                filterCss = 'brightness(0.62)';
              } else if (offset === 1) {
                transform = 'translateX(58%) scale(0.84) rotateY(-14deg) rotateZ(3.5deg)';
                opacity = 0.72;
                zIndex = 20;
                filterCss = 'brightness(0.62)';
              } else if (offset === -2) {
                transform = 'translateX(-104%) scale(0.68) rotateY(22deg) rotateZ(-6.5deg)';
                opacity = 0.42;
                zIndex = 10;
                filterCss = 'brightness(0.42)';
              } else if (offset === 2) {
                transform = 'translateX(104%) scale(0.68) rotateY(-22deg) rotateZ(6.5deg)';
                opacity = 0.42;
                zIndex = 10;
                filterCss = 'brightness(0.42)';
              }

              const centerGlow =
                item.accent === 'copper'
                  ? 'border-[#E87A2B]/80 shadow-[0_0_50px_-10px_rgba(232,122,43,0.6),0_0_24px_-6px_rgba(155,92,255,0.45)]'
                  : item.accent === 'neon'
                    ? 'border-[#00D4FF]/80 shadow-[0_0_50px_-10px_rgba(0,212,255,0.55),0_0_24px_-6px_rgba(155,92,255,0.45)]'
                    : 'border-[#9B5CFF]/85 shadow-[0_0_50px_-10px_rgba(155,92,255,0.65),0_0_24px_-6px_rgba(0,212,255,0.4)]';

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    if (!isCenter) selectIndex(idx);
                  }}
                  style={{
                    transform,
                    opacity,
                    zIndex,
                    filter: filterCss,
                    transition: 'all 0.48s cubic-bezier(0.2, 0.7, 0.2, 1)',
                  }}
                  className={`absolute w-[258px] sm:w-[298px] h-[458px] sm:h-[528px] rounded-2xl overflow-hidden bg-[#0A1128] border-2 select-none ${
                    isCenter
                      ? centerGlow
                      : 'border-[#9E9E9E]/25 cursor-pointer hover:opacity-90'
                  }`}
                >
                  {/* Media Layer: 1-Click Faststart Web Video Player OR Cover / Carousel Slide */}
                  {isPlaying && item.videoUrl ? (
                    <video
                      src={item.videoUrl}
                      poster={item.coverUrl}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover bg-black"
                    />
                  ) : (
                    <img
                      src={displayImg}
                      alt={item.title}
                      loading="lazy"
                      className={`w-full h-full bg-[#0A1128] ${
                        item.type === 'carousel' && item.category !== 'website'
                          ? 'object-contain'
                          : 'object-cover object-top'
                      }`}
                    />
                  )}

                  {/* Top Segmented Progress Bar for Carousel */}
                  {item.type === 'carousel' && item.slides && isCenter && (
                    <div className="absolute top-2.5 inset-x-3 z-20 flex gap-1">
                      {item.slides.map((_, sIdx) => (
                        <button
                          key={sIdx}
                          type="button"
                          aria-label={`Slide ${sIdx + 1}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSlideMap((prev) => ({ ...prev, [item.id]: sIdx }));
                          }}
                          className={`h-1 flex-1 rounded-full transition-all ${
                            sIdx === curSlide
                              ? 'bg-[#00D4FF]'
                              : sIdx < curSlide
                                ? 'bg-white/70'
                                : 'bg-white/25'
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  {/* Top Badges Overlay (hidden while video playing so user sees full video) */}
                  {!isPlaying && (
                    <div
                      className={`absolute inset-x-3 z-20 flex items-center justify-between gap-2 ${
                        item.type === 'carousel' && isCenter ? 'top-6' : 'top-3'
                      }`}
                    >
                      {item.type === 'video' && item.viewsLabel ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#E87A2B]/55 text-[0.72rem] font-mono font-bold text-[#F2A359]">
                          <Eye className="w-3.5 h-3.5 text-[#E87A2B]" />
                          {item.viewsLabel}
                        </span>
                      ) : item.type === 'video' && item.badgeLabel ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#00D4FF]/55 text-[0.72rem] font-mono font-bold text-[#7DE7FF]">
                          <Clapperboard className="w-3.5 h-3.5 text-[#00D4FF]" />
                          {item.badgeLabel}
                        </span>
                      ) : item.category === 'website' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#00D4FF]/60 text-[0.72rem] font-mono font-bold text-[#7DE7FF]">
                          <Globe className="w-3.5 h-3.5 text-[#00D4FF]" />
                          Web Live · {curSlide + 1}/{item.slides?.length ?? 1}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#9B5CFF]/55 text-[0.72rem] font-mono font-bold text-[#C49BFF]">
                          <Images className="w-3.5 h-3.5" />
                          Slide {curSlide + 1}/{item.slides?.length ?? 1}
                        </span>
                      )}

                      {item.type === 'carousel' && isCenter ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxItem(item);
                          }}
                          aria-label="Perbesar slide carousel"
                          title="Perbesar slide"
                          className="w-7 h-7 rounded-full bg-black/70 hover:bg-[#9B5CFF] border border-white/25 text-white flex items-center justify-center transition-colors"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[0.65rem] font-head font-semibold text-slate-200">
                          {item.type === 'video' ? (
                            <>
                              <Film className="w-3 h-3 text-[#00D4FF]" />{' '}
                              {item.typePillLabel || 'Reels'}
                            </>
                          ) : item.category === 'website' ? (
                            <>
                              <Globe className="w-3 h-3 text-[#00D4FF]" />{' '}
                              {item.typePillLabel || 'Web Live'}
                            </>
                          ) : (
                            item.typePillLabel || 'Carousel'
                          )}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Center Play Button (for Video) OR Slide Controls (for Carousel) */}
                  {isCenter && !isPlaying && item.type === 'video' && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPlayingId(item.id);
                      }}
                      aria-label={`Putar video ${item.title}`}
                      className="group/play absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full bg-white/95 hover:bg-white text-[#0A1128] shadow-[0_0_32px_rgba(0,212,255,0.65)] flex items-center justify-center transition-transform hover:scale-110"
                    >
                      <Play className="w-7 h-7 fill-[#0A1128] ml-0.5" />
                    </button>
                  )}

                  {isCenter && item.type === 'carousel' && item.slides && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepCarouselSlide(item, -1);
                        }}
                        aria-label="Slide sebelumnya"
                        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/70 hover:bg-[#9B5CFF] border border-white/25 text-white flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          stepCarouselSlide(item, 1);
                        }}
                        aria-label="Slide berikutnya"
                        className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/70 hover:bg-[#9B5CFF] border border-white/25 text-white flex items-center justify-center transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  {/* Bottom Caption & Instagram / Spec Bar */}
                  {!isPlaying && (
                    <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/75 to-transparent pt-12 pb-3.5 px-3.5">
                      <p className="font-head font-bold text-[0.86rem] sm:text-[0.92rem] text-white leading-snug line-clamp-2">
                        {item.title}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="text-xs font-mono text-slate-300 truncate">{item.handle}</span>
                        {item.instagramUrl ? (
                          <a
                            href={item.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title={
                              item.socialPlatform === 'website'
                                ? `Buka website live (${item.handle})`
                                : item.socialPlatform === 'youtube'
                                  ? `Buka channel YouTube ${item.handle}`
                                  : `Buka di Instagram (${item.handle})`
                            }
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-[0.7rem] font-head font-semibold text-white transition-all ${
                              item.socialPlatform === 'website'
                                ? 'hover:bg-gradient-to-r hover:from-[#0EA5E9] hover:to-[#00D4FF]'
                                : item.socialPlatform === 'youtube'
                                  ? 'hover:bg-gradient-to-r hover:from-[#DC2626] hover:to-[#EF4444]'
                                  : 'hover:bg-gradient-to-r hover:from-[#B87333] hover:to-[#E87A2B]'
                            }`}
                          >
                            {item.socialPlatform === 'website' ? (
                              <>
                                <Globe className="w-3 h-3 text-[#00D4FF]" />
                                <span>WEB</span>
                              </>
                            ) : item.socialPlatform === 'youtube' ? (
                              <>
                                <Youtube className="w-3 h-3 text-[#FF5E57]" />
                                <span>YT</span>
                              </>
                            ) : (
                              <>
                                <Instagram className="w-3 h-3" />
                                <span>IG</span>
                              </>
                            )}
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[0.68rem] font-head font-semibold text-slate-200">
                            Showcase
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Konten berikutnya"
            className="absolute right-0 sm:right-4 lg:right-10 z-40 w-11 h-11 rounded-full bg-[#162038]/90 hover:bg-[#1E2B4D] border border-[#9E9E9E]/30 hover:border-[#00D4FF] text-white flex items-center justify-center shadow-lg transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Active Item Quick Action Bar */}
        {activeItem && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs">
            {playingId === activeItem.id && (
              <button
                type="button"
                onClick={() => setPlayingId(null)}
                className="px-3.5 py-1.5 rounded-full bg-[#162038] border border-[#9E9E9E]/30 text-slate-200 hover:text-white font-head font-semibold"
              >
                Tutup Player
              </button>
            )}
            {activeItem.instagramUrl ? (
              <a
                href={activeItem.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#162038]/90 border border-[#9B5CFF]/40 hover:border-[#00D4FF] text-slate-200 hover:text-white font-head font-semibold transition-colors"
              >
                {activeItem.socialPlatform === 'website' ? (
                  <Globe className="w-4 h-4 text-[#00D4FF]" />
                ) : activeItem.socialPlatform === 'youtube' ? (
                  <Youtube className="w-4 h-4 text-[#FF5E57]" />
                ) : (
                  <Instagram className="w-3.5 h-3.5 text-[#C49BFF]" />
                )}
                {activeItem.instagramCtaLabel ||
                  `Lihat Postingan Asli di Instagram ${activeItem.handle}`}
                <ExternalLink className="w-3 h-3 text-[#00D4FF]" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#162038]/90 border border-[#00D4FF]/35 text-slate-200 font-head font-semibold">
                <Clapperboard className="w-3.5 h-3.5 text-[#00D4FF]" />
                Contoh Produksi Konten &amp; Brand, Bisa Custom buat Bisnis Kamu
              </span>
            )}
          </div>
        )}

        {/* Pill Pagination Dots */}
        <div className="mt-5 flex items-center justify-center gap-2" aria-label="Navigasi slide">
          {items.map((it, idx) => {
            const active = idx === safeActiveIndex;
            return (
              <button
                key={it.id}
                type="button"
                aria-label={`Pilih ${it.shortLabel}`}
                onClick={() => selectIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active
                    ? 'w-8 bg-gradient-to-r from-[#E87A2B] via-[#9B5CFF] to-[#00D4FF]'
                    : 'w-2 bg-[#9E9E9E]/40 hover:bg-[#9E9E9E]'
                }`}
              />
            );
          })}
        </div>

        {/* Bottom Filmstrip Thumbnail Selector */}
        <div className="mt-8 flex items-center justify-start xl:justify-center gap-3 overflow-x-auto pb-2 px-1">
          {items.map((it, idx) => {
            const active = idx === safeActiveIndex;
            return (
              <button
                key={it.id}
                type="button"
                onClick={() => selectIndex(idx)}
                className={`group shrink-0 w-[124px] rounded-xl overflow-hidden bg-[#162038] border text-left transition-all ${
                  active
                    ? 'border-[#00D4FF] ring-2 ring-[#9B5CFF]/40 scale-[1.03]'
                    : 'border-[#9E9E9E]/20 opacity-70 hover:opacity-100 hover:border-[#9B5CFF]/60'
                }`}
              >
                <div className="relative h-[86px] bg-[#0A1128] overflow-hidden">
                  <img
                    src={it.coverUrl}
                    alt={it.shortLabel}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/75 text-[0.6rem] font-mono text-white">
                    {it.type === 'video'
                      ? it.viewsLabel || it.badgeLabel || 'Video'
                      : it.category === 'website'
                        ? 'WEB LIVE'
                        : `${it.slides?.length} Slide`}
                  </span>
                </div>
                <p className="p-2 font-head font-semibold text-[0.68rem] text-slate-200 truncate">
                  {it.shortLabel}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Carousel Lightbox Viewer */}
      {lightboxItem && lightboxItem.slides && (
        <div
          className="fixed inset-0 z-[95] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview carousel ${lightboxItem.title}`}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between gap-3 mb-3">
              <div className="min-w-0">
                <span className="font-mono text-xs text-[#C49BFF]">
                  Slide {getSlideIdx(lightboxItem) + 1} / {lightboxItem.slides.length} ·{' '}
                  {lightboxItem.handle}
                </span>
                <h3 className="font-head font-bold text-base sm:text-lg text-white truncate">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Tutup lightbox"
                className="p-2 rounded-full bg-[#162038] border border-[#9E9E9E]/35 text-white hover:border-[#00D4FF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full rounded-xl overflow-hidden bg-[#0A1128] border border-[#9B5CFF]/40">
              <img
                src={lightboxItem.slides[getSlideIdx(lightboxItem)]}
                alt={`${lightboxItem.title} - Slide ${getSlideIdx(lightboxItem) + 1}`}
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() => stepCarouselSlide(lightboxItem, -1)}
                aria-label="Slide sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-[#9B5CFF] text-white flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => stepCarouselSlide(lightboxItem, 1)}
                aria-label="Slide berikutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-[#9B5CFF] text-white flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex gap-1.5">
                {lightboxItem.slides.map((_, sIdx) => (
                  <button
                    key={sIdx}
                    type="button"
                    onClick={() =>
                      setSlideMap((prev) => ({ ...prev, [lightboxItem.id]: sIdx }))
                    }
                    className={`h-2 rounded-full transition-all ${
                      sIdx === getSlideIdx(lightboxItem)
                        ? 'w-6 bg-[#00D4FF]'
                        : 'w-2 bg-[#9E9E9E]/45'
                    }`}
                  />
                ))}
              </div>
              {lightboxItem.instagramUrl && (
                <a
                  href={lightboxItem.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-white font-head font-semibold text-xs ${
                    lightboxItem.socialPlatform === 'website'
                      ? 'bg-gradient-to-r from-[#0EA5E9] to-[#00D4FF]'
                      : 'bg-gradient-to-r from-[#B87333] to-[#E87A2B]'
                  }`}
                >
                  {lightboxItem.socialPlatform === 'website'
                    ? 'Buka Website Live'
                    : lightboxItem.socialPlatform === 'youtube'
                      ? 'Buka di YouTube'
                      : 'Buka di Instagram'}{' '}
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
