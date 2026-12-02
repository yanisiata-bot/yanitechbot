import React, { useEffect, useMemo, useRef } from 'react';

type DoodleKind =
  | 'sparkle'
  | 'cpu'
  | 'code'
  | 'bot'
  | 'zap'
  | 'wifi'
  | 'cloud'
  | 'terminal'
  | 'phone'
  | 'video'
  | 'rocket'
  | 'circuit'
  | 'chat'
  | 'gear'
  | 'globe'
  | 'database'
  | 'car'
  | 'plane'
  | 'starwars'
  | 'startrek'
  | 'cake'
  | 'drumstick'
  | 'bread'
  | 'like'
  | 'thumbsUp';

type StarTone = 'cyan' | 'violet' | 'amber' | 'silver';

interface DoodleStar {
  id: number;
  kind: DoodleKind;
  x: number; // viewport % (0..100)
  y: number; // viewport % (0..100)
  size: number; // px (15..23)
  rotate: number; // deg
  baseOpacity: number; // 0.26..0.42
  twinkleDuration: number; // seconds
  twinkleDelay: number; // seconds
  tone: StarTone;
  hideOnMobile: boolean;
}

interface MicroStar {
  id: number;
  x: number;
  y: number;
  size: number;
  baseOpacity: number;
  twinkleDuration: number;
  twinkleDelay: number;
  tone: StarTone;
  isCross: boolean;
  hideOnMobile: boolean;
}

const DOODLE_KINDS: DoodleKind[] = [
  'sparkle',
  'cpu',
  'code',
  'bot',
  'zap',
  'wifi',
  'cloud',
  'terminal',
  'phone',
  'video',
  'rocket',
  'circuit',
  'chat',
  'gear',
  'globe',
  'database',
  'car',
  'plane',
  'starwars',
  'startrek',
  'cake',
  'drumstick',
  'bread',
  'like',
  'thumbsUp',
];

const TONES: StarTone[] = ['cyan', 'violet', 'silver', 'amber', 'cyan', 'silver'];

const TONE_COLORS: Record<
  StarTone,
  { stroke: string; glow: string; core: string }
> = {
  cyan: {
    stroke: '#7CEBFF',
    glow: 'rgba(0, 212, 255, 0.95)',
    core: '#E6FAFF',
  },
  violet: {
    stroke: '#D4B8FF',
    glow: 'rgba(155, 92, 255, 0.95)',
    core: '#F3EBFF',
  },
  amber: {
    stroke: '#FFD09E',
    glow: 'rgba(232, 122, 43, 0.92)',
    core: '#FFF3E4',
  },
  silver: {
    stroke: '#E2E8F0',
    glow: 'rgba(226, 232, 240, 0.95)',
    core: '#FFFFFF',
  },
};

/** Deterministic PRNG (Mulberry32) so starfield layout stays consistent across renders */
function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateDoodleStars(): DoodleStar[] {
  const rand = createRng(20261202);
  const cols = 9;
  const rows = 7;

  // Balanced shuffled deck so every single icon type (tech + custom fun doodles) appears 2-3 times
  const deck: DoodleKind[] = [];
  for (let pass = 0; pass < 3; pass++) {
    const batch = [...DOODLE_KINDS];
    for (let i = batch.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [batch[i], batch[j]] = [batch[j], batch[i]];
    }
    deck.push(...batch);
  }

  const stars: DoodleStar[] = [];
  let idx = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Skip a few cells slightly for a more organic starry cluster feel
      if (rand() < 0.07) continue;

      const cellW = 100 / cols;
      const cellH = 100 / rows;
      const x = Math.min(97, Math.max(3, c * cellW + (0.14 + rand() * 0.72) * cellW));
      const y = Math.min(97, Math.max(3, r * cellH + (0.14 + rand() * 0.72) * cellH));

      const baseSize = 15 + rand() * 8; // 15px - 23px
      const isFeaturedLarger = rand() < 0.38;
      const size = Math.round(isFeaturedLarger ? baseSize * 1.2 : baseSize); // featured icons ~20% bigger (up to ~28px)

      stars.push({
        id: idx,
        kind: deck[idx % deck.length],
        x: Number(x.toFixed(2)),
        y: Number(y.toFixed(2)),
        size,
        rotate: Math.round(-22 + rand() * 44),
        baseOpacity: Number((0.26 + rand() * 0.16).toFixed(2)),
        twinkleDuration: Number((4.2 + rand() * 5.2).toFixed(2)),
        twinkleDelay: Number((rand() * 6).toFixed(2)),
        tone: TONES[Math.floor(rand() * TONES.length)],
        hideOnMobile: idx % 4 === 1,
      });
      idx++;
    }
  }

  return stars;
}

function generateMicroStars(): MicroStar[] {
  const rand = createRng(99173);
  const dots: MicroStar[] = [];

  for (let i = 0; i < 54; i++) {
    dots.push({
      id: i,
      x: Number((2 + rand() * 96).toFixed(2)),
      y: Number((2 + rand() * 96).toFixed(2)),
      size: i % 4 === 0 ? 6 : Number((2.2 + rand() * 2.4).toFixed(1)),
      baseOpacity: Number((0.28 + rand() * 0.24).toFixed(2)),
      twinkleDuration: Number((3.4 + rand() * 5.6).toFixed(2)),
      twinkleDelay: Number((rand() * 5.5).toFixed(2)),
      tone: TONES[Math.floor(rand() * TONES.length)],
      isCross: i % 4 === 0,
      hideOnMobile: i % 3 === 0,
    });
  }

  return dots;
}

const DoodleGlyph: React.FC<{ kind: DoodleKind }> = ({ kind }) => {
  switch (kind) {
    case 'sparkle':
      return (
        <path d="M12 2.5L14.2 9.8L21.5 12L14.2 14.2L12 21.5L9.8 14.2L2.5 12L9.8 9.8Z" />
      );
    case 'cpu':
      return (
        <>
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <rect x="10.2" y="10.2" width="3.6" height="3.6" rx="0.6" />
          <path d="M9.5 4v3M14.5 4v3M9.5 17v3M14.5 17v3M4 9.5h3M4 14.5h3M17 9.5h3M17 14.5h3" />
        </>
      );
    case 'code':
      return (
        <>
          <path d="M8.5 7.5L4 12l4.5 4.5" />
          <path d="M15.5 7.5L20 12l-4.5 4.5" />
          <path d="M13.5 5.5l-3 13" />
        </>
      );
    case 'bot':
      return (
        <>
          <path d="M12 3.5v3" />
          <circle cx="12" cy="3" r="0.9" />
          <rect x="5" y="7" width="14" height="11" rx="3.2" />
          <circle cx="9.5" cy="12" r="1" />
          <circle cx="14.5" cy="12" r="1" />
          <path d="M9.5 15.2c1.2.8 3.8.8 5 0" />
        </>
      );
    case 'zap':
      return <path d="M13.2 3L5.5 13h5.6l-1.3 8L18.5 11h-5.6L13.2 3z" />;
    case 'wifi':
      return (
        <>
          <path d="M4.5 9.5a11 11 0 0 1 15 0" />
          <path d="M7.5 13a6.8 6.8 0 0 1 9 0" />
          <path d="M10.4 16.2a2.6 2.6 0 0 1 3.2 0" />
          <circle cx="12" cy="19" r="0.9" />
        </>
      );
    case 'cloud':
      return (
        <path d="M7.5 18h9.2a3.8 3.8 0 0 0 .7-7.5A5.4 5.4 0 0 0 6.8 9.2 3.7 3.7 0 0 0 7.5 18Z" />
      );
    case 'terminal':
      return (
        <>
          <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
          <path d="M7.5 9.5L10.5 12l-3 2.5" />
          <path d="M12.5 14.5h4" />
        </>
      );
    case 'phone':
      return (
        <>
          <rect x="7" y="3.5" width="10" height="17" rx="2.2" />
          <path d="M10.5 6h3" />
          <circle cx="12" cy="17.5" r="0.7" />
        </>
      );
    case 'video':
      return (
        <>
          <rect x="3.5" y="6.5" width="12.5" height="11" rx="2.2" />
          <path d="M16 10l4.5-2.5v9L16 14" />
          <path d="M8.8 10.2l3 1.8-3 1.8v-3.6z" />
        </>
      );
    case 'rocket':
      return (
        <>
          <path d="M14.5 4.5c2.6-.5 4.8-.3 5 .0.3.3.5 2.4 0 5-1 4.2-4.4 7.6-8.6 8.6l-3.9-3.9c1-4.2 4.4-7.6 7.5-9.7z" />
          <path d="M7 14.2L4.5 16l1.5 2.5L8.5 19.5 10.8 17" />
          <circle cx="14.5" cy="9.5" r="1.2" />
        </>
      );
    case 'circuit':
      return (
        <>
          <circle cx="6" cy="6.5" r="2" />
          <circle cx="18" cy="7.5" r="2" />
          <circle cx="12" cy="18" r="2" />
          <path d="M7.8 7.6L11 16.2M16.2 8.7L13 16.2M8 6.8l8 .6" />
        </>
      );
    case 'chat':
      return (
        <>
          <path d="M5 6.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4.2 3v-3H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z" />
          <circle cx="9" cy="12" r="0.7" />
          <circle cx="12" cy="12" r="0.7" />
          <circle cx="15" cy="12" r="0.7" />
        </>
      );
    case 'gear':
      return (
        <>
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18" />
        </>
      );
    case 'globe':
      return (
        <>
          <circle cx="12" cy="12" r="8" />
          <ellipse cx="12" cy="12" rx="3.8" ry="8" />
          <path d="M4.5 9.5h15M4.5 14.5h15" />
        </>
      );
    case 'database':
      return (
        <>
          <ellipse cx="12" cy="6.5" rx="6.5" ry="2.5" />
          <path d="M5.5 6.5v11c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-11" />
          <path d="M5.5 12c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5" />
        </>
      );
    case 'car':
      return (
        <>
          <path d="M3.5 14.5h17v-2a2 2 0 0 0-1.4-1.9l-2.2-.7-1.9-2.5a2 2 0 0 0-1.6-.8H9.2a2 2 0 0 0-1.6.9l-1.8 2.4-1.3.4a1.6 1.6 0 0 0-1 1.5v2.7z" />
          <path d="M7.2 10h9.4" />
          <circle cx="7.5" cy="16.2" r="1.8" />
          <circle cx="16.5" cy="16.2" r="1.8" />
        </>
      );
    case 'plane':
      return (
        <path d="M21 15v-2l-7-4V4.5a1.5 1.5 0 0 0-3 0V9l-7 4v2l7-2v4.5l-2.5 1.8V21l4-1.2L16.5 21v-1.7L14 17.5V13l7 2z" />
      );
    case 'starwars':
      // Iconic TIE Fighter silhouette
      return (
        <>
          <circle cx="12" cy="12" r="3.1" />
          <circle cx="12" cy="12" r="1" />
          <path d="M6.5 12H8.9M15.1 12h2.4" />
          <path d="M6.5 4.2L3.8 8.3v7.4l2.7 4.1V4.2z" />
          <path d="M17.5 4.2l2.7 4.1v7.4l-2.7 4.1V4.2z" />
        </>
      );
    case 'startrek':
      // Iconic USS Enterprise top-down silhouette
      return (
        <>
          <circle cx="12" cy="7.5" r="4.5" />
          <circle cx="12" cy="7.5" r="1" />
          <path d="M12 12v5.6" />
          <path d="M12 15.8L6.5 14.2M12 15.8l5.5-1.6" />
          <path d="M6.5 11.4v9.2M17.5 11.4v9.2" />
        </>
      );
    case 'cake':
      return (
        <>
          <path d="M12 3.4c.8 1 .8 2 0 2.7-.8-.7-.8-1.7 0-2.7z" />
          <path d="M12 6.5V9.5" />
          <rect x="4.5" y="9.5" width="15" height="9.5" rx="2" />
          <path d="M4.5 13.8c1.5 1.1 3 1.1 4.5 0s3-1.1 4.5 0 3 1.1 4.5 0 1.5-.4 1.5-.4" />
          <path d="M3 19h18" />
        </>
      );
    case 'drumstick':
      return (
        <>
          <path d="M11.2 12.8c-1.4-1.4-1.3-4.3.7-6.3 2.1-2.1 5.2-2.2 6.9-.5s1.6 4.8-.5 6.9c-2 2-4.9 2.1-6.3.7z" />
          <path d="M11 13l-4.2 4.2" />
          <circle cx="5.4" cy="17" r="1.4" />
          <circle cx="7.2" cy="18.8" r="1.4" />
          <path d="M14.8 7.5a2 2 0 0 1 2.2 2" />
        </>
      );
    case 'bread':
      return (
        <>
          <path d="M6.5 11.4C4.6 11.1 3.8 9.2 4.5 7.4 5.2 5.6 7.4 4.8 12 4.8s6.8.8 7.5 2.6c.7 1.8-.1 3.7-2 4V18a1.8 1.8 0 0 1-1.8 1.8H8.3A1.8 1.8 0 0 1 6.5 18v-6.6z" />
          <rect x="10.2" y="11.2" width="3.6" height="3.2" rx="0.6" />
        </>
      );
    case 'like':
      return (
        <path d="M12 20.2s-7.2-4.6-8.6-8.7C2.3 8.3 4.3 5.2 7.5 5.2c1.9 0 3.5 1 4.5 2.5 1-1.5 2.6-2.5 4.5-2.5 3.2 0 5.2 3.1 4.1 6.3-1.4 4.1-8.6 8.7-8.6 8.7z" />
      );
    case 'thumbsUp':
      return (
        <>
          <path d="M7 11v8.5H4.5a1 1 0 0 1-1-1V12a1 1 0 0 1 1-1H7z" />
          <path d="M7 11l3.2-6.2a1.7 1.7 0 0 1 3.1.9L12.6 10h5.2a2 2 0 0 1 1.9 2.5l-1.3 5.2a2 2 0 0 1-1.9 1.5H7" />
        </>
      );
  }
};

export const TechDoodleStarfield: React.FC = () => {
  const doodleStars = useMemo(() => generateDoodleStars(), []);
  const microStars = useMemo(() => generateMicroStars(), []);

  const doodleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flareRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const microRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cursorAuraRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const doodleIntensities = new Float32Array(doodleStars.length);
    const microIntensities = new Float32Array(microStars.length);

    let mouseX = -9999;
    let mouseY = -9999;
    let pointerInView = false;
    let auraOpacity = 0;
    let rafId: number | null = null;

    const DOODLE_RADIUS = 225;
    const MICRO_RADIUS = 175;
    const LERP_IN = 0.22;
    const LERP_OUT = 0.1;
    const CARD_SELECTOR = '[data-yt-card], main article, main aside, [role="dialog"]';

    let cardRects: { left: number; right: number; top: number; bottom: number }[] = [];
    let lastRectScan = 0;

    const refreshCardRects = (force = false) => {
      const now = performance.now();
      if (!force && now - lastRectScan < 100) return;
      lastRectScan = now;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const nodes = document.querySelectorAll(CARD_SELECTOR);
      const next: { left: number; right: number; top: number; bottom: number }[] = [];
      for (let i = 0; i < nodes.length; i++) {
        const r = nodes[i].getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        if (r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) continue;
        next.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom });
      }
      cardRects = next;
    };

    const isInsideAnyCard = (x: number, y: number): boolean => {
      for (let i = 0; i < cardRects.length; i++) {
        const r = cardRects[i];
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
          return true;
        }
      }
      return false;
    };

    const tick = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      refreshCardRects();
      let stillAnimating = false;

      // Soft starlight lantern aura following cursor (fades out when cursor is inside a card)
      const cursorInCard = pointerInView && isInsideAnyCard(mouseX, mouseY);
      const targetAura = pointerInView && !cursorInCard ? 1 : 0;
      auraOpacity += (targetAura - auraOpacity) * 0.14;
      if (Math.abs(targetAura - auraOpacity) > 0.005) stillAnimating = true;
      if (cursorAuraRef.current) {
        cursorAuraRef.current.style.opacity = auraOpacity.toFixed(3);
        if (pointerInView) {
          cursorAuraRef.current.style.transform = `translate3d(${mouseX - 180}px, ${mouseY - 180}px, 0)`;
        }
      }

      // Update tech doodle stars
      for (let i = 0; i < doodleStars.length; i++) {
        const star = doodleStars[i];
        const el = doodleRefs.current[i];
        if (!el) continue;

        let target = 0;
        if (pointerInView) {
          const sx = (star.x / 100) * vw;
          const sy = (star.y / 100) * vh;
          // Icons inside cards remain visible through the glass surface, but never glow/flare
          if (!isInsideAnyCard(sx, sy)) {
            const dist = Math.hypot(mouseX - sx, mouseY - sy);
            if (dist < DOODLE_RADIUS) {
              const norm = 1 - dist / DOODLE_RADIUS;
              target = norm * norm;
            }
          }
        }

        const prev = doodleIntensities[i];
        const next = prev + (target - prev) * (target > prev ? LERP_IN : LERP_OUT);
        doodleIntensities[i] = next < 0.003 && target === 0 ? 0 : next;

        if (Math.abs(target - next) > 0.004 || doodleIntensities[i] > 0.003) {
          stillAnimating = true;
        }

        const glow = doodleIntensities[i];
        const tone = TONE_COLORS[star.tone];

        if (glow > 0.003) {
          const scale = prefersReduced ? 1 + glow * 0.12 : 1 + glow * 0.48;
          const rot = prefersReduced ? star.rotate : star.rotate + glow * 12;
          const opacity = Math.min(1, star.baseOpacity + glow * (1 - star.baseOpacity) * 1.15);
          const blurSmall = (2 + glow * 5).toFixed(1);
          const blurWide = (8 + glow * 16).toFixed(1);

          el.style.animation = 'none';
          el.style.opacity = opacity.toFixed(3);
          el.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`;
          el.style.color = glow > 0.45 ? tone.core : tone.stroke;
          el.style.filter = `drop-shadow(0 0 ${blurSmall}px #ffffff) drop-shadow(0 0 ${blurWide}px ${tone.glow})`;

          const flare = flareRefs.current[i];
          if (flare) {
            flare.style.opacity = Math.min(1, glow * 1.25).toFixed(3);
            flare.style.transform = `translate(-50%, -50%) scale(${(0.55 + glow * 1.2).toFixed(3)})`;
          }
        } else {
          // Restore idle twinkling CSS state
          el.style.animation = '';
          el.style.opacity = '';
          el.style.transform = `translate(-50%, -50%) rotate(${star.rotate}deg)`;
          el.style.color = '';
          el.style.filter = '';
          const flare = flareRefs.current[i];
          if (flare) {
            flare.style.opacity = '0';
            flare.style.transform = 'translate(-50%, -50%) scale(0.4)';
          }
        }
      }

      // Update micro star dots
      for (let i = 0; i < microStars.length; i++) {
        const dot = microStars[i];
        const el = microRefs.current[i];
        if (!el) continue;

        let target = 0;
        if (pointerInView) {
          const sx = (dot.x / 100) * vw;
          const sy = (dot.y / 100) * vh;
          if (!isInsideAnyCard(sx, sy)) {
            const dist = Math.hypot(mouseX - sx, mouseY - sy);
            if (dist < MICRO_RADIUS) {
              const norm = 1 - dist / MICRO_RADIUS;
              target = norm * norm;
            }
          }
        }

        const prev = microIntensities[i];
        const next = prev + (target - prev) * (target > prev ? LERP_IN : LERP_OUT);
        microIntensities[i] = next < 0.003 && target === 0 ? 0 : next;

        if (Math.abs(target - next) > 0.004 || microIntensities[i] > 0.003) {
          stillAnimating = true;
        }

        const glow = microIntensities[i];
        const tone = TONE_COLORS[dot.tone];

        if (glow > 0.003) {
          const scale = prefersReduced ? 1 + glow * 0.2 : 1 + glow * 1.45;
          el.style.animation = 'none';
          el.style.opacity = Math.min(1, dot.baseOpacity + glow * 0.9).toFixed(3);
          el.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
          el.style.boxShadow = `0 0 ${(4 + glow * 10).toFixed(1)}px #fff, 0 0 ${(10 + glow * 18).toFixed(1)}px ${tone.glow}`;
        } else {
          el.style.animation = '';
          el.style.opacity = '';
          el.style.transform = 'translate(-50%, -50%)';
          el.style.boxShadow = '';
        }
      }

      if (stillAnimating) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      pointerInView = true;
      scheduleTick();
    };

    const handlePointerLeave = () => {
      pointerInView = false;
      scheduleTick();
    };

    const handleViewportShift = () => {
      refreshCardRects(true);
      if (pointerInView) scheduleTick();
    };

    refreshCardRects(true);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleViewportShift, { passive: true });
    window.addEventListener('resize', handleViewportShift, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleViewportShift);
      window.removeEventListener('resize', handleViewportShift);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [doodleStars, microStars]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none fixed inset-0 z-[1] overflow-hidden"
    >
      {/* Subtle Starlight Cursor Lantern Aura */}
      <div
        ref={cursorAuraRef}
        className="absolute top-0 left-0 w-[360px] h-[360px] rounded-full opacity-0 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 212, 255, 0.09) 0%, rgba(155, 92, 255, 0.05) 38%, rgba(10, 17, 40, 0) 72%)',
        }}
      />

      {/* Micro Star Dots & Glints */}
      {microStars.map((dot, idx) => {
        const tone = TONE_COLORS[dot.tone];
        return (
          <span
            key={`ms-${dot.id}`}
            ref={(el) => {
              microRefs.current[idx] = el;
            }}
            className={`absolute yt-star-twinkle will-change-transform ${
              dot.hideOnMobile ? 'hidden sm:block' : 'block'
            } ${dot.isCross ? 'yt-micro-cross' : 'rounded-full'}`}
            style={
              {
                left: `${dot.x}%`,
                top: `${dot.y}%`,
                width: `${dot.size}px`,
                height: `${dot.size}px`,
                backgroundColor: dot.isCross ? 'transparent' : tone.stroke,
                color: tone.stroke,
                '--star-base-opacity': dot.baseOpacity,
                '--twinkle-dur': `${dot.twinkleDuration}s`,
                '--twinkle-delay': `${dot.twinkleDelay}s`,
                transform: 'translate(-50%, -50%)',
              } as React.CSSProperties
            }
          />
        );
      })}

      {/* Scattered Small Technology Doodle Icons */}
      {doodleStars.map((star, idx) => {
        const tone = TONE_COLORS[star.tone];
        return (
          <div
            key={`ds-${star.id}`}
            ref={(el) => {
              doodleRefs.current[idx] = el;
            }}
            className={`absolute yt-star-twinkle will-change-transform ${
              star.hideOnMobile ? 'hidden sm:flex' : 'flex'
            } items-center justify-center`}
            style={
              {
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                color: tone.stroke,
                '--star-base-opacity': star.baseOpacity,
                '--twinkle-dur': `${star.twinkleDuration}s`,
                '--twinkle-delay': `${star.twinkleDelay}s`,
                transform: `translate(-50%, -50%) rotate(${star.rotate}deg)`,
              } as React.CSSProperties
            }
          >
            {/* Starburst halo that blooms when mouse approaches */}
            <span
              ref={(el) => {
                flareRefs.current[idx] = el;
              }}
              className="yt-star-flare"
              style={
                {
                  '--flare-color': tone.glow,
                } as React.CSSProperties
              }
            />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="relative w-full h-full"
            >
              <DoodleGlyph kind={star.kind} />
            </svg>
          </div>
        );
      })}
    </div>
  );
};
