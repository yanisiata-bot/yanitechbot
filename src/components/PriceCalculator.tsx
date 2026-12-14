import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Check,
  Clock,
  Copy,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { buildWhatsAppUrl, formatIDR } from '../utils/contact';

type WebOption = 'none' | 'lp' | 'business';
type BotOption = 'none' | 'basic' | 'omni';
type VideoType = 'edit' | 'ai_ugc';

export const PriceCalculator: React.FC = () => {
  const [carouselQty, setCarouselQty] = useState(1);
  const [imagePolishQty, setImagePolishQty] = useState(1);
  const [videoQty, setVideoQty] = useState(1);
  const [videoType, setVideoType] = useState<VideoType>('edit');
  const [webOption, setWebOption] = useState<WebOption>('none');
  const [botOption, setBotOption] = useState<BotOption>('basic');
  const [miniCalc, setMiniCalc] = useState(false);
  const [csMaintenance, setCsMaintenance] = useState(false);
  const [copied, setCopied] = useState(false);

  const videoUnitPrice = videoType === 'edit' ? 350000 : 450000;

  const { total, daysLabel, lineItems } = useMemo(() => {
    const items: { label: string; cost: number; days: number }[] = [];

    if (carouselQty > 0) {
      items.push({
        label: `Carousel Express (${carouselQty} paket = ${carouselQty * 2} carousel)`,
        cost: carouselQty * 300000,
        days: Math.min(5, 2 + (carouselQty - 1)),
      });
    }
    if (imagePolishQty > 0) {
      items.push({
        label: `10 Image Polish (${imagePolishQty} paket = ${imagePolishQty * 10} foto)`,
        cost: imagePolishQty * 300000,
        days: Math.min(5, 2 + (imagePolishQty - 1)),
      });
    }
    if (videoQty > 0) {
      const labelType =
        videoType === 'edit' ? 'UGC Express Edit' : 'AI Virtual UGC / Showcase';
      items.push({
        label: `${labelType} (${videoQty} video)`,
        cost: videoQty * videoUnitPrice,
        days: Math.min(7, 2 + videoQty),
      });
    }
    if (webOption === 'lp') {
      items.push({
        label: 'Landing Page Kilat (Jasa Pengembangan · Free-Tier Deploy)',
        cost: 850000,
        days: 4,
      });
    } else if (webOption === 'business') {
      items.push({
        label: 'Website Bisnis + Kalkulator (Jasa Pengembangan · Free-Tier Deploy)',
        cost: 3500000,
        days: 10,
      });
    }
    if (botOption === 'basic') {
      items.push({
        label: 'Bot FAQ Dasar WA Cloud API / Telegram (Jasa Setup)',
        cost: 650000,
        days: 3,
      });
    } else if (botOption === 'omni') {
      items.push({
        label: 'Omni-CS Bot WA Cloud API + Telegram (Jasa Setup)',
        cost: 2800000,
        days: 6,
      });
    }
    if (miniCalc) {
      items.push({
        label: 'Custom Mini-Calculator (Jasa Pengembangan)',
        cost: 650000,
        days: 3,
      });
    }
    if (csMaintenance) {
      items.push({
        label: 'Pemeliharaan CS Bot & Update Bulanan (Bulan ke-1)',
        cost: 350000,
        days: 1,
      });
    }

    const sum = items.reduce((acc, i) => acc + i.cost, 0);
    const maxDays = items.reduce((max, i) => Math.max(max, i.days), 0);
    const extraParallel = items.length >= 4 ? 2 : items.length >= 2 ? 1 : 0;
    const minEst = maxDays > 0 ? maxDays : 0;
    const maxEst = maxDays > 0 ? maxDays + extraParallel + 1 : 0;

    return {
      total: sum,
      daysLabel: minEst === 0 ? 'Pilih minimal 1 layanan' : `${minEst} sampai ${maxEst} Hari Kerja`,
      lineItems: items,
    };
  }, [carouselQty, imagePolishQty, videoQty, videoType, videoUnitPrice, webOption, botOption, miniCalc, csMaintenance]);

  const summaryText = useMemo(() => {
    if (lineItems.length === 0) {
      return 'Halo YaniTech, saya ingin konsultasi paket layanan yang paling pas untuk bisnis saya.';
    }
    const bullets = lineItems
      .map((item, idx) => `${idx + 1}. ${item.label}: ${formatIDR(item.cost)}`)
      .join('\n');
    return (
      `Halo YaniTech, saya baru menyusun estimasi jasa di website:\n\n` +
      `${bullets}\n\n` +
      `Total Estimasi Jasa YaniTech: *${formatIDR(total)}*\n` +
      `Estimasi Pengerjaan: ${daysLabel}\n` +
      `(Catatan: Belum termasuk biaya pihak ketiga seperti domain kustom, kuota WA API > 1.000 chat/bln, atau server/token AI berbayar)\n\n` +
      `Boleh dibantu konsultasi & konfirmasi slot pengerjaannya?`
    );
  }, [lineItems, total, daysLabel]);

  const handleReset = () => {
    setCarouselQty(0);
    setImagePolishQty(0);
    setVideoQty(0);
    setWebOption('none');
    setBotOption('none');
    setMiniCalc(false);
    setCsMaintenance(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div
      id="price-calculator"
      data-yt-card="true"
      className="rounded-editorial bg-[#162038]/60 border border-[#9E9E9E]/25 shadow-yt-card overflow-hidden flex flex-col h-full"
    >
      {/* Header */}
      <div className="p-4 sm:p-5 bg-[#111A36]/65 border-b border-[#9E9E9E]/20 flex items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-[#E3A466]">
            Interactive Demo 02
          </span>
          <h3 className="font-head font-bold text-lg text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-[#00D4FF]" />
            Kalkulator Estimasi YaniTech
          </h3>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#9E9E9E]/30 hover:border-[#00D4FF] text-xs font-head font-semibold text-slate-300 hover:text-white transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Interactive Controls */}
      <div className="p-4 sm:p-5 space-y-5 flex-1">
        {/* Counter 1: Carousel Express */}
        <div className="rounded-editorial bg-[#0A1128]/70 border border-[#9E9E9E]/20 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-head font-bold text-sm text-white">Carousel Express</p>
              <p className="text-xs text-[#9E9E9E]">Rp 300.000 / 2 carousel (maks. 5 slide)</p>
            </div>
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                aria-label="Kurangi Carousel Express"
                onClick={() => setCarouselQty((v) => Math.max(0, v - 1))}
                className="w-7 h-7 rounded-full bg-[#162038] border border-[#9E9E9E]/30 hover:border-[#00D4FF] flex items-center justify-center text-white"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center font-mono font-bold text-sm text-[#00D4FF]">
                {carouselQty}
              </span>
              <button
                type="button"
                aria-label="Tambah Carousel Express"
                onClick={() => setCarouselQty((v) => Math.min(6, v + 1))}
                className="w-7 h-7 rounded-full bg-[#162038] border border-[#9E9E9E]/30 hover:border-[#00D4FF] flex items-center justify-center text-white"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={6}
            value={carouselQty}
            aria-label="Slider jumlah paket Carousel Express"
            onChange={(e) => setCarouselQty(Number(e.target.value))}
            className="yt-slider w-full mt-3"
          />
        </div>

        {/* Counter 2: 10 Image Polish */}
        <div className="rounded-editorial bg-[#0A1128]/70 border border-[#9E9E9E]/20 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-head font-bold text-sm text-white">10 Image Polish</p>
              <p className="text-xs text-[#9E9E9E]">Rp 300.000 / 10 gambar + 2 Story 9:16</p>
            </div>
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                aria-label="Kurangi 10 Image Polish"
                onClick={() => setImagePolishQty((v) => Math.max(0, v - 1))}
                className="w-7 h-7 rounded-full bg-[#162038] border border-[#9E9E9E]/30 hover:border-[#00D4FF] flex items-center justify-center text-white"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center font-mono font-bold text-sm text-[#00D4FF]">
                {imagePolishQty}
              </span>
              <button
                type="button"
                aria-label="Tambah 10 Image Polish"
                onClick={() => setImagePolishQty((v) => Math.min(6, v + 1))}
                className="w-7 h-7 rounded-full bg-[#162038] border border-[#9E9E9E]/30 hover:border-[#00D4FF] flex items-center justify-center text-white"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={6}
            value={imagePolishQty}
            aria-label="Slider jumlah paket 10 Image Polish"
            onChange={(e) => setImagePolishQty(Number(e.target.value))}
            className="yt-slider w-full mt-3"
          />
        </div>

        {/* Counter 3: Video Edit / AI UGC */}
        <div className="rounded-editorial bg-[#0A1128]/70 border border-[#9E9E9E]/20 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-head font-bold text-sm text-white">Video Edit / AI UGC</p>
              <p className="text-xs text-[#9E9E9E]">
                {formatIDR(videoUnitPrice)} / video vertikal 9:16
              </p>
            </div>
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                aria-label="Kurangi Video"
                onClick={() => setVideoQty((v) => Math.max(0, v - 1))}
                className="w-7 h-7 rounded-full bg-[#162038] border border-[#9E9E9E]/30 hover:border-[#00D4FF] flex items-center justify-center text-white"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center font-mono font-bold text-sm text-[#00D4FF]">
                {videoQty}
              </span>
              <button
                type="button"
                aria-label="Tambah Video"
                onClick={() => setVideoQty((v) => Math.min(8, v + 1))}
                className="w-7 h-7 rounded-full bg-[#162038] border border-[#9E9E9E]/30 hover:border-[#00D4FF] flex items-center justify-center text-white"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setVideoType('edit')}
              className={`px-2.5 py-1 rounded-full text-[0.72rem] font-head font-semibold border transition-colors ${
                videoType === 'edit'
                  ? 'bg-[#00D4FF]/15 text-[#00D4FF] border-[#00D4FF]'
                  : 'bg-[#162038] text-slate-300 border-[#9E9E9E]/25'
              }`}
            >
              UGC Express Edit (Rp 350rb)
            </button>
            <button
              type="button"
              onClick={() => setVideoType('ai_ugc')}
              className={`px-2.5 py-1 rounded-full text-[0.72rem] font-head font-semibold border transition-colors ${
                videoType === 'ai_ugc'
                  ? 'bg-[#9B5CFF]/20 text-[#C49BFF] border-[#9B5CFF]'
                  : 'bg-[#162038] text-slate-300 border-[#9E9E9E]/25'
              }`}
            >
              AI Virtual UGC (Rp 450rb)
            </button>
          </div>

          <input
            type="range"
            min={0}
            max={8}
            value={videoQty}
            aria-label="Slider jumlah Video Edit atau AI UGC"
            onChange={(e) => setVideoQty(Number(e.target.value))}
            className="yt-slider w-full mt-3"
          />
        </div>

        {/* Toggle Group: Website */}
        <div>
          <p className="text-xs font-head font-semibold uppercase tracking-[0.1em] text-[#9E9E9E] mb-2">
            Website &amp; Landing Page (Jasa Pengembangan · Free-Tier Deploy)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setWebOption(webOption === 'lp' ? 'none' : 'lp')}
              className={`p-3 rounded-editorial border text-left transition-all ${
                webOption === 'lp'
                  ? 'bg-[#00D4FF]/12 border-[#00D4FF] text-white'
                  : 'bg-[#0A1128]/60 border-[#9E9E9E]/20 text-slate-300 hover:border-[#9E9E9E]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-head font-bold text-xs">Landing Page Kilat</span>
                {webOption === 'lp' && <Check className="w-4 h-4 text-[#00D4FF]" />}
              </div>
              <p className="mt-1 font-mono text-xs text-[#E3A466]">Rp 850.000 · Jasa Dev</p>
            </button>

            <button
              type="button"
              onClick={() => setWebOption(webOption === 'business' ? 'none' : 'business')}
              className={`p-3 rounded-editorial border text-left transition-all ${
                webOption === 'business'
                  ? 'bg-[#00D4FF]/12 border-[#00D4FF] text-white'
                  : 'bg-[#0A1128]/60 border-[#9E9E9E]/20 text-slate-300 hover:border-[#9E9E9E]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-head font-bold text-xs">Website Bisnis + Kalkulator</span>
                {webOption === 'business' && <Check className="w-4 h-4 text-[#00D4FF]" />}
              </div>
              <p className="mt-1 font-mono text-xs text-[#E3A466]">Rp 3.500.000 · Jasa Dev</p>
            </button>
          </div>
        </div>

        {/* Toggle Group: Bot CS + Mini Calculator */}
        <div>
          <p className="text-xs font-head font-semibold uppercase tracking-[0.1em] text-[#9E9E9E] mb-2">
            AI Bot CS Resmi &amp; Mini-Calculator (Jasa Setup / Pengembangan)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setBotOption(botOption === 'basic' ? 'none' : 'basic')}
              className={`p-3 rounded-editorial border text-left transition-all ${
                botOption === 'basic'
                  ? 'bg-[#00D4FF]/12 border-[#00D4FF] text-white'
                  : 'bg-[#0A1128]/60 border-[#9E9E9E]/20 text-slate-300 hover:border-[#9E9E9E]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-head font-bold text-xs">Bot FAQ (WA Cloud API / TG)</span>
                {botOption === 'basic' && <Check className="w-4 h-4 text-[#00D4FF]" />}
              </div>
              <p className="mt-1 font-mono text-xs text-[#E3A466]">Rp 650.000 · Jasa Setup</p>
            </button>

            <button
              type="button"
              onClick={() => setBotOption(botOption === 'omni' ? 'none' : 'omni')}
              className={`p-3 rounded-editorial border text-left transition-all ${
                botOption === 'omni'
                  ? 'bg-[#00D4FF]/12 border-[#00D4FF] text-white'
                  : 'bg-[#0A1128]/60 border-[#9E9E9E]/20 text-slate-300 hover:border-[#9E9E9E]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-head font-bold text-xs">Omni-CS (WA Resmi + TG)</span>
                {botOption === 'omni' && <Check className="w-4 h-4 text-[#00D4FF]" />}
              </div>
              <p className="mt-1 font-mono text-xs text-[#E3A466]">Rp 2.800.000 · Jasa Setup</p>
            </button>

            <button
              type="button"
              onClick={() => setMiniCalc((prev) => !prev)}
              className={`sm:col-span-2 p-3 rounded-editorial border text-left transition-all flex items-center justify-between ${
                miniCalc
                  ? 'bg-[#00D4FF]/12 border-[#00D4FF] text-white'
                  : 'bg-[#0A1128]/60 border-[#9E9E9E]/20 text-slate-300 hover:border-[#9E9E9E]/50'
              }`}
            >
              <div>
                <span className="font-head font-bold text-xs block">
                  Custom Mini-Calculator (Standalone / Embed)
                </span>
                <span className="text-[0.72rem] text-[#9E9E9E]">
                  Jasa pengembangan kalkulator simulasi harga (free-tier deploy termasuk)
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-3">
                <span className="font-mono text-xs text-[#E3A466]">Rp 650.000</span>
                <span
                  className={`w-5 h-5 rounded flex items-center justify-center border ${
                    miniCalc
                      ? 'bg-[#00D4FF] border-[#00D4FF] text-[#0A1128]'
                      : 'border-[#9E9E9E]/40'
                  }`}
                >
                  {miniCalc && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setCsMaintenance((prev) => !prev)}
              className={`sm:col-span-2 p-3 rounded-editorial border text-left transition-all flex items-center justify-between ${
                csMaintenance
                  ? 'bg-[#9B5CFF]/15 border-[#9B5CFF] text-white'
                  : 'bg-[#0A1128]/60 border-[#9E9E9E]/20 text-slate-300 hover:border-[#9B5CFF]/60'
              }`}
            >
              <div>
                <span className="font-head font-bold text-xs block">
                  Pemeliharaan CS Bot &amp; Update Bulanan (Opsional)
                </span>
                <span className="text-[0.72rem] text-[#9E9E9E]">
                  Update FAQ/harga/promo rutin, monitoring webhook, &amp; update kecil website
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-3">
                <span className="font-mono text-xs text-[#C49BFF]">Rp 350rb/bln</span>
                <span
                  className={`w-5 h-5 rounded flex items-center justify-center border ${
                    csMaintenance
                      ? 'bg-[#9B5CFF] border-[#9B5CFF] text-white'
                      : 'border-[#9E9E9E]/40'
                  }`}
                >
                  {csMaintenance && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Real-time Output Footer */}
      <div className="p-4 sm:p-5 bg-[#0A1128]/65 border-t border-[#00D4FF]/30">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-3">
          <div>
            <p className="text-[0.72rem] font-head font-semibold uppercase tracking-[0.12em] text-[#9E9E9E]">
              Total Estimasi Jasa YaniTech
            </p>
            <p className="font-head font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
              {formatIDR(total)}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-[0.72rem] font-head font-semibold uppercase tracking-[0.12em] text-[#9E9E9E]">
              Estimasi Pengerjaan
            </p>
            <p className="font-mono text-sm font-semibold text-[#00D4FF] inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {daysLabel}
            </p>
          </div>
        </div>

        <p className="mb-3 text-[0.72rem] text-[#9E9E9E] leading-relaxed">
          *Estimasi biaya jasa produksi/setup (belum termasuk domain kustom, kuota WA API &gt; 1.000
          chat/bln, token AI berbayar, atau server/VPS di atas free-tier).
        </p>

        {lineItems.length > 0 && (
          <div className="mb-4 p-2.5 rounded-editorial bg-[#162038]/80 border border-[#9E9E9E]/15 text-[0.76rem] text-slate-300 max-h-24 overflow-y-auto space-y-1">
            {lineItems.map((it) => (
              <div key={it.label} className="flex justify-between gap-2">
                <span className="truncate">{it.label}</span>
                <span className="font-mono text-slate-200 shrink-0">{formatIDR(it.cost)}</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2.5">
          <a
            href={buildWhatsAppUrl(summaryText)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-full bg-gradient-to-r from-[#B87333] via-[#D47A2C] to-[#E87A2B] hover:brightness-110 text-white font-head font-semibold text-sm shadow-yt-copper transition-all"
          >
            Kirim Rincian ke WhatsApp YaniTech
            <ArrowRight className="w-4 h-4 yt-arrow" />
          </a>

          <button
            type="button"
            onClick={handleCopy}
            title="Salin rincian estimasi"
            className="inline-flex items-center justify-center gap-1.5 h-[48px] px-3.5 rounded-full border border-[#9E9E9E]/35 hover:border-[#00D4FF] text-slate-200 hover:text-white text-xs font-head font-semibold transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="hidden sm:inline">Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span className="hidden sm:inline">Salin</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
