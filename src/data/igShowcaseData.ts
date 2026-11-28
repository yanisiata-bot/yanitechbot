export type ShowcaseMediaType = 'video' | 'carousel';

export interface IgShowcaseItem {
  id: string;
  type: ShowcaseMediaType;
  title: string;
  shortLabel: string;
  viewsLabel?: string;
  viewsCount?: number;
  handle: string;
  instagramUrl: string;
  coverUrl: string;
  videoUrl?: string;
  slides?: string[];
  accent: 'copper' | 'violet' | 'neon';
}

export const IG_SHOWCASE_ITEMS: IgShowcaseItem[] = [
  // Top-viewed Reels sorted highest views first (Silica Gel 42.7K centered by default!)
  {
    id: 'vid-silica-gel',
    type: 'video',
    title: 'Silica Gel si Penyelamat Jutaan Rupiah',
    shortLabel: 'Silica Gel',
    viewsLabel: '42,700 Views',
    viewsCount: 42700,
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/reel/DYBbFTnvfUU/',
    coverUrl: './assets/showcase/web/vid-silica-cover.jpg',
    videoUrl: './assets/showcase/videos/202604%20Silica%20Gel/202604%20Silica%20Gel.mp4',
    accent: 'copper',
  },
  {
    id: 'vid-no-hp-masterkey',
    type: 'video',
    title: 'Nomor HP lo adalah kunci brankas digital',
    shortLabel: 'No HP MasterKey',
    viewsLabel: '18,900 Views',
    viewsCount: 18900,
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/reel/DYjlJsbvbIN/',
    coverUrl: './assets/showcase/web/vid-nohp-cover.jpg',
    videoUrl: './assets/showcase/videos/202605%20No%20HP%20Lo%20MasterKey/202605%20No%20HP%20Lo%20MasterKey.mp4',
    accent: 'violet',
  },
  {
    id: 'carousel-1-rem-panas',
    type: 'carousel',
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
  {
    id: 'vid-erev',
    type: 'video',
    title: 'Isi bensin tapi mesinnya nggak nyambung ke roda? Buat apa?!',
    shortLabel: 'Teknologi E-REV',
    viewsLabel: '9,718 Views',
    viewsCount: 9718,
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/reel/DZNPuQ6PNRE/',
    coverUrl: './assets/showcase/web/vid-erev-cover.jpg',
    videoUrl: './assets/showcase/videos/202606%20Mobil%20Teknologi%20E-Rev/202606%20Mobil%20Teknologi%20E-Rev.mp4',
    accent: 'neon',
  },
  {
    id: 'vid-ev-macet',
    type: 'video',
    title: 'Macet Total = Bakar Uang? Logika EV ini bikin Rupiah nggak nguap sia-sia',
    shortLabel: 'Logika EV Macet',
    viewsLabel: '9,447 Views',
    viewsCount: 9447,
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/reel/DYERKWEvJuU/',
    coverUrl: './assets/showcase/web/vid-ev-macet-cover.jpg',
    videoUrl: './assets/showcase/videos/202604%20EV(1)/202604%20EV(1).mp4',
    accent: 'neon',
  },
  {
    id: 'carousel-2-matiin-ac',
    type: 'carousel',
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
    id: 'vid-ai-notetaker',
    type: 'video',
    title: 'Meeting berjam-jam tapi nggak ada hasil? (AI Notetaker)',
    shortLabel: 'AI Notetaker',
    viewsLabel: '3,044 Views',
    viewsCount: 3044,
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/reel/DY7UpcBPvyV/',
    coverUrl: './assets/showcase/web/vid-notetaker-cover.jpg',
    videoUrl: './assets/showcase/videos/202605%20AI%20Notetaker/202605%20AI%20Notetaker.mp4',
    accent: 'violet',
  },
  {
    id: 'vid-ev-ban',
    type: 'video',
    title: 'Punya mobil listrik hemat segala, tapi siap-siap boncos ganti ban!',
    shortLabel: 'EV Makan Ban',
    viewsLabel: '1,980 Views',
    viewsCount: 1980,
    handle: '@yanitech',
    instagramUrl: 'https://www.instagram.com/reel/DZBqzdjP2VQ/',
    coverUrl: './assets/showcase/web/vid-ev-ban-cover.jpg',
    videoUrl:
      './assets/showcase/videos/202606%20EV%20Hemat%20tapi%20Makan%20Ban%20Lo/202606%20EV%20Hemat%20tapi%20Makan%20Ban%20Lo.mp4',
    accent: 'copper',
  },
];

export const TOTAL_SAMPLE_VIEWS = IG_SHOWCASE_ITEMS.reduce(
  (sum, item) => sum + (item.viewsCount || 0),
  0
);
