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
  summary: string;
  problem: string;
  solution: string[];
  metrics: { label: string; value: string }[];
  stackOrDeliverables: string[];
  visualType: 'automotive-web' | 'catatpintar-ai' | 'omni-bot' | 'visual-ugc';
}

export const PILLARS: PillarMeta[] = [
  {
    id: 'content',
    number: '01',
    label: 'Content Production & Management',
    shortLabel: 'Content Studio',
    tagline: 'Visual scroll-stopper yang bikin orang betah nonton sampai habis.',
    summary:
      'Dari Image Set, Carousel edukasi, Video Reels/TikTok 9:16, UGC tanpa ribet syuting, sampai handle kalender konten bulanan biar feed kamu nggak mati suri.',
  },
  {
    id: 'automation',
    number: '02',
    label: 'AI Automation & Integrated Bot Systems',
    shortLabel: 'AI Bot & Calculator',
    tagline: 'Fast response 24/7 lewat jalur resmi, lead masuk langsung rapi.',
    summary:
      'Jasa setup Bot CS pakai Telegram Bot (Unlimited) & WhatsApp Cloud API Resmi (aman dari banned Meta, free-tier 1.000 chat/bln), auto-rekap ke Google Sheets, plus kalkulator harga interaktif.',
  },
  {
    id: 'webapp',
    number: '03',
    label: 'Web & App Development',
    shortLabel: 'Web & Apps',
    tagline: 'Web ngebut yang bikin calon buyer paham dalam hitungan detik — lalu order.',
    summary:
      'Jasa bikin bio-link mini catalog, conversion landing page, website bisnis (udah termasuk deploy free-tier Vercel/Netlify), sampai aplikasi simpel buat Web, Android & iOS.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'image-set',
    pillar: 'content',
    code: '01.A',
    title: 'Image Set',
    subtitle: 'Foto produk & promo yang langsung siap upload',
    description:
      'Foto HP yang awalnya biasa aja kita sulap jadi konten feed & story yang clean, lighting on-point, dan warna brand-nya konsisten.',
    highlights: [
      'Visual feed, warna, & tipografi brand seragam',
      'Siap tempur buat IG Feed, Story, & Marketplace',
      'Nggak perlu foto studio — bahan dari HP udah cukup',
      'Include maks. 2x revisi minor sampai sreg',
    ],
    startingPrice: 'Mulai Rp 300.000 / 10 gambar',
    turnaround: '2–3 Hari Kerja',
    ctaPackageName: '10 Image Polish / Image Set',
  },
  {
    id: 'carousel-set',
    pillar: 'content',
    code: '01.B',
    title: 'Carousel Set',
    subtitle: 'Slide edukasi & storytelling yang bikin orang nge-save',
    description:
      'Poin materi mentah kamu kita rombak jadi carousel multi-slide yang enak dibaca di HP — hook kuat di slide pertama, closing halus di slide terakhir.',
    highlights: [
      'Flow Hook Slide 1 → Daging Materi → CTA Closing',
      'Layout bersih & teks tegas, anti bikin mata capek',
      'Tersedia ukuran 4:5 (IG) atau 9:16 (TikTok Photo)',
      'Tinggal kirim poin teks & foto, sisanya kita beresin',
    ],
    startingPrice: 'Mulai Rp 300.000 / 2 carousel',
    turnaround: '2–3 Hari Kerja',
    ctaPackageName: 'Carousel Express / Carousel Set',
  },
  {
    id: 'video-production',
    pillar: 'content',
    code: '01.C',
    title: 'Video Production (Satuan & Paket Set)',
    subtitle: 'Reels/TikTok 9:16 & explainer 16:9 yang anti-skip',
    description:
      'Editing & produksi video pendek vertikal (9:16) maupun landscape (16:9) dengan pacing padat, voiceover jernih, dan sound design (SFX) yang bikin betah nonton.',
    highlights: [
      'Format vertikal 9:16 (30–60 dtk) & landscape 16:9',
      'Skrip padat, to-the-point, no bertele-tele',
      'Voiceover jernih + SFX & BGM yang pas sama vibe brand',
      'Bisa order satuan dulu atau paket bulanan',
    ],
    startingPrice: 'Mulai Rp 350.000 / video',
    turnaround: '3–4 Hari Kerja',
    ctaPackageName: 'Video Production (9:16 / 16:9)',
  },
  {
    id: 'ugc-video',
    pillar: 'content',
    code: '01.D',
    title: 'UGC Video (Edit & AI-Enhanced — Tanpa Syuting Studio)',
    subtitle: 'Gaya review organik & AI Presenter siap buat Ads',
    description:
      'Butuh video gaya testimoni/review yang relate buat Meta Ads atau TikTok tapi malas ribet sewa studio & cari talent? Pilih salah satu dari 2 mode ini:',
    subModes: [
      {
        name: 'UGC Express Edit',
        detail:
          'Rekaman mentah HP dari kamu kita potong & poles jadi video review organik (Hook – Problem – Solution – CTA) lengkap dengan subtitle dinamis & SFX.',
      },
      {
        name: 'AI Virtual UGC & Product Showcase',
        detail:
          'Belum sempat syuting? Kita bikinkan video promosi pakai presenter/avatar AI realistis atau animasi produk dari foto saja + naskah hook & VO natural.',
      },
    ],
    highlights: [
      'Hemat budget — tanpa sewa studio & talent mahal',
      'Pola retensi Hook – Problem – Solution – CTA',
      'Subtitle dinamis high-contrast biar kebaca walau tanpa suara',
      'Siap jalan buat iklan berbayar maupun konten organik',
    ],
    startingPrice: 'Rp 350.000 (Edit) / Rp 450.000 (AI UGC)',
    turnaround: '2–4 Hari Kerja',
    ctaPackageName: 'UGC Express Edit / AI Virtual UGC',
  },
  {
    id: 'content-management',
    pillar: 'content',
    code: '01.E',
    title: 'Management Konten',
    subtitle: 'Kalender konten, caption, & jadwal posting beres semua',
    description:
      'Biar akun medsos bisnismu aktif terus tiap minggu tanpa kamu harus pusing mikirin "besok mau posting apa lagi ya?" setiap hari.',
    highlights: [
      'Kalender konten bulanan sesuai jadwal promo & momen',
      'Caption jualan & edukasi siap tempel + hashtag relevan',
      'Penjadwalan upload rutin (IG, TikTok, Shorts)',
      'Review bulanan biar konten bulan depan makin tajam',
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
    subtitle: 'Jasa setup bot CS resmi 24/7 + auto-catat ke Sheets',
    description:
      'Jasa setup bot CS lintas Telegram & WhatsApp Cloud API Resmi (aman dari risiko nomor kena banned Meta). Chat jam 2 pagi tetap kebalas dalam sedetik, data lead langsung masuk rapi ke Google Sheets.',
    highlights: [
      'Pakai jalur resmi: WA Cloud API (free 1.000 chat layanan/bln) & Telegram (Unlimited)',
      'Auto-jawab harga, lokasi, jam buka, & katalog produk 24/7',
      'Data prospek & booking otomatis tersimpan ke Google Sheets kamu',
      'Bisa oper (handover) mulus ke admin manusia kapan aja',
    ],
    startingPrice: 'Jasa Setup Rp 650rb (FAQ) / Rp 2,8jt (Omni-CS)',
    turnaround: '3–7 Hari Kerja',
    ctaPackageName: 'Jasa Setup Bot CS (WA Cloud API / Telegram)',
    disclaimer:
      '*Ini adalah biaya Jasa Setup (Sekali Bayar) dari YaniTech. Pakai Official API biar nomor aman dari blokir. Kuota WA di atas 1.000 chat/bln, token AI berbayar, atau VPS kustom ditanggung akun klien sendiri.',
  },
  {
    id: 'custom-calculator',
    pillar: 'automation',
    code: '02.B',
    title: 'Custom Interactive Calculator',
    subtitle: 'Jasa bikin kalkulator harga biar buyer hitung sendiri',
    description:
      'Bikin calon buyer bebas simulasi harga, paket, atau cicilan langsung di website. Begitu cocok, sekali klik rinciannya langsung terkirim rapi ke WhatsApp adminmu.',
    highlights: [
      'Logika harga fleksibel (slider, qty, add-on, paket, cicilan)',
      'Total biaya & estimasi pengerjaan update real-time',
      '1-klik langsung kirim rincian pilihan ke WhatsApp admin',
      'Udah termasuk deploy gratis di free-tier (Vercel/Netlify)',
    ],
    startingPrice: 'Jasa Pengembangan Mulai Rp 650.000',
    turnaround: '3–5 Hari Kerja',
    ctaPackageName: 'Jasa Pengembangan Custom Interactive Calculator',
    disclaimer:
      '*Harga adalah Jasa Pengembangan (Sekali Bayar). Deploy free-tier Vercel/Netlify udah gratis; kalau mau pakai domain kustom (.com/.id) atau hosting berbayar, ditanggung klien sesuai harga penyedia.',
  },
  {
    id: 'web-landing',
    pillar: 'webapp',
    code: '03.A',
    title: 'Website Bisnis & Conversion Landing Page',
    subtitle: 'Jasa bikin bio-link catalog, landing page, & company profile',
    description:
      'Website cepat yang langsung to-the-point ngejelasin produkmu, enak banget dibuka di HP, rapi buat ditaruh di bio Instagram, dan siap ketemu di Google maupun AI search.',
    highlights: [
      'Mobile-first, ngebut, & tampilan clean berkelas',
      'Alur copywriting fokus konversi + tombol WA langsung',
      'Deploy gratis di free-tier (Vercel/Netlify) udah termasuk',
      'SEO dasar & struktur data siap terbaca Google & AI (GEO)',
    ],
    startingPrice: 'Jasa Pengembangan Rp 500rb (Bio-Link) / Rp 850rb (LP)',
    turnaround: '3–7 Hari Kerja',
    ctaPackageName: 'Jasa Pengembangan Website / Landing Page',
    disclaimer:
      '*Deploy di platform free-tier (Vercel/Netlify) udah termasuk gratis. Beli domain kustom (.com/.id) atau hosting berbayar ditanggung klien sesuai harga penyedia.',
  },
  {
    id: 'simple-apps',
    pillar: 'webapp',
    code: '03.B',
    title: 'Aplikasi Sederhana (WebApps, Android & iOS)',
    subtitle: 'Jasa bikin tools operasional UMKM, booking, & AI apps',
    description:
      'Aplikasi fungsional yang beneran kepake buat kerja harian — tanpa fitur lebay yang bikin ribet. Bisa jalan di browser (WebApp) maupun HP Android & iOS.',
    highlights: [
      'Aplikasi catat transaksi, stok, kasir ringan, atau booking jadwal',
      'Bisa bikin micro-tools AI khusus buat percepat kerja timmu',
      'Support WebApp (PWA), Android, & iOS',
      'Include panduan pakai & dampingan awal sampai lancar',
    ],
    startingPrice: 'Jasa Pengembangan Mulai Rp 4.500.000',
    turnaround: '10–21 Hari Kerja',
    ctaPackageName: 'Jasa Pengembangan Aplikasi Sederhana (WebApp / Android / iOS)',
    disclaimer:
      '*Biaya pengembangan belum termasuk pendaftaran akun developer (Google Play Console / Apple Developer Program), token API AI berbayar, atau sewa database/server besar kalau nanti diperlukan.',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  // TAB 1: PAKET HEMAT UMKM (300rb - 1jt)
  {
    id: 'carousel-express',
    tier: 'hemat',
    name: 'Carousel Express',
    audience: 'Buat akun edukasi/jasa yang udah punya poin materi, tinggal dipoles keren',
    priceLabel: 'Rp 300.000',
    priceNote: 'Jasa Produksi · 2 carousel',
    turnaround: '2–3 Hari Kerja',
    features: [
      '2 Carousel (maks. 5 slide / carousel)',
      'Foto, konsep, & poin teks dari kamu',
      'Layout, tipografi, & visual dirombak jadi siap posting',
      'Maks. 2x revisi minor',
    ],
    waMessage:
      'Halo YaniTech, saya mau ambil *Carousel Express (Rp 300.000)*. Kirim bahannya lewat mana ya?',
  },
  {
    id: 'image-polish',
    tier: 'hemat',
    name: '10 Image Polish',
    audience: 'Buat toko online, F&B, & brand yang mau foto HP-nya naik kelas',
    priceLabel: 'Rp 300.000',
    priceNote: 'Jasa Produksi · 10 gambar',
    turnaround: '2–3 Hari Kerja',
    features: [
      'Edit & poles 10 foto produk/promo dari bahanmu',
      'Frame brand konsisten, feed langsung kelihatan rapi',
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
    audience: 'Udah punya rekaman mentah HP? Kita edit jadi video iklan siap gas',
    priceLabel: 'Rp 350.000',
    priceNote: 'Jasa Produksi · 1 video (30–60 dtk)',
    turnaround: '2–3 Hari Kerja',
    features: [
      'Edit 1 video vertikal 9:16 (Reels/TikTok/Shorts)',
      'Diolah dari rekaman mentah HP kamu',
      'Flow Hook – Body – CTA + subtitle dinamis yang nempel',
      'Voiceover jernih & sound design (SFX)',
    ],
    waMessage:
      'Halo YaniTech, saya mau coba *Short Video / UGC Express Edit (Rp 350.000)*. Boleh kirim rekaman mentahnya?',
  },
  {
    id: 'ai-virtual-ugc',
    tier: 'hemat',
    name: 'AI Virtual UGC / Product Showcase',
    audience: 'Pengen punya video iklan kece tapi nggak sempat syuting & no talent',
    priceLabel: 'Rp 450.000',
    priceNote: 'Jasa Produksi · 1 video (9:16)',
    badge: 'Populer',
    turnaround: '2–4 Hari Kerja',
    features: [
      '1 video vertikal 9:16 pakai presenter AI realistis / animasi foto produk',
      'Naskah hook jualan + voiceover natural',
      'Nol syuting — cukup kirim foto produk aja',
      'Siap jalan buat Ads maupun feed organik',
    ],
    waMessage:
      'Halo YaniTech, tertarik nih sama *AI Virtual UGC / Product Showcase (Rp 450.000)*. Bisa ngobrol konsepnya?',
  },
  {
    id: 'biolink-catalog',
    tier: 'hemat',
    name: 'Bio-Link & Mini Catalog Page',
    audience: 'Upgrade dari Linktree biasa biar bio IG kelihatan lebih niat & pro',
    priceLabel: 'Rp 500.000',
    priceNote: 'Jasa Pengembangan (Sekali Bayar)',
    turnaround: '2–3 Hari Kerja',
    features: [
      'Mini catalog 1 layar khusus mobile-first',
      'Daftar produk/jasa + harga & info singkat usaha',
      'Tombol order langsung nembak ke WhatsApp',
      'Udah termasuk deploy gratis di free-tier (Vercel/Netlify)',
    ],
    disclaimer:
      '*Deploy di platform free-tier udah gratis. Kalau mau pakai domain kustom (.com/.id) atau hosting berbayar, ditanggung klien sesuai harga penyedia.',
    waMessage:
      'Halo YaniTech, saya mau bikin *Bio-Link & Mini Catalog Page (Rp 500.000)* buat bio IG usaha saya.',
  },
  {
    id: 'combo-visual',
    tier: 'hemat',
    name: 'Combo Hemat Visual',
    audience: 'Stok konten feed 1–2 minggu langsung aman, lebih irit Rp 50rb',
    priceLabel: 'Rp 550.000',
    priceNote: 'Jasa Produksi · paket combo',
    savings: 'Hemat Rp 50rb',
    turnaround: '3–4 Hari Kerja',
    features: [
      '2 Carousel Express (maks. 5 slide / carousel)',
      '10 Image Polish + bonus 2 Story 9:16',
      'Vibe warna & tipografi feed seragam',
      'Maks. 2x revisi minor',
    ],
    waMessage:
      'Halo YaniTech, saya mau ambil *Combo Hemat Visual (Rp 550.000)* (2 Carousel + 10 Image Polish).',
  },
  {
    id: 'bot-faq-basic',
    tier: 'hemat',
    name: 'Bot Auto-Reply FAQ Dasar',
    audience: 'Capek balas chat pertanyaan yang itu-itu terus tiap hari?',
    priceLabel: 'Rp 650.000',
    priceNote: 'Jasa Setup (Sekali Bayar)',
    turnaround: '3–4 Hari Kerja',
    features: [
      'Penjawab otomatis 24/7 via Telegram Bot atau WhatsApp Cloud API Resmi',
      'Gratis kuota 1.000 balasan pesan layanan/bulan (WA Cloud API Resmi) atau Unlimited (Telegram)',
      'Hingga 10 alur FAQ terstruktur (harga, alamat, jam buka, cara order)',
      'Panduan penggunaan & cara update jawaban mandiri',
    ],
    disclaimer:
      '*Menggunakan jalur resmi (Official API) agar nomor aman dari blokir. Biaya kuota pesan di atas 1.000 chat/bln (WA) atau server kustom ditanggung akun klien.',
    waMessage:
      'Halo YaniTech, saya mau *Jasa Setup Bot Auto-Reply FAQ Dasar (Rp 650.000)* via WA Cloud API Resmi / Telegram.',
  },
  {
    id: 'mini-calculator',
    tier: 'hemat',
    name: 'Custom Mini-Calculator',
    audience: 'Cocok buat jasa, bengkel, kontraktor, & F&B yang harganya variatif',
    priceLabel: 'Rp 650.000',
    priceNote: 'Jasa Pengembangan (Sekali Bayar)',
    turnaround: '3–4 Hari Kerja',
    features: [
      '1 kalkulator simulasi harga / paket interaktif',
      'Bisa ditanam di web atau dishare lewat link mandiri',
      'Total estimasi otomatis + tombol kirim rincian ke WA',
      'Deploy gratis di free-tier (Vercel/Netlify)',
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
    audience: 'Butuh website 1 halaman cepat buat langsung dipakai jualan & iklan',
    priceLabel: 'Rp 850rb – 1jt',
    priceNote: 'Jasa Pengembangan (Sekali Bayar · Bahan Klien)',
    badge: 'Best Value UMKM',
    highlighted: true,
    turnaround: '3–4 Hari Kerja',
    features: [
      'Website 1 halaman full (Hero, Layanan, Galeri, Maps, CTA WA)',
      'Struktur fokus konversi & enak banget dibuka di HP',
      'Deploy gratis di free-tier (Vercel/Netlify) + SEO dasar',
      'Teks & foto produk disiapkan dari kamu',
    ],
    disclaimer:
      '*Deploy free-tier (Vercel/Netlify) udah gratis. Beli domain kustom (.com/.id) atau hosting berbayar ditanggung klien sesuai harga penyedia.',
    waMessage:
      'Halo YaniTech, saya tertarik *Landing Page Promo / Usaha Kilat (Rp 850rb – Rp 1jt)*. Bisa diskusi dulu?',
  },

  // TAB 2: PAKET GROWTH & CUSTOM
  {
    id: 'content-retainer',
    tier: 'growth',
    name: 'Content Growth Retainer',
    audience: 'Buat brand yang mau gas konsisten penuh tiap bulan tanpa ribet',
    priceLabel: 'Rp 3.200.000',
    priceNote: 'Jasa Produksi & Manajemen / bulan',
    turnaround: 'Siklus Bulanan',
    features: [
      '12 Image Set siap posting',
      '4 Carousel Set edukasi & storytelling',
      '4 Video Pendek (9:16 Reels/TikTok/Shorts)',
      'Kalender konten, caption, & jadwal upload beres',
    ],
    waMessage:
      'Halo YaniTech, saya mau tanya soal *Content Growth Retainer (Rp 3.200.000/bulan)* buat brand kami.',
  },
  {
    id: 'omni-cs-system',
    tier: 'growth',
    name: 'Omni-CS & Lead System',
    audience: 'Chat harian udah mulai rame di WA & Telegram? Biar bot yang handle dulu',
    priceLabel: 'Rp 2.800.000',
    priceNote: 'Jasa Setup (Sekali Bayar)',
    turnaround: '5–7 Hari Kerja',
    features: [
      'Bot CS resmi lintas platform (WhatsApp Cloud API Resmi + Telegram Unlimited)',
      'Free kuota 1.000 chat layanan/bln (WA Resmi), katalog produk, & flow booking',
      'Auto-catat data prospek rapi ke Google Sheets milikmu',
      'Auto-oper ke admin manusia kalau ada kasus khusus',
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
    audience: 'Buat bisnis jasa, klinik, bengkel, & agensi yang mau tampil makin kredibel',
    priceLabel: 'Rp 3,5jt – 5jt',
    priceNote: 'Jasa Pengembangan (Sekali Bayar)',
    turnaround: '7–14 Hari Kerja',
    features: [
      'Website multi-halaman pro & siap SEO / AI Search (GEO)',
      'Kalkulator simulasi harga / paket custom tertanam di web',
      'Deploy gratis di free-tier (Vercel/Netlify) + integrasi WA',
      'Desain modern & responsif di semua ukuran layar',
    ],
    disclaimer:
      '*Deploy free-tier (Vercel/Netlify) udah gratis. Beli domain kustom (.com/.id) atau hosting berbayar ditanggung klien sesuai harga penyedia.',
    waMessage:
      'Halo YaniTech, saya mau konsultasi *Website Bisnis + Custom Calculator (Rp 3,5jt – Rp 5jt)*.',
  },
  {
    id: 'aplikasi-sederhana',
    tier: 'growth',
    name: 'Aplikasi Sederhana (WebApp / Android / iOS)',
    audience: 'Butuh tools internal, sistem booking, kasir ringan, atau AI app praktis',
    priceLabel: 'Mulai Rp 4.500.000',
    priceNote: 'Jasa Pengembangan (Sesuai Kompleksitas)',
    turnaround: '10–21 Hari Kerja',
    features: [
      'Aplikasi pencatatan internal, booking jadwal, atau kasir ringan',
      'Bisa tambahin fitur AI sesuai kebutuhan kerja timmu',
      'Jalan mulus di browser (WebApp) maupun Android & iOS',
      'Dampingan pemakaian & panduan awal sampai lancar',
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
    audience: 'Paket shortcut: tampilan langsung pro + chat langsung fast-response 24/7',
    priceLabel: 'Rp 3.650.000',
    priceNote: 'Jasa Produksi & Setup (Sekali Bayar)',
    badge: 'Bundle Unggulan',
    savings: 'Hemat Rp 900rb',
    highlighted: true,
    turnaround: '5–7 Hari Kerja',
    features: [
      'Conversion Landing Page siap iklan (termasuk deploy free-tier Vercel/Netlify)',
      '10 Image Set visual produk/layanan konsisten',
      'Smart FAQ Bot 24/7 (Telegram Unlimited atau WA Cloud API Resmi — free 1.000 chat/bln)',
      'Tombol CTA web langsung nyambung ke alur bot CS resmi',
    ],
    disclaimer:
      '*Biaya jasa produksi & setup (exclude biaya pihak ketiga: domain kustom .com/.id, kuota WA > 1.000 chat/bln, token AI berbayar, atau server di atas free-tier).',
    waMessage:
      'Halo YaniTech, saya tertarik *Bundle "Tampil & Tanggap" (Rp 3.650.000 - Hemat Rp 900rb)*.',
  },
  {
    id: 'bundle-auto-closing',
    tier: 'growth',
    name: 'Bundle "Auto-Closing Funnel"',
    audience: 'Mesin jualan lengkap: dari video iklan, hitung harga, sampai closing otomatis',
    priceLabel: 'Rp 6.200.000',
    priceNote: 'Jasa Produksi & Setup Full-Funnel',
    badge: 'Flagship Accelerator',
    savings: 'Hemat Rp 1,6jt',
    highlighted: true,
    flagship: true,
    turnaround: '10–14 Hari Kerja',
    features: [
      'Website Bisnis + Custom Calculator (termasuk deploy free-tier Vercel/Netlify)',
      'Omni-CS Bot Resmi (WA Cloud API + Telegram Unlimited + Google Sheets)',
      '4 Video Pendek (9:16) / AI Virtual UGC siap iklan',
      'Alur funnel end-to-end dari traffic masuk sampai order',
    ],
    disclaimer:
      '*Biaya jasa produksi & setup (exclude biaya pihak ketiga: domain kustom, kuota WA > 1.000 chat/bln, token AI berbayar, atau VPS/hosting berbayar di atas free-tier).',
    waMessage:
      'Halo YaniTech, saya tertarik *Bundle "Auto-Closing Funnel" (Rp 6.200.000 - Hemat Rp 1,6jt)*.',
  },
  {
    id: 'custom-monthly-content',
    tier: 'growth',
    name: 'Konten Bulanan Custom',
    audience: 'Pengen bebas atur sendiri komposisi Image, Carousel, Video, & AI UGC tiap bulan',
    priceLabel: 'Mulai Rp 1,5jt',
    priceNote: 'Jasa Produksi Bulanan (Kuota & Format Custom)',
    badge: 'Fleksibel / Bulan',
    turnaround: 'Siklus Bulanan',
    features: [
      'Bebas mix jumlah Image Set, Carousel, Video 9:16, & AI Virtual UGC',
      'Kalender konten ngikutin tema promo & campaign bulananmu',
      'Caption siap posting + opsi sekalian dibantu upload terjadwal',
      'Evaluasi rutin tiap bulan biar engagement makin naik',
    ],
    disclaimer:
      '*Harga menyesuaikan komposisi konten yang disepakati di awal bulan. Transparan & bebas upgrade kapan aja.',
    waMessage:
      'Halo YaniTech, saya mau tanya *Konten Bulanan Custom (Mulai Rp 1,5jt/bln)*. Bisa atur komposisinya?',
  },
  {
    id: 'cs-maintenance-monthly',
    tier: 'growth',
    name: 'Pemeliharaan CS Bot & Update Bulanan',
    audience: 'Biar Bot CS, harga promo, & website kamu selalu up-to-date tanpa pusing',
    priceLabel: 'Mulai Rp 350rb',
    priceNote: 'Jasa Pemeliharaan & Update / bulan',
    badge: 'Maintenance Retainer',
    turnaround: 'Support Rutin Bulanan',
    features: [
      'Update harga, promo bulanan, katalog produk, & alur FAQ Bot CS (WA/Telegram)',
      'Pantau webhook, auto-reply, & sync Google Sheets biar tetap lancar',
      'Update minor teks/banner promo di Landing Page atau Kalkulator',
      'Support prioritas langsung via WA/Telegram kalau ada kendala',
    ],
    disclaimer:
      '*Ini biaya jasa pemeliharaan & update rutin dari YaniTech (belum termasuk kuota pesan WA Cloud API > 1.000 chat/bln, token AI berbayar, atau sewa VPS klien).',
    waMessage:
      'Halo YaniTech, saya mau pakai *Jasa Pemeliharaan CS Bot & Update Bulanan (Mulai Rp 350rb/bln)*.',
  },
  {
    id: 'full-custom-enterprise',
    tier: 'growth',
    name: 'Paket Full Custom',
    audience: 'Punya kebutuhan spesifik di luar paket? Kita rakit sistemnya dari nol bareng',
    priceLabel: 'Via Konsultasi',
    priceNote: 'Jasa Produksi & Pengembangan Full Custom',
    badge: 'Tailor-Made',
    highlighted: true,
    turnaround: 'Timeline Sesuai Scope',
    features: [
      'Bebas gabung: Konten Multi-Format + Web/App (Android/iOS) + AI Automation',
      'Integrasi API kustom (CRM, ERP, payment gateway, database, atau AI Agent)',
      'Blueprint teknis jelas & eksekusi bertahap sesuai prioritas bisnis',
      'Dampingan tim & opsi SLA maintenance berkala',
    ],
    disclaimer:
      '*Harga jasa disepakati di awal setelah sesi ngobrol/discovery. Akun & biaya pihak ketiga (domain, VPS, token AI, kuota WA Cloud API, atau akun developer app store) 100% milik & ditanggung klien.',
    waMessage:
      'Halo YaniTech, saya mau diskusi *Paket Full Custom* buat kebutuhan spesifik bisnis kami.',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'automotive-detailing',
    title: 'Automotive Detailing & Workshop Interactive Catalog',
    category: 'Web & App',
    typeBadge: 'Web & Katalog Digital',
    clientTag: 'Digitalisasi Bengkel & Salon Mobil Lokal',
    summary:
      'Katalog layanan detailing & audio mobil yang tadinya cuma gambar PDF statis diubah jadi website mobile-first interaktif + booking WhatsApp 1-tap.',
    problem:
      'Calon customer bengkel sering bingung bandingin paket coating & audio dari gambar IG — ujung-ujungnya admin capek jawab pertanyaan harga yang sama berkali-kali.',
    solution: [
      'Katalog layanan rapi per tipe mobil (City Car, SUV, MPV) yang enak discroll di HP',
      'Simulasi paket instan yang langsung ngerangkai pesan booking WhatsApp siap kirim',
      'Lengkap dengan Google Maps, jam buka, & galeri pengerjaan',
    ],
    metrics: [
      { label: 'Load Mobile', value: '< 1.2 dtk' },
      { label: 'Alur Order', value: '1-Tap WA' },
      { label: 'Platform', value: 'Desktop + HP' },
    ],
    stackOrDeliverables: ['Conversion Landing Page', 'Interactive Catalog', 'Booking WA Pre-fill', 'Mobile-First UI'],
    visualType: 'automotive-web',
  },
  {
    id: 'catatpintar-ai',
    title: 'CatatPintar AI',
    category: 'Web & App',
    typeBadge: 'AI WebApp',
    clientTag: 'Ubah Catatan Panjang → Ringkasan & Kuis dalam Hitungan Detik',
    summary:
      'WebApp berbasis AI buat ngubah catatan meeting, materi belajar, atau dokumen panjang jadi ringkasan inti, action items, & kuis latihan otomatis.',
    problem:
      'Habis meeting atau baca materi panjang, sering makan waktu lama cuma buat ngerapiin catatan dan bikin bahan review manual.',
    solution: [
      'Cukup paste catatan mentah, AI langsung olah dalam ~3 detik',
      'Output 3 mode: Ringkasan Eksekutif, Action Items, & Kuis Pilihan Ganda',
      'Ringan di browser HP & desktop, nggak perlu install aplikasi berat',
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
    clientTag: 'CS Otomatis Jalur Resmi & Auto-Booking 24/7',
    summary:
      'Setup bot CS lintas WhatsApp Cloud API Resmi (aman dari banned Meta) & Telegram Bot Unlimited — fast-response 24/7 dan otomatis rekap lead ke Google Sheets.',
    problem:
      'Chat masuk malam hari sering nggak kebalas dan buyer keburu pindah ke kompetitor. Sementara pakai bot WA abal-abal malah bikin nomor bisnis rawan diblokir.',
    solution: [
      'Pakai jalur resmi: WhatsApp Cloud API (free-tier 1.000 chat/bln) + Telegram Bot Unlimited',
      'Nama, kebutuhan, & jadwal booking langsung tercatat otomatis di Google Sheets klien',
      'Kalau pertanyaan butuh sentuhan manusia, bot langsung oper ke admin lengkap dengan ringkasannya',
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
    clientTag: 'Foto HP Mentah → Feed Carousel & Video 9:16 Siap Iklan',
    summary:
      'Ngerombak foto HP seadanya jadi visual produk yang niat dan layak jual — dari Image Polish, Carousel storytelling, sampai video AI Virtual UGC 9:16.',
    problem:
      'Produk sebenarnya bagus, tapi kalah klik di feed & marketplace karena foto HP seadanya dan belum punya video hook yang nendang.',
    solution: [
      'Poles lighting, background, & tipografi tanpa ngubah bentuk asli produknya',
      'Carousel edukasi 5-slide dengan struktur Hook → Bukti → CTA',
      'Video vertikal 9:16 gaya UGC (subtitle dinamis, VO natural, SFX) siap gas buat Ads',
    ],
    metrics: [
      { label: 'Bahan Klien', value: 'Cukup Foto HP' },
      { label: 'Format', value: '1:1, 4:5, 9:16' },
      { label: 'Pengerjaan', value: '2–4 Hari' },
    ],
    stackOrDeliverables: ['10 Image Polish', 'Carousel Express', 'AI Virtual UGC 9:16', 'Dynamic Subtitles & SFX'],
    visualType: 'visual-ugc',
  },
];

export const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Pilih Paket & Kirim Bahan',
    description:
      'Pilih paket atau utak-atik kalkulator dulu, terus kirim foto HP, poin teks, atau kebutuhan sistemnya lewat WA/Telegram. Santai, nggak perlu brief ribet.',
    owner: 'Kamu + YaniTech',
    accent: false,
  },
  {
    num: '02',
    title: 'Kita Kerjain (2–7 Hari)',
    description:
      'AI bantu kerjaan makin ngebut, tim YaniTech yang pegang rasa desain, pacing video, logika bot resmi, & kualitas akhirnya biar nggak kelihatan kaku.',
    owner: 'YaniTech + AI',
    accent: true,
  },
  {
    num: '03',
    title: 'Cek Preview & Revisi',
    description:
      'Kamu langsung cek hasilnya (termasuk tes bot & tampilan di HP). Ada yang kurang sreg? Kita poles sesuai jatah revisi sampai mantap.',
    owner: 'Kamu + YaniTech',
    accent: false,
  },
  {
    num: '04',
    title: 'Go-Live & Siap Jualan',
    description:
      'File HD dikirim, website tayang (free-tier siap pakai), atau Bot CS resmi aktif 24/7 atas nama akun bisnismu 100%.',
    owner: 'YaniTech',
    accent: false,
  },
];

export const FAQS = [
  {
    q: 'Untuk Paket Hemat, foto atau videonya harus pakai kamera mahal?',
    a: 'Nggak perlu sama sekali. Buat 10 Image Polish, Carousel Express, sampai UGC Express Edit, cukup kirim foto atau rekaman dari HP yang cahayanya jelas. Sisanya biar tim YaniTech yang rapihin visual, pacing, subtitle, sampai voiceover-nya.',
  },
  {
    q: 'Bedanya UGC Express Edit sama AI Virtual UGC apa sih?',
    a: 'Simpelnya: UGC Express Edit itu kita ngedit rekaman HP mentah dari kamu biar jadi video review yang rapi dan siap iklan. Kalau AI Virtual UGC, kamu cukup kirim foto produk aja — kita bikinin videonya pakai presenter AI realistis atau animasi produk + VO natural tanpa perlu syuting.',
  },
  {
    q: 'Bot CS WhatsApp-nya aman dari banned nggak? Terus gimana soal biaya kuota?',
    a: 'Aman, karena YaniTech cuma pakai jalur resmi: Telegram Bot (gratis & unlimited) atau WhatsApp Cloud API Resmi dari Meta. Meta sendiri udah kasih kuota gratis 1.000 balasan pesan layanan/bulan — lebih dari cukup buat skala UMKM awal. Kalau nanti chat-mu tembus di atas kuota gratis atau pakai AI/server kustom, bayarnya langsung lewat akunmu sendiri.',
  },
  {
    q: 'Harga paket udah termasuk domain, hosting, atau biaya pihak ketiga lainnya belum?',
    a: 'Semua harga di web ini adalah biaya Jasa Produksi, Setup, atau Pengembangan dari YaniTech. Buat website & kalkulator, deploy di free-tier (Vercel/Netlify) udah gratis termasuk di dalamnya. Sedangkan domain kustom (.com/.id), hosting berbayar, kuota WA di atas 1.000 chat/bln, token AI berbayar, atau daftar Google Play Console / Apple Developer Program ditanggung langsung oleh klien biar 100% aset & akun tetap atas nama bisnismu.',
  },
  {
    q: 'Angka di Kalkulator itu udah harga fix atau masih bisa disesuaikan?',
    a: 'Kalkulator itu buat kasih gambaran budget transparan di awal biar kamu nggak nebak-nebak. Sebelum mulai produksi, kita selalu konfirmasi ulang scope, harga final, & estimasi selesai lewat WA/Telegram — no biaya dadakan di belakang.',
  },
];
