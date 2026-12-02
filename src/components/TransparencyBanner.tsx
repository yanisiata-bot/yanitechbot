import React from 'react';
import { ShieldCheck, KeyRound } from 'lucide-react';

interface TransparencyBannerProps {
  compact?: boolean;
  className?: string;
}

export const TransparencyBanner: React.FC<TransparencyBannerProps> = ({
  compact = false,
  className = '',
}) => {
  return (
    <aside
      data-yt-card="true"
      aria-label="Catatan Transparansi Layanan dan Pihak Ketiga"
      className={`rounded-editorial bg-gradient-to-r from-[#162038]/60 via-[#181D3D]/60 to-[#162038]/60 border border-[#9B5CFF]/35 shadow-yt-card ${
        compact ? 'p-4 sm:p-5' : 'p-5 sm:p-7'
      } ${className}`}
    >
      <div className="flex items-center gap-2.5 mb-4">
        <span
          className="w-7 h-[2px] bg-gradient-to-r from-[#E87A2B] via-[#9B5CFF] to-[#00D4FF]"
          aria-hidden="true"
        />
        <p className="font-head font-bold text-xs uppercase tracking-[0.14em] text-[#C49BFF]">
          Jelas dari Awal · Transparansi Biaya &amp; Pihak Ketiga
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div className="flex items-start gap-3">
          <span className="w-9 h-9 rounded-editorial bg-[#0A1128] border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF] shrink-0 mt-0.5">
            <ShieldCheck className="w-4 h-4" />
          </span>
          <div>
            <h3 className="font-head font-bold text-sm sm:text-[0.95rem] text-white">
              No Hidden Cost — Murni Biaya Jasa
            </h3>
            <p className="mt-1 text-xs sm:text-[0.86rem] text-slate-300 leading-relaxed">
              Semua angka di atas adalah{' '}
              <strong className="text-white">biaya jasa produksi, setup, &amp; pengembangan</strong>{' '}
              dari YaniTech — belum termasuk biaya pihak ketiga seperti domain kustom (
              <code className="text-[#00D4FF] font-mono">.com/.id</code>), hosting berbayar,
              VPS, token AI berbayar, kuota WhatsApp Cloud API di atas free-tier, atau daftar akun
              Google Play Console / Apple Developer Program kalau pemakaianmu melebihi paket gratis.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="w-9 h-9 rounded-editorial bg-[#0A1128] border border-[#9E9E9E]/30 flex items-center justify-center text-[#E3A466] shrink-0 mt-0.5">
            <KeyRound className="w-4 h-4" />
          </span>
          <div>
            <h3 className="font-head font-bold text-sm sm:text-[0.95rem] text-white">
              100% Akun &amp; Aset Atas Nama Bisnismu
            </h3>
            <p className="mt-1 text-xs sm:text-[0.86rem] text-slate-300 leading-relaxed">
              Akun <strong className="text-white">WhatsApp Cloud API Resmi</strong>,{' '}
              <strong className="text-white">Telegram Bot</strong>, Domain, hosting
              (Vercel/Netlify), sampai API AI semuanya didaftarin atas nama bisnismu sendiri.
              Kontrol penuh di tanganmu, dan <em>free-tier</em> udah siap pakai buat skala UMKM awal.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
