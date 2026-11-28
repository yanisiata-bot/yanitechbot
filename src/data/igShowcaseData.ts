export type ShowcaseMediaType = 'video' | 'carousel';
export type ShowcaseCategory = 'reels' | 'ads' | 'rideretro' | 'writer' | 'carousel';

export interface IgShowcaseItem {
  id: string;
  type: ShowcaseMediaType;
  category: ShowcaseCategory;
  title: string;
  shortLabel: string;
  viewsLabel?: string;
  viewsCount?: number;
  badgeLabel?: string;
  typePillLabel?: string;
  handle: string;
  socialPlatform?: 'instagram' | 'youtube';
  instagramUrl?: string;
  instagramCtaLabel?: string;
  coverUrl: string;
  videoUrl?: string;
  slides?: string[];
  accent: 'copper' | 'violet' | 'neon';
}

export const IG_SHOWCASE_ITEMS: IgShowcaseItem[] = [
  // Flagship top-viewed Reel centered by default
  {
    id: 'vid-silica-gel',
    type: 'video',
    category: 'reels',
    title: 'Silica Gel si Penyelamat Jutaan Rupiah',
    shortLabel: 'Silica Gel',
    viewsLabel: '42,700 Views',
    viewsCount: 42700,
    typePillLabel: 'Reels',
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/reel/DYBbFTnvfUU/',
    coverUrl: './assets/showcase/web/vid-silica-cover.jpg',
    videoUrl: './assets/showcase/web/vid-silica.mp4',
    accent: 'copper',
  },
  // Commercial / Spec Ad 1: Car Ad
  {
    id: 'vid-ad-chery-j6',
    type: 'video',
    category: 'ads',
    title: 'Chery J6 IWD — Video Iklan Mobil Cinematic (Spec Ad)',
    shortLabel: 'Ads · Chery J6',
    badgeLabel: 'Iklan Mobil',
    typePillLabel: 'Commercial',
    handle: 'YaniTech · Spec Ad',
    coverUrl: './assets/showcase/web/vid-ad-chery-j6-cover.jpg',
    videoUrl: './assets/showcase/web/vid-ad-chery-j6.mp4',
    accent: 'copper',
  },
  // @rideretro Brand Intro
  {
    id: 'vid-rideretro-opening',
    type: 'video',
    category: 'rideretro',
    title: 'RideRetro Opening Scene — Bumper Intro Kanal Sejarah Mobil',
    shortLabel: 'RideRetro · Intro',
    badgeLabel: 'Brand Intro',
    typePillLabel: 'Opening',
    handle: '@RideRetro',
    socialPlatform: 'youtube',
    instagramUrl: 'https://www.youtube.com/@RideRetro',
    instagramCtaLabel: 'Lihat Channel YouTube @RideRetro',
    coverUrl: './assets/showcase/web/vid-rideretro-opening-cover.jpg',
    videoUrl: './assets/showcase/web/vid-rideretro-opening.mp4',
    accent: 'neon',
  },
  {
    id: 'vid-no-hp-masterkey',
    type: 'video',
    category: 'reels',
    title: 'Nomor HP lo adalah kunci brankas digital',
    shortLabel: 'No HP MasterKey',
    viewsLabel: '18,900 Views',
    viewsCount: 18900,
    typePillLabel: 'Reels',
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/reel/DYjlJsbvbIN/',
    coverUrl: './assets/showcase/web/vid-nohp-cover.jpg',
    videoUrl: './assets/showcase/web/vid-nohp.mp4',
    accent: 'violet',
  },
  {
    id: 'carousel-1-rem-panas',
    type: 'carousel',
    category: 'carousel',
    title: 'Nyawa Melayang di Turunan Tajam! (Rem Terlalu Panas)',
    shortLabel: 'Carousel · Rem Panas',
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/p/DaNLUccmPNQ/?img_index=1',
    coverUrl: './assets/showcase/web/carousel-1-1.jpg',
    slides: [
      './assets/showcase/web/carousel-1-1.jpg',
      './assets/showcase/web/carousel-1-2.jpg',
      './assets/showcase/web/carousel-1-3.jpg',
      './assets/showcase/web/carousel-1-4.jpg',
      './assets/showcase/web/carousel-1-5.jpg',
    ],
    accent: 'copper',
  },
  // Commercial / Spec Ad 2: Tech Product Ad
  {
    id: 'vid-ad-acer-swiftgo',
    type: 'video',
    category: 'ads',
    title: 'Acer Swift Go 14 AI — Video Iklan Produk Tech Vertical',
    shortLabel: 'Ads · Acer SwiftGo',
    badgeLabel: 'Tech Product Ad',
    typePillLabel: 'Commercial',
    handle: 'YaniTech · Spec Ad',
    coverUrl: './assets/showcase/web/vid-ad-acer-swiftgo-cover.jpg',
    videoUrl: './assets/showcase/web/vid-ad-acer-swiftgo.mp4',
    accent: 'violet',
  },
  // @rideretro Storytelling Series Ep. 4/6 (Toyota FJ80 — Last Real Land Cruiser)
  {
    id: 'vid-rideretro-fj80',
    type: 'video',
    category: 'rideretro',
    title: 'Toyota FJ80: Last Real Land Cruiser — Legenda 4×4 yang Mendefinisikan Satu Era (Ep. 4/6)',
    shortLabel: 'RideRetro · FJ80',
    badgeLabel: 'Sejarah · Ep. 4/6',
    typePillLabel: 'Storytelling',
    handle: '@RideRetro',
    socialPlatform: 'youtube',
    instagramUrl: 'https://www.youtube.com/@RideRetro',
    instagramCtaLabel: 'Lihat Seri Sejarah Mobil @RideRetro di YouTube',
    coverUrl: './assets/showcase/web/vid-rideretro-fj80-cover.jpg',
    videoUrl: './assets/showcase/web/vid-rideretro-fj80.mp4',
    accent: 'copper',
  },
  // @rideretro Storytelling Series Ep. 6/6 (Toyota's Forgotten Heavy Duty Land Cruisers)
  {
    id: 'vid-rideretro-lc6',
    type: 'video',
    category: 'rideretro',
    title: "Toyota's Forgotten Land Cruisers! Monster 40 Tahun & Legenda Heavy Duty Baru (Ep. 6/6)",
    shortLabel: 'RideRetro · LC 6/6',
    badgeLabel: 'Sejarah · Ep. 6/6',
    typePillLabel: 'Storytelling',
    handle: '@RideRetro',
    socialPlatform: 'youtube',
    instagramUrl: 'https://www.youtube.com/@RideRetro',
    instagramCtaLabel: 'Lihat Seri Sejarah Mobil @RideRetro di YouTube',
    coverUrl: './assets/showcase/web/vid-rideretro-lc6-cover.jpg',
    videoUrl: './assets/showcase/web/vid-rideretro-lc6.mp4',
    accent: 'violet',
  },
  // @yanisiatawriter Sci-Fi & Future Storytelling 1
  {
    id: 'vid-writer-2028',
    type: 'video',
    category: 'writer',
    title: 'A Day in the Life (in 2028) — Short Storytelling Masa Depan AI',
    shortLabel: 'Story · Life in 2028',
    badgeLabel: 'Sci-Fi Story',
    typePillLabel: 'Storytelling',
    handle: '@yanisiatawriter',
    coverUrl: './assets/showcase/web/vid-writer-2028-cover.jpg',
    videoUrl: './assets/showcase/web/vid-writer-2028.mp4',
    accent: 'neon',
  },
  // @yanisiatawriter Sci-Fi & Future Storytelling 2
  {
    id: 'vid-writer-startrek',
    type: 'video',
    category: 'writer',
    title: "Star Trek's Future is in Your Pocket — Ketika Sci-Fi Jadi Teknologi Harian",
    shortLabel: 'Story · Star Trek',
    badgeLabel: 'Future Tech Story',
    typePillLabel: 'Storytelling',
    handle: '@yanisiatawriter',
    coverUrl: './assets/showcase/web/vid-writer-startrek-cover.jpg',
    videoUrl: './assets/showcase/web/vid-writer-startrek.mp4',
    accent: 'violet',
  },
  {
    id: 'vid-erev',
    type: 'video',
    category: 'reels',
    title: 'Isi bensin tapi mesinnya nggak nyambung ke roda? Buat apa?!',
    shortLabel: 'Teknologi E-REV',
    viewsLabel: '9,718 Views',
    viewsCount: 9718,
    typePillLabel: 'Reels',
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/reel/DZNPuQ6PNRE/',
    coverUrl: './assets/showcase/web/vid-erev-cover.jpg',
    videoUrl: './assets/showcase/web/vid-erev.mp4',
    accent: 'neon',
  },
  {
    id: 'vid-ev-macet',
    type: 'video',
    category: 'reels',
    title: 'Macet Total = Bakar Uang? Logika EV ini bikin Rupiah nggak nguap sia-sia',
    shortLabel: 'Logika EV Macet',
    viewsLabel: '9,447 Views',
    viewsCount: 9447,
    typePillLabel: 'Reels',
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/reel/DYERKWEvJuU/',
    coverUrl: './assets/showcase/web/vid-ev-macet-cover.jpg',
    videoUrl: './assets/showcase/web/vid-ev-macet.mp4',
    accent: 'neon',
  },
  {
    id: 'carousel-2-matiin-ac',
    type: 'carousel',
    category: 'carousel',
    title: 'Matiin AC pas Nyalip? Fakta atau Mitos?',
    shortLabel: 'Carousel · Matiin AC',
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/p/DaNQSpXmO1X/?img_index=1',
    coverUrl: './assets/showcase/web/carousel-2-1.jpg?v=2',
    slides: [
      './assets/showcase/web/carousel-2-1.jpg?v=2',
      './assets/showcase/web/carousel-2-2.jpg?v=2',
      './assets/showcase/web/carousel-2-3.jpg?v=2',
      './assets/showcase/web/carousel-2-4.jpg?v=2',
      './assets/showcase/web/carousel-2-5.jpg?v=2',
      './assets/showcase/web/carousel-2-6.jpg?v=2',
    ],
    accent: 'violet',
  },
  {
    id: 'carousel-3-dipoles-inc',
    type: 'carousel',
    category: 'carousel',
    title: 'Dipoles.inc — Satu Workshop Untuk Semua Kendaraanmu (Carousel Promo Auto Detailing)',
    shortLabel: 'Carousel · Dipoles.inc',
    handle: 'Dipoles.inc · Promo',
    coverUrl: './assets/showcase/web/carousel-3-1.jpg',
    slides: [
      './assets/showcase/web/carousel-3-1.jpg',
      './assets/showcase/web/carousel-3-2.jpg',
      './assets/showcase/web/carousel-3-3.jpg',
      './assets/showcase/web/carousel-3-4.jpg',
      './assets/showcase/web/carousel-3-5.jpg',
    ],
    accent: 'copper',
  },
  {
    id: 'vid-ai-notetaker',
    type: 'video',
    category: 'reels',
    title: 'Meeting berjam-jam tapi nggak ada hasil? (AI Notetaker)',
    shortLabel: 'AI Notetaker',
    viewsLabel: '3,044 Views',
    viewsCount: 3044,
    typePillLabel: 'Reels',
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/reel/DY7UpcBPvyV/',
    coverUrl: './assets/showcase/web/vid-notetaker-cover.jpg',
    videoUrl: './assets/showcase/web/vid-notetaker.mp4',
    accent: 'violet',
  },
  {
    id: 'vid-ev-ban',
    type: 'video',
    category: 'reels',
    title: 'Punya mobil listrik hemat segala, tapi siap-siap boncos ganti ban!',
    shortLabel: 'EV Makan Ban',
    viewsLabel: '1,980 Views',
    viewsCount: 1980,
    typePillLabel: 'Reels',
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/reel/DZBqzdjP2VQ/',
    coverUrl: './assets/showcase/web/vid-ev-ban-cover.jpg',
    videoUrl: './assets/showcase/web/vid-ev-ban.mp4',
    accent: 'copper',
  },
];

export const TOTAL_SAMPLE_VIEWS = IG_SHOWCASE_ITEMS.reduce(
  (sum, item) => sum + (item.viewsCount || 0),
  0
);
