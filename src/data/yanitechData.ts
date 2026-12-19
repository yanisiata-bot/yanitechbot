export type PillarId = 'content' | 'automation' | 'webapp';

export interface ServiceItem {
  id: string;
  pillar: PillarId;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  subModes?: { name: string; detail: string }[];
  startingPrice: string;
  turnaround: string;
  ctaPackageName: string;
  disclaimer?: string;
}

export interface PillarMeta {
  id: PillarId;
  number: string;
  label: string;
  shortLabel: string;
  tagline: string;
  summary: string;
}

export interface PricingPackage {
  id: string;
  tier: 'hemat' | 'growth';
  name: string;
  audience: string;
  priceLabel: string;
  priceNote: string;
  badge?: string;
  savings?: string;
  highlighted?: boolean;
  flagship?: boolean;
  turnaround: string;
  features: string[];
  disclaimer?: string;
  waMessage: string;
}

export type PortfolioCategory = 'Semua' | 'Web & App' | 'Bot & Calculator' | 'Konten & Video';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'Semua'>;
  typeBadge: string;
  clientTag: string;
  liveUrl?: string;
  summary: string;
  problem: string;
  solution: string[];
  metrics: { label: string; value: string }[];
  stackOrDeliverables: string[];
  visualType: 'pencilsline-web' | 'automotive-web' | 'catatpintar-ai' | 'omni-bot' | 'visual-ugc';
}

export const PILLARS: PillarMeta[] = [
  {
    id: 'content',
    number: '01',
    label: 'Content Studio & Storytelling',
    shortLabel: 'Content Studio',
    tagline: 'Konten yang bikin orang ngerasa dekat sama brand kamu, bukan cuma iklan lewat.',
    summary:
      'Mulai dari Image Set, Carousel edukasi yang sering di-save, Video Reels atau TikTok 9:16, UGC tanpa ribet syuting, sampai atur jadwal konten bulanan biar akun bisnismu tetap aktif dan gampang diingat.',
  },
  {
    id: 'automation',
    number: '02',
    label: 'Bot CS & Kalkulator Interaktif',
    shortLabel: 'Bot & Calculator',
    tagline: 'Chat cepat dibales 24 jam pakai bahasa yang tetap ramah, data prospek langsung rapi.',
    summary:
      'Setup Bot CS lewat jalur resmi pakai Telegram Bot (Unlimited) dan WhatsApp Cloud API Resmi (aman dari banned Meta, gratis 1.000 chat layanan per bulan). Data langsung masuk ke Google Sheets, plus bisa tambah kalkulator harga biar pembeli bebas hitung sendiri.',
  },
  {
    id: 'webapp',
    number: '03',
    label: 'Website & Aplikasi Praktis',
    shortLabel: 'Web & Apps',
    tagline: 'Halaman web yang enak dilihat di HP, bikin pembeli cepat paham lalu langsung order.',
    summary:
      'Bikin bio-link mini catalog, landing page promo, website bisnis (sudah termasuk deploy gratis di Vercel atau Netlify), sampai aplikasi simpel untuk Web, Android, dan iOS yang kepake buat kerja harian.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'image-set',
    pillar: 'content',
    code: '01.A',
    title: 'Image Set',
    subtitle: 'Foto dari HP diolah jadi konten feed & story yang rapi dan enak dilihat',
    description:
      'Pembeli biasanya langsung nilai kualitas produk dari foto pertamanya di feed. Foto HP yang awalnya biasa aja kita rapihin lighting, layout, dan warnanya biar punya ciri khas brand kamu sendiri.',
    highlights: [
      'Warna, font, dan gaya visual seragam biar brand gampang dikenali',
      'Siap upload buat IG Feed, Story, sampai etalase Marketplace',
      'Nggak perlu foto studio, cukup kirim foto jelas dari HP',
      'Sudah termasuk maksimal 2x revisi minor sampai kamu puas',
    ],
    startingPrice: 'Mulai Rp 300.000 / 10 gambar',
    turnaround: '2 sampai 3 Hari Kerja',
    ctaPackageName: '10 Image Polish / Image Set',
  },
  {
    id: 'carousel-set',
    pillar: 'content',
    code: '01.B',
    title: 'Carousel Set',
    subtitle: 'Slide cerita & edukasi yang bikin orang betah geser, save, terus share',
    description:
      'Orang sekarang gampang skip kalau langsung disodorin jualan. Poin materi dari kamu kita susun jadi slide yang ngalir: pembuka yang bikin penasaran, isi yang beneran nyambung sama masalah pembeli, dan ajakan order yang halus di slide akhir.',
    highlights: [
      'Alur cerita rapi dari hook di slide 1 sampai CTA halus di akhir',
      'Teks lega dan nyaman dibaca di layar HP',
      'Bisa pilih ukuran 4:5 (IG) atau 9:16 (TikTok Photo)',
      'Kamu cukup kirim poin teks dan foto mentah, sisanya kita yang rapihin',
    ],
    startingPrice: 'Mulai Rp 300.000 / 2 carousel',
    turnaround: '2 sampai 3 Hari Kerja',
    ctaPackageName: 'Carousel Express / Carousel Set',
  },
  {
    id: 'video-production',
    pillar: 'content',
    code: '01.C',
    title: 'Video Production (Satuan & Paket Set)',
    subtitle: 'Reels/TikTok 9:16 dan video 16:9 yang nggak bikin penonton kabur di 3 detik awal',
    description:
      'Editing dan produksi video pendek yang padat, nggak muter-muter, voiceover-nya natural, plus efek suara yang pas. Cocok buat narik perhatian orang baru biar kepo cek profil dan produk kamu.',
    highlights: [
      'Format vertikal 9:16 (30 sampai 60 detik) dan landscape 16:9',
      'Skrip to the point yang ngangkat masalah nyata target pembeli kamu',
      'Voiceover jernih plus BGM dan SFX yang klop sama karakter brand',
      'Bisa coba order satuan dulu atau ambil paket bulanan',
    ],
    startingPrice: 'Mulai Rp 350.000 / video',
    turnaround: '3 sampai 4 Hari Kerja',
    ctaPackageName: 'Video Production (9:16 / 16:9)',
  },
  {
    id: 'ugc-video',
    pillar: 'content',
    code: '01.D',
    title: 'UGC Video (Edit & AI Enhanced)',
    subtitle: 'Video gaya review santai yang kerasa jujur buat iklan maupun feed organik',
    description:
      'Calon pembeli zaman sekarang jauh lebih percaya video review yang terasa nyata dibanding iklan yang terlalu kaku. Kalau belum sempat syuting atau cari talent, kamu bisa pilih 2 cara ini:',
    subModes: [
      {
        name: 'UGC Express Edit',
        detail:
          'Kamu kirim rekaman mentah dari HP, terus kita potong dan poles jadi video review yang enak ditonton lengkap dengan subtitle dinamis dan SFX.',
      },
      {
        name: 'AI Virtual UGC & Product Showcase',
        detail:
          'Belum sempat rekam video? Cukup kirim foto produk aja. Kita buatkan video promosi pakai presenter AI yang natural atau animasi produk plus voiceover yang luwes.',
      },
    ],
    highlights: [
      'Jauh lebih hemat karena tanpa sewa studio dan talent mahal',
      'Alur cerita ngalir dari masalah, solusi produk, sampai ajakan beli',
      'Subtitle jelas supaya tetap kebaca walau ditonton tanpa suara',
      'Cocok buat paid ads di Meta/TikTok maupun konten organik',
    ],
    startingPrice: 'Rp 350.000 (Edit) / Rp 450.000 (AI UGC)',
    turnaround: '2 sampai 4 Hari Kerja',
    ctaPackageName: 'UGC Express Edit / AI Virtual UGC',
  },
  {
    id: 'content-management',
    pillar: 'content',
    code: '01.E',
    title: 'Management Konten',
    subtitle: 'Kalender konten, caption, dan jadwal upload rutin biar akunmu tetap hidup',
    description:
      'Pembeli lebih percaya sama brand yang kelihatan aktif tiap minggu, bukan yang cuma muncul pas lagi promo. Kita bantuin jaga ritme posting akunmu supaya kamu bisa fokus urus operasional dan produk.',
    highlights: [
      'Kalender konten bulanan sesuai jadwal promo dan momen penting',
      'Caption santai yang ngajak interaksi plus hashtag yang relevan',
      'Jadwal upload rutin buat IG, TikTok, dan Shorts',
      'Ngobrol evaluasi tiap bulan biar konten bulan berikutnya makin kena',
    ],
    startingPrice: 'Custom mulai Rp 1,5jt/bln · Retainer Rp 3,2jt/bln',
    turnaround: 'Siklus Bulanan',
    ctaPackageName: 'Content Growth Retainer & Management',
  },
  {
    id: 'omni-cs-bot',
    pillar: 'automation',
    code: '02.A',
    title: 'Sistem CS Terpadu (WhatsApp Cloud API & Telegram)',
    subtitle: 'Bales chat 24 jam lewat jalur resmi, data prospek otomatis masuk Google Sheets',
    description:
      'Sayang banget kalau orang udah minat jam 11 malam terus batal beli gara-gara chat nggak dibales. Bot CS resmi dari WA Cloud API dan Telegram langsung nyapa ramah dalam sedetik, catat data ke Sheets, dan oper ke admin kalau obrolannya butuh dijawab langsung sama tim kamu.',
    highlights: [
      'Pakai jalur resmi: WA Cloud API (gratis 1.000 chat layanan/bln) dan Telegram (Unlimited), jadi nomor aman dari banned',
      'Otomatis jawab pertanyaan harga, alamat, jam buka, dan katalog 24 jam',
      'Data prospek dan jadwal booking langsung tersimpan rapi di Google Sheets',
      'Bisa langsung oper ke admin manusia kapan aja biar pembeli tetap nyaman',
    ],
    startingPrice: 'Jasa Setup Rp 650rb (FAQ) / Rp 2,8jt (Omni CS)',
    turnaround: '3 sampai 7 Hari Kerja',
    ctaPackageName: 'Jasa Setup Bot CS (WA Cloud API / Telegram)',
    disclaimer:
      '*Ini murni biaya Jasa Setup (sekali bayar) dari YaniTech. Pakai Official API biar nomor aman dari blokir. Kuota WA di atas 1.000 chat/bln, token AI berbayar, atau VPS kustom ditanggung langsung lewat akun klien.',
  },
  {
    id: 'custom-calculator',
    pillar: 'automation',
    code: '02.B',
    title: 'Custom Interactive Calculator',
    subtitle: 'Biar calon pembeli bebas hitung estimasi harga sendiri tanpa sungkan',
    description:
      'Banyak orang sebenarnya tertarik beli tapi malu nanya harga karena takut dikejar-kejar CS. Dengan kalkulator interaktif di web, mereka bebas pilih paket dan lihat total biayanya langsung. Begitu cocok, sekali klik rinciannya langsung masuk ke WhatsApp admin.',
    highlights: [
      'Hitungan harga fleksibel: bisa slider, jumlah item, add-on, paket, sampai cicilan',
      'Total harga dan estimasi waktu kerja langsung update real time',
      'Sekali klik langsung kirim rincian pilihan ke WhatsApp admin',
      'Sudah termasuk deploy gratis di Vercel atau Netlify',
    ],
    startingPrice: 'Jasa Pengembangan Mulai Rp 650.000',
    turnaround: '3 sampai 5 Hari Kerja',
    ctaPackageName: 'Jasa Pengembangan Custom Interactive Calculator',
    disclaimer:
      '*Harga adalah Jasa Pengembangan (sekali bayar). Deploy free tier Vercel/Netlify sudah gratis. Kalau mau pakai domain kustom (.com/.id) atau hosting berbayar, ditanggung klien sesuai harga penyedia.',
  },
  {
    id: 'web-landing',
    pillar: 'webapp',
    code: '03.A',
    title: 'Website Bisnis & Conversion Landing Page',
    subtitle: 'Dari bio-link catalog sampai landing page yang enak dibuka di HP dan gampang order',
    description:
      'Website yang enteng dibuka di HP dan langsung ngejelasin kenapa produkmu layak dipilih. Tampilan rapi bikin calon pembeli makin yakin, tombol chatnya langsung nyambung, plus udah siap ditemuin lewat Google maupun pencarian AI.',
    highlights: [
      'Mobile friendly, loading cepat, dan tampilan rapi buat bangun kepercayaan',
      'Susunan teks fokus bantu pembeli ambil keputusan plus tombol WA langsung',
      'Sudah termasuk deploy gratis di free tier Vercel atau Netlify',
      'SEO dasar dan struktur data siap dibaca Google maupun AI search',
    ],
    startingPrice: 'Jasa Pengembangan Rp 500rb (Bio Link) / Rp 850rb (LP)',
    turnaround: '3 sampai 7 Hari Kerja',
    ctaPackageName: 'Jasa Pengembangan Website / Landing Page',
    disclaimer:
      '*Deploy di platform free tier (Vercel/Netlify) sudah termasuk gratis. Beli domain kustom (.com/.id) atau hosting berbayar ditanggung klien sesuai harga penyedia.',
  },
  {
    id: 'simple-apps',
    pillar: 'webapp',
    code: '03.B',
    title: 'Aplikasi Sederhana (WebApps, Android & iOS)',
    subtitle: 'Tools operasional harian, booking, dan aplikasi AI simpel buat tim kamu',
    description:
      'Nggak perlu bikin aplikasi kebanyakan fitur yang ujungnya malah ribet dipakai. Kita bikinkan aplikasi yang pas sama alur kerja harian bisnis kamu, bisa dibuka lewat browser (WebApp) maupun HP Android dan iOS.',
    highlights: [
      'Cocok buat catat transaksi, cek stok, kasir ringan, atau sistem booking',
      'Bisa tambahin fitur AI simpel biar kerjaan tim lebih cepat beres',
      'Mendukung WebApp (PWA), Android, dan iOS',
      'Termasuk panduan pemakaian dan dampingan awal sampai tim terbiasa',
    ],
    startingPrice: 'Jasa Pengembangan Mulai Rp 4.500.000',
    turnaround: '10 sampai 21 Hari Kerja',
    ctaPackageName: 'Jasa Pengembangan Aplikasi Sederhana (WebApp / Android / iOS)',
    disclaimer:
      '*Biaya pengembangan belum termasuk daftar akun developer (Google Play Console / Apple Developer Program), token API AI berbayar, atau sewa database/server besar kalau nanti diperlukan.',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  // TAB 1: PAKET HEMAT UMKM (300rb - 1jt)
  {
    id: 'carousel-express',
    tier: 'hemat',
    name: 'Carousel Express',
    audience: 'Buat kamu yang udah punya poin materi, tinggal dipoles biar enak dibaca dan sering di-save',
    priceLabel: 'Rp 300.000',
    priceNote: 'Jasa Produksi · 2 carousel',
    turnaround: '2 sampai 3 Hari Kerja',
    features: [
      '2 Carousel (maks. 5 slide per carousel)',
      'Foto, konsep, dan poin teks dari kamu',
      'Layout, font, dan alur cerita dirapihin siap upload',
      'Maks. 2x revisi minor sampai pas',
    ],
    waMessage:
      'Halo YaniTech, saya mau ambil *Carousel Express (Rp 300.000)*. Kirim bahannya lewat mana ya?',
  },
  {
    id: 'image-polish',
    tier: 'hemat',
    name: '10 Image Polish',
    audience: 'Cocok buat online shop, F&B, dan brand lokal yang mau foto HP-nya kelihatan lebih niat',
    priceLabel: 'Rp 300.000',
    priceNote: 'Jasa Produksi · 10 gambar',
    turnaround: '2 sampai 3 Hari Kerja',
    features: [
      'Edit dan poles 10 foto produk atau promo dari bahan HP kamu',
      'Gaya visual dan warna seragam biar feed langsung rapi',
      'Bonus 2 ukuran Story 9:16',
      'Maks. 2x revisi minor',
    ],
    waMessage:
      'Halo YaniTech, saya tertarik *10 Image Polish (Rp 300.000)*. Saya ada foto produk dari HP nih.',
  },
  {
    id: 'ugc-express',
    tier: 'hemat',
    name: 'Short Video / UGC Express Edit',
    audience: 'Udah punya rekaman mentah dari HP? Kita edit jadi video gaya review yang enak ditonton',
    priceLabel: 'Rp 350.000',
    priceNote: 'Jasa Produksi · 1 video (30 sampai 60 dtk)',
    turnaround: '2 sampai 3 Hari Kerja',
    features: [
      'Edit 1 video vertikal 9:16 (Reels/TikTok/Shorts)',
      'Diolah dari rekaman mentah HP kamu',
      'Alur pembuka, cerita, dan CTA plus subtitle dinamis',
      'Voiceover jernih dan efek suara (SFX)',
    ],
    waMessage:
      'Halo YaniTech, saya mau coba *Short Video / UGC Express Edit (Rp 350.000)*. Boleh kirim rekaman mentahnya?',
  },
  {
    id: 'ai-virtual-ugc',
    tier: 'hemat',
    name: 'AI Virtual UGC / Product Showcase',
    audience: 'Mau punya video promosi gaya review tapi nggak sempat syuting dan cari talent',
    priceLabel: 'Rp 450.000',
    priceNote: 'Jasa Produksi · 1 video (9:16)',
    badge: 'Paling Laris',
    turnaround: '2 sampai 4 Hari Kerja',
    features: [
      '1 video vertikal 9:16 pakai presenter AI natural atau animasi foto produk',
      'Naskah santai dan voiceover yang enak didengar',
      'Tanpa syuting, cukup kirim foto produk aja',
      'Siap dipakai buat iklan maupun konten feed harian',
    ],
    waMessage:
      'Halo YaniTech, tertarik nih sama *AI Virtual UGC / Product Showcase (Rp 450.000)*. Bisa ngobrol konsepnya?',
  },
  {
    id: 'biolink-catalog',
    tier: 'hemat',
    name: 'Bio-Link & Mini Catalog Page',
    audience: 'Biar link di bio IG nggak cuma daftar tombol biasa, tapi langsung nunjukin produk dan harga',
    priceLabel: 'Rp 500.000',
    priceNote: 'Jasa Pengembangan (Sekali Bayar)',
    turnaround: '2 sampai 3 Hari Kerja',
    features: [
      'Mini catalog 1 layar yang ringan dibuka di HP',
      'Daftar produk atau jasa, harga, dan info singkat brand kamu',
      'Tombol order langsung nyambung ke WhatsApp',
      'Sudah termasuk deploy gratis di Vercel atau Netlify',
    ],
    disclaimer:
      '*Deploy di platform free tier sudah gratis. Kalau mau pakai domain kustom (.com/.id) atau hosting berbayar, ditanggung klien sesuai harga penyedia.',
    waMessage:
      'Halo YaniTech, saya mau bikin *Bio-Link & Mini Catalog Page (Rp 500.000)* buat bio IG usaha saya.',
  },
  {
    id: 'combo-visual',
    tier: 'hemat',
    name: 'Combo Hemat Visual',
    audience: 'Stok konten feed 1 sampai 2 minggu langsung aman, tampil seragam, lebih hemat Rp 50rb',
    priceLabel: 'Rp 550.000',
    priceNote: 'Jasa Produksi · paket combo',
    savings: 'Hemat Rp 50rb',
    turnaround: '3 sampai 4 Hari Kerja',
    features: [
      '2 Carousel Express (maks. 5 slide per carousel)',
      '10 Image Polish plus bonus 2 Story 9:16',
      'Warna dan gaya visual feed seragam biar brand makin gampang diingat',
      'Maks. 2x revisi minor',
    ],
    waMessage:
      'Halo YaniTech, saya mau ambil *Combo Hemat Visual (Rp 550.000)* (2 Carousel + 10 Image Polish).',
  },
  {
    id: 'bot-faq-basic',
    tier: 'hemat',
    name: 'Bot Auto-Reply FAQ Dasar',
    audience: 'Capek balas pertanyaan yang sama tiap hari, apalagi pas lagi sibuk atau udah malam?',
    priceLabel: 'Rp 650.000',
    priceNote: 'Jasa Setup (Sekali Bayar)',
    turnaround: '3 sampai 4 Hari Kerja',
    features: [
      'Balas chat otomatis 24 jam lewat Telegram Bot atau WhatsApp Cloud API Resmi',
      'Gratis kuota 1.000 balasan pesan layanan/bln (WA Resmi) atau Unlimited (Telegram)',
      'Sampai 10 alur FAQ rapi (harga, alamat, jam buka, cara order)',
      'Panduan lengkap biar kamu bisa ubah jawabannya sendiri kapan aja',
    ],
    disclaimer:
      '*Pakai jalur resmi (Official API) biar nomor aman dari blokir. Biaya kuota pesan di atas 1.000 chat/bln (WA) atau server kustom ditanggung akun klien.',
    waMessage:
      'Halo YaniTech, saya mau *Jasa Setup Bot Auto-Reply FAQ Dasar (Rp 650.000)* via WA Cloud API Resmi / Telegram.',
  },
  {
    id: 'mini-calculator',
    tier: 'hemat',
    name: 'Custom Mini-Calculator',
    audience: 'Pas banget buat jasa, bengkel, kontraktor, dan F&B yang harganya variatif biar buyer bisa hitung sendiri',
    priceLabel: 'Rp 650.000',
    priceNote: 'Jasa Pengembangan (Sekali Bayar)',
    turnaround: '3 sampai 4 Hari Kerja',
    features: [
      '1 kalkulator simulasi harga atau paket interaktif',
      'Bisa dipasang di website atau dibagiin lewat link sendiri',
      'Estimasi keluar otomatis plus tombol kirim rincian ke WA',
      'Deploy gratis di Vercel atau Netlify',
    ],
    disclaimer:
      '*Harga adalah jasa pengembangan, belum termasuk beli domain kustom (.com/.id) atau hosting berbayar jika dibutuhkan.',
    waMessage:
      'Halo YaniTech, saya mau bikin *Custom Mini-Calculator (Rp 650.000)* biar calon buyer bisa hitung harga sendiri.',
  },
  {
    id: 'lp-kilat',
    tier: 'hemat',
    name: 'Landing Page Promo / Usaha Kilat',
    audience: 'Butuh website 1 halaman yang cepat jadi buat langsung terima pengunjung dari iklan atau sosmed',
    priceLabel: 'Rp 850rb s/d 1jt',
    priceNote: 'Jasa Pengembangan (Sekali Bayar · Bahan Klien)',
    badge: 'Best Value UMKM',
    highlighted: true,
    turnaround: '3 sampai 4 Hari Kerja',
    features: [
      'Website 1 halaman lengkap (Hero, Layanan, Galeri, Maps, tombol WA)',
      'Enak dibaca di HP dan langsung ngarahin pengunjung buat order',
      'Deploy gratis di Vercel atau Netlify plus SEO dasar',
      'Teks dan foto produk disiapkan dari kamu',
    ],
    disclaimer:
      '*Deploy free tier (Vercel/Netlify) sudah gratis. Beli domain kustom (.com/.id) atau hosting berbayar ditanggung klien sesuai harga penyedia.',
    waMessage:
      'Halo YaniTech, saya tertarik *Landing Page Promo / Usaha Kilat (Rp 850rb - Rp 1jt)*. Bisa diskusi dulu?',
  },

  // TAB 2: PAKET GROWTH & CUSTOM
  {
    id: 'content-retainer',
    tier: 'growth',
    name: 'Content Growth Retainer',
    audience: 'Buat brand yang mau rutin muncul tiap minggu biar makin akrab dan dipercaya audiens',
    priceLabel: 'Rp 3.200.000',
    priceNote: 'Jasa Produksi & Manajemen / bulan',
    turnaround: 'Siklus Bulanan',
    features: [
      '12 Image Set siap posting dengan gaya visual yang konsisten',
      '4 Carousel Set edukasi dan cerita yang layak di-save',
      '4 Video Pendek (9:16 Reels/TikTok/Shorts)',
      'Kalender konten, caption santai, dan jadwal upload beres semua',
    ],
    waMessage:
      'Halo YaniTech, saya mau tanya soal *Content Growth Retainer (Rp 3.200.000/bulan)* buat brand kami.',
  },
  {
    id: 'omni-cs-system',
    tier: 'growth',
    name: 'Omni-CS & Lead System',
    audience: 'Chat harian udah mulai ramai di WA dan Telegram? Biar bot resmi yang sambut dulu, tim kamu tinggal closing',
    priceLabel: 'Rp 2.800.000',
    priceNote: 'Jasa Setup (Sekali Bayar)',
    turnaround: '5 sampai 7 Hari Kerja',
    features: [
      'Bot CS resmi lintas platform (WhatsApp Cloud API Resmi + Telegram Unlimited)',
      'Gratis kuota 1.000 chat layanan/bln (WA Resmi), katalog produk, dan alur booking',
      'Data prospek otomatis tercatat rapi di Google Sheets milikmu',
      'Oper mulus ke admin manusia kalau ada permintaan khusus',
    ],
    disclaimer:
      '*Pakai jalur resmi (Official API) biar nomor aman dari blokir. Biaya kuota pesan di atas 1.000 chat/bln (WA), token AI berbayar, atau server/VPS kustom ditanggung akun klien.',
    waMessage:
      'Halo YaniTech, saya mau *Jasa Setup Omni-CS & Lead System WA Cloud API + Telegram (Rp 2.800.000)*.',
  },
  {
    id: 'web-bisnis-calc',
    tier: 'growth',
    name: 'Website Bisnis + Custom Calculator',
    audience: 'Cocok buat bisnis jasa, klinik, bengkel, dan agensi yang mau tampil lebih meyakinkan',
    priceLabel: 'Rp 3,5jt s/d 5jt',
    priceNote: 'Jasa Pengembangan (Sekali Bayar)',
    turnaround: '7 sampai 14 Hari Kerja',
    features: [
      'Website multi halaman yang rapi dan siap SEO / AI Search',
      'Kalkulator simulasi harga atau paket custom langsung di dalam web',
      'Deploy gratis di Vercel atau Netlify plus integrasi WA',
      'Desain modern yang nyaman dipakai di HP maupun laptop',
    ],
    disclaimer:
      '*Deploy free tier (Vercel/Netlify) sudah gratis. Beli domain kustom (.com/.id) atau hosting berbayar ditanggung klien sesuai harga penyedia.',
    waMessage:
      'Halo YaniTech, saya mau konsultasi *Website Bisnis + Custom Calculator (Rp 3,5jt - Rp 5jt)*.',
  },
  {
    id: 'aplikasi-sederhana',
    tier: 'growth',
    name: 'Aplikasi Sederhana (WebApp / Android / iOS)',
    audience: 'Butuh tools internal, sistem booking, kasir ringan, atau aplikasi AI praktis buat tim',
    priceLabel: 'Mulai Rp 4.500.000',
    priceNote: 'Jasa Pengembangan (Sesuai Kompleksitas)',
    turnaround: '10 sampai 21 Hari Kerja',
    features: [
      'Aplikasi pencatatan internal, booking jadwal, atau kasir ringan',
      'Bisa tambahin fitur AI praktis sesuai kebutuhan kerja harian',
      'Jalan lancar di browser (WebApp) maupun Android dan iOS',
      'Dampingan pemakaian dan panduan awal sampai tim lancar',
    ],
    disclaimer:
      '*Biaya pengembangan belum termasuk daftar akun developer (Google Play Console / Apple Developer Program), token API AI berbayar, atau sewa database/server besar kalau diperlukan.',
    waMessage:
      'Halo YaniTech, saya mau ngobrol soal bikin *Aplikasi Sederhana (Mulai Rp 4.500.000)*.',
  },
  {
    id: 'bundle-tampil-tanggap',
    tier: 'growth',
    name: 'Bundle "Tampil & Tanggap"',
    audience: 'Paket praktis biar tampilan brand langsung rapi plus chat langsung cepet dibales 24 jam',
    priceLabel: 'Rp 3.650.000',
    priceNote: 'Jasa Produksi & Setup (Sekali Bayar)',
    badge: 'Bundle Favorit',
    savings: 'Hemat Rp 900rb',
    highlighted: true,
    turnaround: '5 sampai 7 Hari Kerja',
    features: [
      'Conversion Landing Page siap terima traffic (termasuk deploy free tier Vercel/Netlify)',
      '10 Image Set visual produk atau layanan yang seragam',
      'Smart FAQ Bot 24 jam (Telegram Unlimited atau WA Cloud API Resmi gratis 1.000 chat/bln)',
      'Tombol CTA di web langsung nyambung ke alur Bot CS resmi',
    ],
    disclaimer:
      '*Biaya jasa produksi dan setup (belum termasuk biaya pihak ketiga: domain kustom .com/.id, kuota WA > 1.000 chat/bln, token AI berbayar, atau server di atas free tier).',
    waMessage:
      'Halo YaniTech, saya tertarik *Bundle "Tampil & Tanggap" (Rp 3.650.000 - Hemat Rp 900rb)*.',
  },
  {
    id: 'bundle-auto-closing',
    tier: 'growth',
    name: 'Bundle "Auto-Closing Funnel"',
    audience: 'Paket lengkap biar alur jualan nyambung dari video promosi, hitung harga, sampai chat closing 24 jam',
    priceLabel: 'Rp 6.200.000',
    priceNote: 'Jasa Produksi & Setup Full Funnel',
    badge: 'Flagship Full Funnel',
    savings: 'Hemat Rp 1,6jt',
    highlighted: true,
    flagship: true,
    turnaround: '10 sampai 14 Hari Kerja',
    features: [
      'Website Bisnis + Custom Calculator (termasuk deploy free tier Vercel/Netlify)',
      'Omni CS Bot Resmi (WA Cloud API + Telegram Unlimited + Google Sheets)',
      '4 Video Pendek (9:16) atau AI Virtual UGC yang siap narik perhatian',
      'Alur lengkap nyambung dari pengunjung lihat konten sampai masuk chat order',
    ],
    disclaimer:
      '*Biaya jasa produksi dan setup (belum termasuk biaya pihak ketiga: domain kustom, kuota WA > 1.000 chat/bln, token AI berbayar, atau VPS/hosting berbayar di atas free tier).',
    waMessage:
      'Halo YaniTech, saya tertarik *Bundle "Auto-Closing Funnel" (Rp 6.200.000 - Hemat Rp 1,6jt)*.',
  },
  {
    id: 'custom-monthly-content',
    tier: 'growth',
    name: 'Konten Bulanan Custom',
    audience: 'Mau bebas atur sendiri jumlah Image, Carousel, Video, dan AI UGC tiap bulan sesuai campaign',
    priceLabel: 'Mulai Rp 1,5jt',
    priceNote: 'Jasa Produksi Bulanan (Kuota & Format Custom)',
    badge: 'Fleksibel / Bulan',
    turnaround: 'Siklus Bulanan',
    features: [
      'Bebas campur jumlah Image Set, Carousel, Video 9:16, dan AI Virtual UGC',
      'Kalender konten ngikutin jadwal promo dan cerita bulanan brand kamu',
      'Caption siap upload plus opsi sekalian dibantu jadwalkan',
      'Evaluasi rutin tiap bulan biar respon audiens makin bagus',
    ],
    disclaimer:
      '*Harga menyesuaikan komposisi konten yang disepakati di awal bulan. Transparan dan bebas upgrade kapan aja.',
    waMessage:
      'Halo YaniTech, saya mau tanya *Konten Bulanan Custom (Mulai Rp 1,5jt/bln)*. Bisa atur komposisinya?',
  },
  {
    id: 'cs-maintenance-monthly',
    tier: 'growth',
    name: 'Pemeliharaan CS Bot & Update Bulanan',
    audience: 'Biar Bot CS, daftar promo, dan website kamu selalu up to date tanpa kamu harus pusing urus teknis',
    priceLabel: 'Mulai Rp 350rb',
    priceNote: 'Jasa Pemeliharaan & Update / bulan',
    badge: 'Maintenance Retainer',
    turnaround: 'Support Rutin Bulanan',
    features: [
      'Update harga, promo bulanan, katalog produk, dan alur FAQ Bot CS (WA/Telegram)',
      'Pantau webhook, auto reply, dan sync Google Sheets biar tetap jalan lancar',
      'Update minor teks atau banner promo di Landing Page maupun Kalkulator',
      'Support prioritas langsung lewat WA/Telegram kalau ada yang mau diubah',
    ],
    disclaimer:
      '*Ini biaya jasa pemeliharaan dan update rutin dari YaniTech (belum termasuk kuota pesan WA Cloud API > 1.000 chat/bln, token AI berbayar, atau sewa VPS klien).',
    waMessage:
      'Halo YaniTech, saya mau pakai *Jasa Pemeliharaan CS Bot & Update Bulanan (Mulai Rp 350rb/bln)*.',
  },
  {
    id: 'full-custom-enterprise',
    tier: 'growth',
    name: 'Paket Full Custom',
    audience: 'Punya ide atau kebutuhan khusus di luar paket? Kita obrolin dan bangun bareng dari nol',
    priceLabel: 'Via Konsultasi',
    priceNote: 'Jasa Produksi & Pengembangan Full Custom',
    badge: 'Tailor Made',
    highlighted: true,
    turnaround: 'Timeline Sesuai Scope',
    features: [
      'Bebas gabung: Konten Multi Format + Web/App (Android/iOS) + AI Automation',
      'Integrasi API kustom (CRM, ERP, payment gateway, database, atau AI Agent)',
      'Rencana teknis jelas dan dikerjain bertahap sesuai prioritas bisnis',
      'Dampingan tim plus opsi SLA maintenance berkala',
    ],
    disclaimer:
      '*Harga jasa disepakati di awal setelah sesi ngobrol. Akun dan biaya pihak ketiga (domain, VPS, token AI, kuota WA Cloud API, atau akun developer app store) 100% milik dan ditanggung klien.',
    waMessage:
      'Halo YaniTech, saya mau diskusi *Paket Full Custom* buat kebutuhan spesifik bisnis kami.',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'toko-pencils-line-bsd',
    title: 'Toko Pencils Line BSD: Cari Barang Secepat Ngobrol, Kontrol Toko dari Genggaman',
    category: 'Web & App',
    typeBadge: 'Live Website · AI Search & Admin',
    clientTag: 'Toko ATK, Kebutuhan Sekolah, Kantor & Print di Kencana Loka BSD',
    liveUrl: 'https://tokopencilsline-bsd.vercel.app/',
    summary:
      'Bikin belanja di toko offline terasa semudah nanya langsung ke penjaga yang paling hafal isi rak. Pembeli tinggal sentuh barang di meja visual, ketik seingatnya (otomatis paham padanan kata), foto barangnya, atau Tanya AI. Sementara di balik layar, pemilik toko punya panel Admin tersembunyi yang lengkap buat ngatur 1.811 produk dan operasional toko dengan tenang.',
    problem:
      'Di toko ATK dengan ribuan jenis barang, pembeli sering lupa nama persis produknya dan ragu datang kalau ternyata stok kosong. Di sisi lain, pemilik toko juga butuh kendali penuh atas stok, harga, dan layanan harian tanpa harus selalu terpaku di depan komputer kasir.',
    solution: [
      'Pencarian super interaktif dan canggih: paham padanan kata otomatis (ketik pulpen langsung ketemu bolpen sampai gel pen), cari lewat foto kamera, asisten Tanya AI, plus meja visual yang tinggal sentuh',
      'Tersambung live ke 1.811 stok kasir iPos 5 biar pembeli bisa cek barang ready beneran, masukin keranjang, atau langsung chat Kak Ika via WA tanpa takut kecele di jalan',
      'Panel Admin tersembunyi khusus pemilik toko yang lengkap tapi nggak kelihatan pengunjung biasa, buat pantau sinkronisasi stok, atur status toko, dan kelola katalog langsung dari HP kapan aja',
    ],
    metrics: [
      { label: 'Pencarian', value: 'AI + Foto + Padanan' },
      { label: 'Katalog Live', value: '1.811 Produk' },
      { label: 'Kontrol Owner', value: 'Hidden Admin Panel' },
    ],
    stackOrDeliverables: [
      'Interactive AI & Photo Search',
      'Hidden Owner Admin Panel',
      'Live iPos 5 Sync (1.811 SKU)',
      'WA & Maps Integration',
    ],
    visualType: 'pencilsline-web',
  },
  {
    id: 'automotive-detailing',
    title: 'Automotive Detailing & Workshop Interactive Catalog',
    category: 'Web & App',
    typeBadge: 'Web & Katalog Digital',
    clientTag: 'Digitalisasi Bengkel & Salon Mobil Lokal',
    summary:
      'Katalog detailing dan audio mobil yang dulunya cuma gambar PDF diubah jadi halaman web interaktif di HP plus booking WA sekali tap, biar customer gampang milih tanpa bingung.',
    problem:
      'Calon customer bengkel sering pusing bandingin paket coating dan audio dari gambar IG. Akhirnya admin capek jawab pertanyaan harga yang sama terus, sementara pembeli keburu malas nunggu.',
    solution: [
      'Katalog layanan rapi per tipe mobil (City Car, SUV, MPV) yang enak discroll di HP',
      'Simulasi paket instan yang langsung bikin format pesan booking WhatsApp siap kirim',
      'Lengkap dengan Google Maps, jam buka, dan galeri hasil kerja biar pembeli makin yakin',
    ],
    metrics: [
      { label: 'Load Mobile', value: '< 1.2 dtk' },
      { label: 'Alur Order', value: '1 Tap WA' },
      { label: 'Platform', value: 'Desktop + HP' },
    ],
    stackOrDeliverables: ['Conversion Landing Page', 'Interactive Catalog', 'Booking WA Pre-fill', 'Mobile Friendly UI'],
    visualType: 'automotive-web',
  },
  {
    id: 'catatpintar-ai',
    title: 'CatatPintar AI',
    category: 'Web & App',
    typeBadge: 'AI WebApp',
    clientTag: 'Ubah Catatan Panjang Jadi Ringkasan & Kuis dalam Hitungan Detik',
    summary:
      'WebApp AI simpel buat ngubah catatan meeting, materi belajar, atau dokumen panjang jadi ringkasan inti, action items, dan kuis latihan otomatis langsung dari browser.',
    problem:
      'Habis meeting atau baca materi berlembar-lembar, sering habis banyak waktu cuma buat ngerapiin catatan dan bikin bahan review manual.',
    solution: [
      'Tinggal paste catatan mentah, AI langsung rapihin dalam sekitar 3 detik',
      'Keluar dalam 3 mode: Ringkasan Eksekutif, Action Items, dan Kuis Pilihan Ganda',
      'Ringan di browser HP maupun laptop, nggak perlu install aplikasi tambahan',
    ],
    metrics: [
      { label: 'Proses AI', value: '~3 Detik' },
      { label: 'Mode Output', value: '3 Format' },
      { label: 'Tipe', value: 'AI WebApp' },
    ],
    stackOrDeliverables: ['AI Workflow Pipeline', 'Interactive Quiz Engine', 'Clean Dark UI', 'PWA Ready'],
    visualType: 'catatpintar-ai',
  },
  {
    id: 'omni-cs-bot',
    title: 'Omni-Channel CS Bot (WA Cloud API & Telegram)',
    category: 'Bot & Calculator',
    typeBadge: 'Official API Automation',
    clientTag: 'CS Otomatis Jalur Resmi & Auto Booking 24 Jam',
    summary:
      'Setup bot CS lintas WhatsApp Cloud API Resmi (aman dari banned Meta) dan Telegram Bot Unlimited. Pembeli disapa dalam sedetik, lead tercatat di Sheets, dan tetap bisa lanjut ke admin.',
    problem:
      'Chat masuk malam hari sering nggak kebalas sehingga pembeli keburu pindah ke toko sebelah. Di sisi lain, pakai bot WA nggak resmi malah bikin nomor bisnis rawan diblokir.',
    solution: [
      'Pakai jalur resmi: WhatsApp Cloud API (gratis 1.000 chat/bln) dan Telegram Bot Unlimited',
      'Nama, kebutuhan, dan jadwal booking otomatis masuk rapi ke Google Sheets klien',
      'Kalau pertanyaan butuh dibalas langsung, bot oper ke admin lengkap sama ringkasannya',
    ],
    metrics: [
      { label: 'Respon', value: '< 0.8 dtk' },
      { label: 'Jalur API', value: 'Official Resmi' },
      { label: 'Integrasi', value: 'WA + TG + Sheets' },
    ],
    stackOrDeliverables: ['WhatsApp Cloud API', 'Telegram Inline Bot', 'Google Sheets Sync', 'Human Escalation'],
    visualType: 'omni-bot',
  },
  {
    id: 'visual-brand-ugc',
    title: 'Visual Brand & AI UGC Showcase',
    category: 'Konten & Video',
    typeBadge: 'Content Studio',
    clientTag: 'Foto HP Mentah Jadi Feed Carousel & Video 9:16 Siap Iklan',
    summary:
      'Ngolah foto HP seadanya jadi visual produk yang punya karakter dan layak jual, mulai dari Image Polish, Carousel storytelling, sampai video AI Virtual UGC 9:16.',
    problem:
      'Produknya sebenarnya bagus, tapi kalah klik di feed dan marketplace karena fotonya kurang menarik dan belum punya video pendek yang bikin orang berhenti scroll.',
    solution: [
      'Poles lighting, background, dan tipografi tanpa ngubah bentuk asli produknya',
      'Carousel edukasi 5 slide dengan alur pembuka, bukti, dan ajakan beli yang halus',
      'Video vertikal 9:16 gaya UGC (subtitle dinamis, VO natural, SFX) siap jalan buat iklan',
    ],
    metrics: [
      { label: 'Bahan Klien', value: 'Cukup Foto HP' },
      { label: 'Format', value: '1:1, 4:5, 9:16' },
      { label: 'Pengerjaan', value: '2 s/d 4 Hari' },
    ],
    stackOrDeliverables: ['10 Image Polish', 'Carousel Express', 'AI Virtual UGC 9:16', 'Dynamic Subtitles & SFX'],
    visualType: 'visual-ugc',
  },
];

export const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Ceritain Kebutuhan & Kirim Bahan',
    description:
      'Pilih paket atau utak-atik kalkulator dulu, terus kirim foto HP, poin teks, atau cerita bisnismu lewat WA/Telegram. Santai aja, nggak perlu bikin brief yang ribet.',
    owner: 'Kamu + YaniTech',
    accent: false,
  },
  {
    num: '02',
    title: 'Proses Produksi (2 sampai 7 Hari)',
    description:
      'AI bantu kerjaan lebih cepat beres, sementara tim YaniTech yang jaga rasa visual, alur cerita, logika bot resmi, dan pengecekan akhir supaya hasilnya tetap terasa alami.',
    owner: 'YaniTech + AI',
    accent: true,
  },
  {
    num: '03',
    title: 'Cek Preview & Revisi Bareng',
    description:
      'Kamu langsung cek hasilnya, termasuk tes klik bot dan tampilannya di HP. Kalau ada yang kurang pas, tinggal bilang biar kita poles sesuai jatah revisi.',
    owner: 'Kamu + YaniTech',
    accent: false,
  },
  {
    num: '04',
    title: 'Tayang & Siap Dipakai Jualan',
    description:
      'File HD dikirim, website tayang (free tier siap pakai), atau Bot CS resmi aktif 24 jam atas nama akun bisnismu sendiri. Tinggal fokus layanin order masuk.',
    owner: 'YaniTech',
    accent: false,
  },
];

export const FAQS = [
  {
    q: 'Buat Paket Hemat, foto atau videonya wajib pakai kamera mahal nggak?',
    a: 'Nggak perlu sama sekali. Buat 10 Image Polish, Carousel Express, sampai UGC Express Edit, cukup kirim foto atau rekaman dari HP yang cahayanya jelas. Sisanya biar tim YaniTech yang rapihin visual, pacing, subtitle, sampai voiceover-nya.',
  },
  {
    q: 'Bedanya UGC Express Edit sama AI Virtual UGC apa sih?',
    a: 'Simpelnya gini: di UGC Express Edit, kamu kirim rekaman mentah dari HP terus kita edit jadi video gaya review yang rapi dan siap iklan. Kalau AI Virtual UGC, kamu cukup kirim foto produk aja. Kita bikinin videonya pakai presenter AI yang natural atau animasi produk plus voiceover, jadi nggak perlu syuting.',
  },
  {
    q: 'Bot CS WhatsApp-nya aman dari banned nggak? Terus biaya kuotanya gimana?',
    a: 'Aman, karena YaniTech cuma pakai jalur resmi yaitu Telegram Bot (gratis dan unlimited) atau WhatsApp Cloud API Resmi dari Meta. Meta udah ngasih free tier 1.000 balasan pesan layanan per bulan, cukup lega buat skala UMKM awal. Kalau nanti chat kamu rame banget di atas kuota gratis atau pakai AI/server kustom, bayarnya langsung lewat akun bisnismu sendiri.',
  },
  {
    q: 'Harga paket udah termasuk domain, hosting, atau biaya pihak ketiga belum?',
    a: 'Biar jelas dari awal: semua harga di web ini murni biaya Jasa Produksi, Setup, atau Pengembangan dari YaniTech. Buat website dan kalkulator, deploy di free tier (Vercel/Netlify) sudah gratis termasuk di dalamnya. Sedangkan domain kustom (.com/.id), hosting berbayar, kuota WA di atas 1.000 chat/bln, token AI berbayar, atau daftar Google Play Console / Apple Developer Program ditanggung langsung oleh kamu biar 100% akun dan aset tetap atas nama brand sendiri.',
  },
  {
    q: 'Angka di Kalkulator itu udah harga fix atau masih bisa diobrolin lagi?',
    a: 'Kalkulator itu buat ngasih gambaran budget yang jelas di awal biar kamu nggak perlu nebak-nebak atau sungkan nanya. Sebelum kita mulai kerja, kita selalu obrolin dan konfirmasi ulang scope, harga final, dan estimasi beres lewat WA/Telegram. Jadi nggak ada biaya dadakan di belakang.',
  },
];
