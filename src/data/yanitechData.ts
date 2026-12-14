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
    label: 'Content Studio & Storytelling',
    shortLabel: 'Content Studio',
    tagline: 'Visual & cerita yang bikin audiens ngerasa "eh, ini gue banget" — bukan sekadar lewat.',
    summary:
      'Dari Image Set, Carousel yang layak di-save, Video Reels/TikTok 9:16, UGC tanpa ribet syuting, sampai handle kalender konten bulanan biar brand kamu konsisten hadir dan gampang diinget.',
  },
  {
    id: 'automation',
    number: '02',
    label: 'Connected AI Bot & Calculator',
    shortLabel: 'AI Bot & Calculator',
    tagline: 'Respon cepet 24/7 tanpa kehilangan rasa manusiawi, lead masuk langsung rapi.',
    summary:
      'Setup Bot CS lewat jalur resmi — Telegram Bot (Unlimited) & WhatsApp Cloud API Resmi (aman dari banned Meta, free-tier 1.000 chat/bln) — nyambung ke Google Sheets plus kalkulator harga biar buyer bisa eksplor sendiri tanpa sungkan.',
  },
  {
    id: 'webapp',
    number: '03',
    label: 'Web & App Experience',
    shortLabel: 'Web & Apps',
    tagline: 'Touchpoint digital yang bikin orang paham dalam 5 detik, percaya, lalu klik order.',
    summary:
      'Dari bio-link mini catalog, conversion landing page, website bisnis (udah termasuk deploy free-tier Vercel/Netlify), sampai aplikasi simpel buat Web, Android & iOS yang beneran kepake harian.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'image-set',
    pillar: 'content',
    code: '01.A',
    title: 'Image Set',
    subtitle: 'Foto HP seadanya disulap jadi visual yang bikin brand kamu kerasa beda',
    description:
      'Orang nge-judge kualitas produk kamu dalam 2 detik pertama di feed. Foto HP yang tadinya biasa aja kita poles jadi clean, lighting enak dilihat, dan punya vibe brand yang konsisten.',
    highlights: [
      'Warna, layout, & karakter visual seragam biar brand gampang dikenali',
      'Siap tayang buat IG Feed, Story, sampai etalase Marketplace',
      'Nggak perlu sewa studio — kirim aja foto dari HP',
      'Include maks. 2x revisi minor sampai kamu beneran sreg',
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
    subtitle: 'Slide storytelling & edukasi yang bikin orang nge-save lalu share ke temennya',
    description:
      'Daripada hard-selling yang bikin orang males baca, poin materi mentahmu kita racik jadi carousel yang ngalir: hook kena di slide 1, isi daging yang relate, dan closing halus di akhir.',
    highlights: [
      'Alur Hook → Insight yang Relate → Soft CTA yang nggak maksa',
      'Tipografi lega & enak dibaca di layar HP, anti bikin mata lelah',
      'Bisa request rasio 4:5 (IG) atau 9:16 (TikTok Photo)',
      'Kamu cukup kirim poin kasar & foto, sisanya kita yang rapihin',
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
    subtitle: 'Reels/TikTok 9:16 & explainer 16:9 yang pacing-nya nempel sampai detik terakhir',
    description:
      'Editing & produksi video pendek yang nggak bertele-tele. Pacing tajam, voiceover natural, plus sound design (SFX) yang bikin penonton betah nonton habis dan kepo cek bio kamu.',
    highlights: [
      'Format vertikal 9:16 (30–60 dtk) & landscape 16:9',
      'Skrip to-the-point yang ngomongin masalah nyata audiens',
      'Voiceover jernih + SFX & BGM yang klop sama personality brand',
      'Bebas coba satuan dulu atau langsung paket bulanan',
    ],
    startingPrice: 'Mulai Rp 350.000 / video',
    turnaround: '3–4 Hari Kerja',
    ctaPackageName: 'Video Production (9:16 / 16:9)',
  },
  {
    id: 'ugc-video',
    pillar: 'content',
    code: '01.D',
    title: 'UGC Video (Edit & AI-Enhanced — No Ribet Syuting)',
    subtitle: 'Gaya review jujur yang terasa organik buat Ads & feed harian',
    description:
      'Audience zaman sekarang lebih percaya cerita orang dibanding iklan kaku. Mau bikin video gaya review/UGC buat Meta Ads atau TikTok tapi nggak sempat syuting & cari talent? Pilih aja 2 mode ini:',
    subModes: [
      {
        name: 'UGC Express Edit',
        detail:
          'Rekaman mentah HP dari kamu kita potong & poles jadi video review natural (Hook – Problem – Solution – CTA) lengkap sama subtitle dinamis & SFX.',
      },
      {
        name: 'AI Virtual UGC & Product Showcase',
        detail:
          'Lagi sibuk dan belum sempat take video? Kita bikinin pakai presenter/avatar AI yang natural atau animasi produk dari foto doang + naskah hook & VO yang nggak kaku.',
      },
    ],
    highlights: [
      'Hemat budget — zero biaya sewa studio & talent mahal',
      'Struktur cerita Hook – Problem – Solution – CTA yang bikin penasaran',
      'Subtitle kontras tinggi biar tetap kebaca walau nonton mode mute',
      'Cocok buat paid ads maupun konten organik harian',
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
    subtitle: 'Kalender, caption, & jadwal upload jalan rutin — biar brand kamu nggak ghosting audiens',
    description:
      'Brand yang dipercaya itu yang selalu hadir konsisten, bukan muncul pas lagi butuh jualan doang. Kita pegang ritme kontenmu tiap minggu biar kamu bisa fokus urus bisnis & produk.',
    highlights: [
      'Kalender konten bulanan yang nyambung sama momen & promo brand',
      'Caption conversational yang mancing komen + hashtag relevan',
      'Penjadwalan upload rutin (IG, TikTok, Shorts)',
      'Evaluasi bareng tiap bulan biar konten bulan depan makin ngena',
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
    subtitle: 'Bales chat 24/7 lewat jalur resmi + auto-rekap lead ke Sheets',
    description:
      'Jangan sampai calon buyer yang lagi semangat-semangatnya nanya jam 11 malam malah kabur gara-gara dicuekin. Bot CS resmi (WA Cloud API & Telegram) langsung nyapa ramah dalam sedetik, catat data ke Google Sheets, dan oper ke admin kalau butuh obrolan personal.',
    highlights: [
      '100% jalur resmi: WA Cloud API (free 1.000 chat layanan/bln) & Telegram (Unlimited) — aman dari banned',
      'Auto-jawab harga, lokasi, jam buka, & katalog 24/7 dengan bahasa ramah',
      'Data prospek & jadwal booking otomatis rapi di Google Sheets kamu',
      'Seamless handover ke admin manusia kapan aja biar tetap ada human touch',
    ],
    startingPrice: 'Jasa Setup Rp 650rb (FAQ) / Rp 2,8jt (Omni-CS)',
    turnaround: '3–7 Hari Kerja',
    ctaPackageName: 'Jasa Setup Bot CS (WA Cloud API / Telegram)',
    disclaimer:
      '*Ini murni biaya Jasa Setup (Sekali Bayar) dari YaniTech. Pakai Official API biar nomormu aman dari blokir. Kuota WA di atas 1.000 chat/bln, token AI berbayar, atau VPS kustom ditanggung langsung lewat akun klien.',
  },
  {
    id: 'custom-calculator',
    pillar: 'automation',
    code: '02.B',
    title: 'Custom Interactive Calculator',
    subtitle: 'Biar calon buyer bebas simulasi harga sendiri tanpa rasa sungkan "nanya doang"',
    description:
      'Banyak buyer sebenarnya minat, tapi malu nanya harga karena takut di-follow up maksa. Kasih mereka kalkulator interaktif di web: bebas pilih paket, lihat estimasi real-time, lalu 1 klik kirim rinciannya ke WA admin saat udah mantap.',
    highlights: [
      'Logika harga fleksibel (slider, qty, add-on, paket, sampai cicilan)',
      'Estimasi biaya & waktu kerja langsung update real-time',
      '1-klik kirim rincian pilihan ke WhatsApp admin tanpa ketik ulang',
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
    subtitle: 'Dari bio-link catalog sampai landing page yang bikin visitor betah lalu order',
    description:
      'Website yang ngebut, enak dibaca di HP, dan langsung ngejelasin kenapa produkmu layak dipilih. Nggak cuma bikin tampilan lebih kredibel di mata buyer, tapi juga siap ditemuin di Google & AI search.',
    highlights: [
      'Mobile-first, super ringan, & visual clean yang naikin trust',
      'Copywriting ngalir fokus konversi + tombol WA langsung nyambung',
      'Deploy gratis di free-tier (Vercel/Netlify) udah termasuk',
      'SEO dasar & struktur data siap terbaca Google maupun AI (GEO)',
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
    subtitle: 'Tools operasional, sistem booking, & micro AI apps yang beneran ngebantu kerja harian',
    description:
      'Nggak perlu fitur ribet yang ujung-ujungnya nggak kepake. Kita rakit aplikasi simpel yang pas sama alur kerja tim & pelangganmu — bisa jalan di browser (WebApp) sampai HP Android & iOS.',
    highlights: [
      'Cocok buat catat transaksi, stok, kasir ringan, atau booking jadwal',
      'Bisa tambahin micro-tools AI biar kerja tim makin sat-set',
      'Support WebApp (PWA), Android, & iOS',
      'Include panduan pakai & dampingan awal sampai tim nyaman',
    ],
    startingPrice: 'Jasa Pengembangan Mulai Rp 4.500.000',
    turnaround: '10–21 Hari Kerja',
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
    audience: 'Buat kamu yang udah punya ide/poin materi, tinggal dibikin enak dibaca & layak di-save',
    priceLabel: 'Rp 300.000',
    priceNote: 'Jasa Produksi · 2 carousel',
    turnaround: '2–3 Hari Kerja',
    features: [
      '2 Carousel (maks. 5 slide / carousel)',
      'Foto, konsep, & poin teks dari kamu',
      'Layout, tipografi, & alur cerita dipoles siap upload',
      'Maks. 2x revisi minor sampai pas',
    ],
    waMessage:
      'Halo YaniTech, saya mau ambil *Carousel Express (Rp 300.000)*. Kirim bahannya lewat mana ya?',
  },
  {
    id: 'image-polish',
    tier: 'hemat',
    name: '10 Image Polish',
    audience: 'Buat online shop, F&B, & brand lokal yang pengen foto HP-nya kelihatan niat & pro',
    priceLabel: 'Rp 300.000',
    priceNote: 'Jasa Produksi · 10 gambar',
    turnaround: '2–3 Hari Kerja',
    features: [
      'Edit & poles 10 foto produk/promo dari bahan HP kamu',
      'Vibe & frame brand seragam biar feed langsung naik kelas',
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
    audience: 'Udah punya rekaman mentah HP? Kita edit jadi video gaya review yang siap tarik perhatian',
    priceLabel: 'Rp 350.000',
    priceNote: 'Jasa Produksi · 1 video (30–60 dtk)',
    turnaround: '2–3 Hari Kerja',
    features: [
      'Edit 1 video vertikal 9:16 (Reels/TikTok/Shorts)',
      'Diolah dari rekaman mentah HP kamu',
      'Alur Hook – Story – CTA + subtitle dinamis yang nempel',
      'Voiceover jernih & sound design (SFX)',
    ],
    waMessage:
      'Halo YaniTech, saya mau coba *Short Video / UGC Express Edit (Rp 350.000)*. Boleh kirim rekaman mentahnya?',
  },
  {
    id: 'ai-virtual-ugc',
    tier: 'hemat',
    name: 'AI Virtual UGC / Product Showcase',
    audience: 'Pengen punya video iklan yang relate tapi nggak sempat syuting & ribet cari talent',
    priceLabel: 'Rp 450.000',
    priceNote: 'Jasa Produksi · 1 video (9:16)',
    badge: 'Paling Laris',
    turnaround: '2–4 Hari Kerja',
    features: [
      '1 video vertikal 9:16 pakai presenter AI natural / animasi foto produk',
      'Naskah hook conversational + voiceover yang nggak kaku',
      'Zero syuting — cukup kirim foto produk aja',
      'Siap jalan buat paid ads maupun feed organik',
    ],
    waMessage:
      'Halo YaniTech, tertarik nih sama *AI Virtual UGC / Product Showcase (Rp 450.000)*. Bisa ngobrol konsepnya?',
  },
  {
    id: 'biolink-catalog',
    tier: 'hemat',
    name: 'Bio-Link & Mini Catalog Page',
    audience: 'Upgrade dari link bio standar biar begitu orang klik dari IG, langsung kelihatan serius & rapi',
    priceLabel: 'Rp 500.000',
    priceNote: 'Jasa Pengembangan (Sekali Bayar)',
    turnaround: '2–3 Hari Kerja',
    features: [
      'Mini catalog 1 layar khusus mobile-first',
      'Daftar produk/jasa + harga & story singkat brand kamu',
      'Tombol order langsung nyambung ke WhatsApp',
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
    audience: 'Stok konten feed 1–2 minggu langsung beres, tampil seragam, lebih irit Rp 50rb',
    priceLabel: 'Rp 550.000',
    priceNote: 'Jasa Produksi · paket combo',
    savings: 'Hemat Rp 50rb',
    turnaround: '3–4 Hari Kerja',
    features: [
      '2 Carousel Express (maks. 5 slide / carousel)',
      '10 Image Polish + bonus 2 Story 9:16',
      'Warna & gaya visual feed seragam biar brand makin nempel',
      'Maks. 2x revisi minor',
    ],
    waMessage:
      'Halo YaniTech, saya mau ambil *Combo Hemat Visual (Rp 550.000)* (2 Carousel + 10 Image Polish).',
  },
  {
    id: 'bot-faq-basic',
    tier: 'hemat',
    name: 'Bot Auto-Reply FAQ Dasar',
    audience: 'Capek balas chat pertanyaan yang sama terus tiap hari, apalagi pas lagi sibuk atau malam?',
    priceLabel: 'Rp 650.000',
    priceNote: 'Jasa Setup (Sekali Bayar)',
    turnaround: '3–4 Hari Kerja',
    features: [
      'Penjawab ramah 24/7 via Telegram Bot atau WhatsApp Cloud API Resmi',
      'Gratis kuota 1.000 balasan pesan layanan/bln (WA Resmi) atau Unlimited (Telegram)',
      'Hingga 10 alur FAQ rapi (harga, alamat, jam buka, cara order)',
      'Panduan lengkap biar kamu bisa update jawaban sendiri kapan aja',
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
    audience: 'Cocok buat jasa, bengkel, kontraktor, & F&B yang harganya variatif biar buyer bisa hitung sendiri',
    priceLabel: 'Rp 650.000',
    priceNote: 'Jasa Pengembangan (Sekali Bayar)',
    turnaround: '3–4 Hari Kerja',
    features: [
      '1 kalkulator simulasi harga / paket interaktif',
      'Bisa ditanam di web atau dibagiin lewat link mandiri',
      'Estimasi otomatis + tombol 1-klik kirim rincian ke WA',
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
    audience: 'Butuh rumah digital 1 halaman yang cepat jadi buat langsung terima traffic iklan & medsos',
    priceLabel: 'Rp 850rb – 1jt',
    priceNote: 'Jasa Pengembangan (Sekali Bayar · Bahan Klien)',
    badge: 'Best Value UMKM',
    highlighted: true,
    turnaround: '3–4 Hari Kerja',
    features: [
      'Website 1 halaman lengkap (Hero, Layanan, Galeri, Maps, CTA WA)',
      'Alur baca fokus bangun trust & bikin klik order kerasa effortless',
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
    audience: 'Buat brand yang mau konsisten hadir tiap minggu biar makin dipercaya & diinget audiens',
    priceLabel: 'Rp 3.200.000',
    priceNote: 'Jasa Produksi & Manajemen / bulan',
    turnaround: 'Siklus Bulanan',
    features: [
      '12 Image Set siap posting dengan karakter brand konsisten',
      '4 Carousel Set edukasi & storytelling yang layak di-save',
      '4 Video Pendek (9:16 Reels/TikTok/Shorts)',
      'Kalender konten, caption ngalir, & jadwal upload beres semua',
    ],
    waMessage:
      'Halo YaniTech, saya mau tanya soal *Content Growth Retainer (Rp 3.200.000/bulan)* buat brand kami.',
  },
  {
    id: 'omni-cs-system',
    tier: 'growth',
    name: 'Omni-CS & Lead System',
    audience: 'Chat harian udah mulai ramai di WA & Telegram? Biar bot resmi yang sambut dulu, tim tinggal closing',
    priceLabel: 'Rp 2.800.000',
    priceNote: 'Jasa Setup (Sekali Bayar)',
    turnaround: '5–7 Hari Kerja',
    features: [
      'Bot CS resmi lintas kanal (WhatsApp Cloud API Resmi + Telegram Unlimited)',
      'Free kuota 1.000 chat layanan/bln (WA Resmi), katalog, & alur booking',
      'Auto-catat data prospek rapi ke Google Sheets milikmu',
      'Handover mulus ke admin manusia kalau ada request spesial',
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
    audience: 'Buat bisnis jasa, klinik, bengkel, & agensi yang mau tampil makin kredibel & transparan',
    priceLabel: 'Rp 3,5jt – 5jt',
    priceNote: 'Jasa Pengembangan (Sekali Bayar)',
    turnaround: '7–14 Hari Kerja',
    features: [
      'Website multi-halaman pro & siap SEO / AI Search (GEO)',
      'Kalkulator simulasi harga / paket custom tertanam langsung di web',
      'Deploy gratis di free-tier (Vercel/Netlify) + integrasi WA',
      'Desain modern yang enak dipakai di HP maupun laptop',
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
    audience: 'Butuh tools internal, sistem booking, kasir ringan, atau AI app yang beneran kepake tim',
    priceLabel: 'Mulai Rp 4.500.000',
    priceNote: 'Jasa Pengembangan (Sesuai Kompleksitas)',
    turnaround: '10–21 Hari Kerja',
    features: [
      'Aplikasi pencatatan internal, booking jadwal, atau kasir ringan',
      'Bisa selipin fitur AI praktis sesuai kebutuhan kerja harian',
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
    audience: 'Jalan pintas paling masuk akal: brand tampil meyakinkan + chat langsung fast-response 24/7',
    priceLabel: 'Rp 3.650.000',
    priceNote: 'Jasa Produksi & Setup (Sekali Bayar)',
    badge: 'Bundle Favorit',
    savings: 'Hemat Rp 900rb',
    highlighted: true,
    turnaround: '5–7 Hari Kerja',
    features: [
      'Conversion Landing Page siap terima traffic (include deploy free-tier Vercel/Netlify)',
      '10 Image Set visual produk/layanan yang konsisten',
      'Smart FAQ Bot 24/7 (Telegram Unlimited atau WA Cloud API Resmi — free 1.000 chat/bln)',
      'Tombol CTA web langsung nyambung mulus ke alur Bot CS resmi',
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
    audience: 'Customer journey lengkap dari A sampai Z: dari video scroll-stopper, hitung harga, sampai closing 24/7',
    priceLabel: 'Rp 6.200.000',
    priceNote: 'Jasa Produksi & Setup Full-Funnel',
    badge: 'Flagship Full-Funnel',
    savings: 'Hemat Rp 1,6jt',
    highlighted: true,
    flagship: true,
    turnaround: '10–14 Hari Kerja',
    features: [
      'Website Bisnis + Custom Calculator (include deploy free-tier Vercel/Netlify)',
      'Omni-CS Bot Resmi (WA Cloud API + Telegram Unlimited + Google Sheets)',
      '4 Video Pendek (9:16) / AI Virtual UGC yang siap narik perhatian',
      'Alur omnichannel nyambung end-to-end dari lihat konten sampai order',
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
    audience: 'Mau bebas racik sendiri komposisi Image, Carousel, Video, & AI UGC sesuai campaign bulanan',
    priceLabel: 'Mulai Rp 1,5jt',
    priceNote: 'Jasa Produksi Bulanan (Kuota & Format Custom)',
    badge: 'Fleksibel / Bulan',
    turnaround: 'Siklus Bulanan',
    features: [
      'Bebas mix jumlah Image Set, Carousel, Video 9:16, & AI Virtual UGC',
      'Kalender konten ngikutin ritme promo & cerita bulanan brand kamu',
      'Caption siap upload + opsi sekalian kita bantu jadwalkan',
      'Review santai tiap bulan biar engagement & trust makin naik',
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
    audience: 'Biar Bot CS, list promo, & web kamu selalu fresh & jalan mulus tanpa kamu harus ngulik teknis',
    priceLabel: 'Mulai Rp 350rb',
    priceNote: 'Jasa Pemeliharaan & Update / bulan',
    badge: 'Maintenance Retainer',
    turnaround: 'Support Rutin Bulanan',
    features: [
      'Update harga, promo bulanan, katalog produk, & alur FAQ Bot CS (WA/Telegram)',
      'Pantau webhook, auto-reply, & sync Google Sheets biar nol kendala',
      'Update minor teks/banner promo di Landing Page atau Kalkulator',
      'Support prioritas langsung via WA/Telegram kalau ada yang mau diubah',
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
    audience: 'Punya ide atau kebutuhan unik di luar paket? Kita rakit bareng dari nol sesuai alur bisnismu',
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
      'Katalog detailing & audio mobil yang tadinya cuma gambar PDF statis diubah jadi pengalaman mobile-first interaktif + booking WA 1-tap — bikin customer gampang milih tanpa bingung.',
    problem:
      'Calon customer bengkel sering pusing bandingin paket coating & audio dari gambar IG — ujung-ujungnya admin capek jawab pertanyaan harga yang sama terus, sementara buyer keburu males nunggu.',
    solution: [
      'Katalog layanan rapi per tipe mobil (City Car, SUV, MPV) yang enak discroll di HP',
      'Simulasi paket instan yang langsung ngerangkai pesan booking WhatsApp siap kirim',
      'Lengkap sama Google Maps, jam buka, & galeri hasil kerja buat naikin trust',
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
      'WebApp AI praktis buat ngubah catatan meeting, materi belajar, atau dokumen panjang jadi ringkasan inti, action items, & kuis latihan otomatis — tanpa ribet install apa-apa.',
    problem:
      'Habis meeting atau baca materi berlembar-lembar, sering habis waktu cuma buat ngerapiin catatan dan bikin bahan review manual.',
    solution: [
      'Cukup paste catatan mentah, AI langsung olah rapi dalam ~3 detik',
      'Output 3 mode: Ringkasan Eksekutif, Action Items, & Kuis Pilihan Ganda',
      'Ringan di browser HP & desktop, langsung pakai kapan aja',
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
      'Setup bot CS lintas WhatsApp Cloud API Resmi (aman dari banned Meta) & Telegram Bot Unlimited — nyapa buyer dalam sedetik, rekap lead ke Sheets, dan tetap mulus oper ke admin.',
    problem:
      'Chat masuk malam hari sering nggak kebalas dan buyer keburu pindah ke sebelah. Sementara pakai bot WA nggak resmi malah bikin nomor bisnis rawan diblokir.',
    solution: [
      'Pakai jalur resmi: WhatsApp Cloud API (free-tier 1.000 chat/bln) + Telegram Bot Unlimited',
      'Nama, kebutuhan, & jadwal booking langsung masuk rapi ke Google Sheets klien',
      'Kalau obrolan butuh sentuhan manusia, bot langsung oper ke admin lengkap sama ringkasannya',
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
      'Ngerombak foto HP seadanya jadi visual produk yang punya karakter & layak jual — dari Image Polish, Carousel storytelling, sampai video AI Virtual UGC 9:16.',
    problem:
      'Produknya sebenarnya juara, tapi kalah klik di feed & marketplace karena fotonya kurang greget dan belum punya video hook yang bikin orang berhenti scroll.',
    solution: [
      'Poles lighting, background, & tipografi tanpa ngubah bentuk asli produknya',
      'Carousel edukasi 5-slide dengan alur Hook → Bukti → Soft CTA',
      'Video vertikal 9:16 gaya UGC (subtitle dinamis, VO natural, SFX) siap jalan buat Ads',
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
    title: 'Spill Kebutuhan & Kirim Bahan',
    description:
      'Pilih paket atau mainin kalkulator dulu, terus kirim foto HP, poin teks, atau cerita bisnismu lewat WA/Telegram. Santai aja, nggak perlu bikin brief ribet.',
    owner: 'Kamu + YaniTech',
    accent: false,
  },
  {
    num: '02',
    title: 'Kita Racik Rasa & Sistemnya (2–7 Hari)',
    description:
      'AI bantu eksekusinya sat-set, tapi tim YaniTech yang pegang rasa visual, alur cerita, logika bot resmi, & quality check biar hasilnya tetap kerasa manusiawi — bukan template robot.',
    owner: 'YaniTech + AI',
    accent: true,
  },
  {
    num: '03',
    title: 'Preview & Poles Bareng',
    description:
      'Kamu cek langsung hasilnya (termasuk tes klik bot & tampilan di HP). Ada yang kurang sreg? Kita poles sesuai jatah revisi sampai beneran klik sama vibe brand kamu.',
    owner: 'Kamu + YaniTech',
    accent: false,
  },
  {
    num: '04',
    title: 'Go-Live & Siap Jualan 24/7',
    description:
      'File HD dikirim, website tayang (free-tier siap pakai), atau Bot CS resmi aktif 24/7 atas nama akun bisnismu 100%. Tinggal fokus layanin order masuk.',
    owner: 'YaniTech',
    accent: false,
  },
];

export const FAQS = [
  {
    q: 'Buat Paket Hemat, foto atau videonya wajib pakai kamera mahal nggak?',
    a: 'Sama sekali nggak perlu. Buat 10 Image Polish, Carousel Express, sampai UGC Express Edit, cukup kirim foto atau rekaman dari HP yang cahayanya jelas. Sisanya biar tim YaniTech yang beresin rasa visual, pacing, subtitle, sampai voiceover-nya.',
  },
  {
    q: 'Bedanya UGC Express Edit sama AI Virtual UGC apa sih?',
    a: 'Simpelnya gini: di UGC Express Edit, kamu kirim rekaman mentah HP terus kita edit jadi video gaya review yang rapi & siap iklan. Kalau AI Virtual UGC, kamu cukup kirim foto produk doang — kita bikinin videonya pakai presenter AI yang natural atau animasi produk + VO yang enak didenger, zero ribet syuting.',
  },
  {
    q: 'Bot CS WhatsApp-nya aman dari banned nggak? Terus biaya kuotanya gimana?',
    a: 'Aman banget, karena YaniTech cuma pakai jalur resmi: Telegram Bot (gratis & unlimited) atau WhatsApp Cloud API Resmi dari Meta. Meta sendiri udah kasih free-tier 1.000 balasan pesan layanan/bulan — lega banget buat skala UMKM awal. Kalau nanti chat kamu rame banget di atas kuota gratis atau pakai AI/server kustom, bayarnya langsung lewat akun bisnismu sendiri.',
  },
  {
    q: 'Harga paket udah termasuk domain, hosting, atau biaya pihak ketiga belum?',
    a: 'Biar fair dari awal: semua harga di sini murni biaya Jasa Produksi, Setup, atau Pengembangan dari YaniTech. Buat website & kalkulator, deploy di free-tier (Vercel/Netlify) udah gratis termasuk di dalamnya. Sedangkan domain kustom (.com/.id), hosting berbayar, kuota WA di atas 1.000 chat/bln, token AI berbayar, atau daftar Google Play Console / Apple Developer Program ditanggung langsung oleh kamu biar 100% akun & aset tetap atas nama brand sendiri.',
  },
  {
    q: 'Angka di Kalkulator itu udah harga fix atau masih bisa ngobrol lagi?',
    a: 'Kalkulator itu buat ngasih gambaran budget yang jujur di awal biar kamu nggak perlu nebak-nebak atau sungkan nanya. Sebelum kita mulai kerja, kita selalu obrolin & konfirmasi ulang scope, harga final, & estimasi beres lewat WA/Telegram — zero biaya dadakan di belakang.',
  },
];
