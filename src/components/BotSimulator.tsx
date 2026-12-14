import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCheck,
  MessageCircle,
  RotateCcw,
  Send,
  Table2,
  UserCheck,
  ExternalLink,
} from 'lucide-react';
import { buildWhatsAppUrl, buildTelegramUrl } from '../utils/contact';

type Platform = 'whatsapp' | 'telegram';

interface FollowUpOption {
  id: string;
  label: string;
  action?: 'scenario' | 'external-wa' | 'external-tg' | 'scroll-calc';
  targetId?: string;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  badge?: string;
  options?: FollowUpOption[];
}

const SCENARIOS = [
  { id: 'harga', label: '1. Tanya Harga & Paket Konten' },
  { id: 'booking', label: '2. Cek Jadwal & Booking Jasa' },
  { id: 'katalog', label: '3. Simulasi Katalog Produk' },
  { id: 'admin', label: '4. Hubungkan ke Admin Manusia' },
];

function getTimeNow(): string {
  const now = new Date();
  return now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function getWelcomeMessage(platform: Platform): ChatMessage {
  return {
    id: `welcome-${platform}`,
    sender: 'bot',
    time: getTimeNow(),
    text:
      platform === 'whatsapp'
        ? 'Hai! Kenalin, ini Asisten CS *YaniTech* yang standby 24/7 👋\n\nLagi mau intip paket mulai Rp 300rb, cek slot minggu ini, lihat katalog, atau langsung ngobrol sama tim manusia kita? Klik aja tombol santai di bawah:'
        : 'Hai! Welcome ke *@YaniTechCS_Bot* 🤖\n\nBot Telegram ini siap nyapa buyer 24/7 — dari cek harga, katalog, auto-booking ke Google Sheets, sampai sambungin ke admin manusia. Tap tombol di bawah:',
    options:
      platform === 'telegram'
        ? [
            { id: 'harga', label: '💰 Harga & Paket Konten', action: 'scenario', targetId: 'harga' },
            { id: 'booking', label: '📅 Cek Jadwal & Booking', action: 'scenario', targetId: 'booking' },
            { id: 'katalog', label: '📦 Katalog Layanan', action: 'scenario', targetId: 'katalog' },
            { id: 'admin', label: '👤 Ngobrol sama Admin', action: 'scenario', targetId: 'admin' },
          ]
        : undefined,
  };
}

function buildBotResponse(scenarioId: string, platform: Platform): ChatMessage {
  const time = getTimeNow();
  switch (scenarioId) {
    case 'harga':
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        time,
        text:
          '✨ *Daftar Paket Hemat Konten YaniTech (2–4 Hari Kerja)*\n\n' +
          '• Carousel Express (2x5 slide): *Rp 300.000*\n' +
          '• 10 Image Polish + 2 Story: *Rp 300.000*\n' +
          '• Short Video / UGC Express Edit: *Rp 350.000*\n' +
          '• AI Virtual UGC (tanpa syuting): *Rp 450.000*\n' +
          '• Combo Hemat Visual (2 Carousel + 10 Img): *Rp 550.000* (Hemat 50rb)\n\n' +
          'Mau coba hitung estimasi gabungan dengan Website/Bot?',
        options: [
          { id: 'calc-jump', label: '🧮 Buka Kalkulator di Sebelah', action: 'scroll-calc' },
          { id: 'booking-next', label: '📅 Booking Slot Minggu Ini', action: 'scenario', targetId: 'booking' },
          { id: 'admin-next', label: '👤 Konsultasi Admin', action: 'scenario', targetId: 'admin' },
        ],
      };

    case 'booking':
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        time,
        badge: 'Slot Live · Terhubung Google Sheets',
        text:
          '📅 *Ketersediaan Slot Produksi Minggu Ini:*\n\n' +
          '✅ Slot A — Mulai Besok (Express 2–3 hari)\n' +
          '✅ Slot B — 2 Hari Lagi (Video / AI UGC)\n' +
          '✅ Slot C — Minggu Depan (Web & Bot CS Setup)\n\n' +
          'Klik salah satu slot di bawah untuk simulasi pencatatan booking otomatis ke Google Sheets:',
        options: [
          {
            id: 'slot-a',
            label: '✅ Pilih Slot A (Express 2–3 Hari)',
            action: 'scenario',
            targetId: 'confirm-slot-a',
          },
          {
            id: 'slot-c',
            label: '⚙️ Pilih Slot C (Web & Bot Setup)',
            action: 'scenario',
            targetId: 'confirm-slot-c',
          },
        ],
      };

    case 'confirm-slot-a':
    case 'confirm-slot-c': {
      const slotName =
        scenarioId === 'confirm-slot-a'
          ? 'Slot A — Express Konten (2–3 Hari)'
          : 'Slot C — Setup Web & Bot CS';
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        time,
        badge: 'Auto-Saved → Google Sheets #YT-204',
        text:
          `✅ *Draft Booking Tercatat Otomatis!*\n\n` +
          `• ID Prospek: #YT-204\n` +
          `• Pilihan: ${slotName}\n` +
          `• Kanal: ${platform === 'whatsapp' ? 'WhatsApp Business' : 'Telegram Bot'}\n` +
          `• Status: Menunggu konfirmasi bahan dari klien\n\n` +
          `Notifikasi juga langsung dikirim ke dashboard tim YaniTech.`,
        options: [
          {
            id: 'open-real-wa',
            label:
              platform === 'whatsapp'
                ? '💬 Lanjut Chat WA Asli YaniTech'
                : '✈️ Lanjut ke Telegram YaniTech',
            action: platform === 'whatsapp' ? 'external-wa' : 'external-tg',
          },
          { id: 'back-cat', label: '📦 Lihat Katalog Produk', action: 'scenario', targetId: 'katalog' },
        ],
      };
    }

    case 'katalog':
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        time,
        text:
          '📦 *Katalog 3 Pilar Solusi YaniTech (Biaya Jasa):*\n\n' +
          '1️⃣ *Content Studio* — Image Polish, Carousel, Video 9:16, AI UGC (mulai Rp 300rb), & *Konten Bulanan Custom* (mulai Rp 1,5jt/bln)\n' +
          '2️⃣ *AI Bot & Calculator (Jasa Setup/Dev)* — Bot FAQ Resmi WA Cloud API/Telegram Rp 650rb, Mini-Calculator Rp 650rb, Omni-CS Rp 2,8jt, & *Pemeliharaan CS/Update Bulanan* (mulai Rp 350rb/bln)\n' +
          '3️⃣ *Web, Apps & Full Custom* — Bio-Link Rp 500rb, Landing Page Kilat Rp 850rb, WebApp/Android/iOS mulai Rp 4,5jt, & *Paket Full Custom* sesuai scope bisnis\n\n' +
          '🛡️ *Transparan:* Jalur WA Cloud API Resmi (free 1.000 chat/bln) / Telegram Unlimited. Aset & akun 100% milik klien.\n' +
          '🔥 *Bundle Populer:* "Tampil & Tanggap" Rp 3,65jt (Hemat 900rb).',
        options: [
          { id: 'cat-harga', label: '💰 Detail Paket Konten', action: 'scenario', targetId: 'harga' },
          { id: 'cat-bundle', label: '🚀 Info Bundle Auto-Closing', action: 'scenario', targetId: 'bundle-info' },
        ],
      };

    case 'bundle-info':
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        time,
        text:
          '🚀 *Bundle "Auto-Closing Funnel" — Rp 6.200.000 (Jasa Produksi & Setup · Hemat Rp 1,6jt)*\n\n' +
          'Sudah termasuk:\n' +
          '✓ Website Bisnis + Custom Calculator (termasuk deploy free-tier)\n' +
          '✓ Jasa Setup Omni-CS Bot Resmi (WA Cloud API + Telegram Unlimited + Sheets)\n' +
          '✓ 4 Video Pendek / AI Virtual UGC siap iklan\n\n' +
          '_Catatan: Exclude biaya pihak ketiga (domain kustom, kuota WA > 1.000 chat/bln, atau server/token AI berbayar)._',
        options: [
          {
            id: 'wa-bundle',
            label: '💬 Diskusikan Bundle Ini',
            action: 'external-wa',
          },
          { id: 'to-admin', label: '👤 Sambungkan ke Admin', action: 'scenario', targetId: 'admin' },
        ],
      };

    case 'admin':
    default:
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        time,
        badge: 'Eskalasi Admin Aktif · Handover < 5 mnt',
        text:
          '👤 *Nyambungin kamu ke Tim Manusia YaniTech...*\n\n' +
          'Ringkasan obrolan tadi udah otomatis kita terusin biar kamu nggak perlu cerita ulang dari nol.\n\n' +
          'Klik tombol di bawah buat langsung chat santai sama tim kita:',
        options: [
          { id: 'real-wa', label: '💬 Buka WhatsApp Admin', action: 'external-wa' },
          { id: 'real-tg', label: '✈️ Buka Telegram Admin', action: 'external-tg' },
        ],
      };
  }
}

export const BotSimulator: React.FC = () => {
  const [platform, setPlatform] = useState<Platform>('whatsapp');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [getWelcomeMessage('whatsapp')]);
  const [isTyping, setIsTyping] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const switchPlatform = (nextPlatform: Platform) => {
    if (nextPlatform === platform) return;
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setIsTyping(false);
    setPlatform(nextPlatform);
    setMessages([getWelcomeMessage(nextPlatform)]);
  };

  const resetChat = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setIsTyping(false);
    setMessages([getWelcomeMessage(platform)]);
  };

  const triggerScenario = (scenarioId: string, userLabel: string) => {
    if (isTyping) return;
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userLabel,
      time: getTimeNow(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    timeoutRef.current = window.setTimeout(() => {
      const botMsg = buildBotResponse(scenarioId, platform);
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleOptionClick = (opt: FollowUpOption) => {
    if (opt.action === 'external-wa') {
      window.open(
        buildWhatsAppUrl(
          'Halo YaniTech, saya baru saja mencoba Simulator Bot CS di website dan ingin konsultasi gratis.'
        ),
        '_blank',
        'noopener,noreferrer'
      );
      return;
    }
    if (opt.action === 'external-tg') {
      window.open(
        buildTelegramUrl('Halo YaniTech, saya mencoba Telegram Bot demo dan ingin konsultasi.'),
        '_blank',
        'noopener,noreferrer'
      );
      return;
    }
    if (opt.action === 'scroll-calc') {
      document.getElementById('price-calculator')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (opt.targetId) {
      triggerScenario(opt.targetId, opt.label);
    }
  };

  const isWA = platform === 'whatsapp';

  return (
    <div
      data-yt-card="true"
      className="rounded-editorial bg-[#162038]/60 border border-[#9E9E9E]/25 shadow-yt-card overflow-hidden flex flex-col h-full"
    >
      {/* Top Bar: Title + Platform Switcher */}
      <div className="p-4 sm:p-5 bg-[#111A36]/65 border-b border-[#9E9E9E]/20 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-[#00D4FF]">
            Interactive Demo 01
          </span>
          <h3 className="font-head font-bold text-lg text-white">
            Simulator Bot CS Terpadu
          </h3>
        </div>

        {/* WA / Telegram Switcher */}
        <div
          role="group"
          aria-label="Pilih mode simulator bot"
          className="inline-flex items-center p-1 rounded-full bg-[#0A1128] border border-[#9E9E9E]/25"
        >
          <button
            type="button"
            onClick={() => switchPlatform('whatsapp')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-head font-semibold transition-all ${
              isWA
                ? 'bg-[#128C7E] text-white shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </button>
          <button
            type="button"
            onClick={() => switchPlatform('telegram')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-head font-semibold transition-all ${
              !isWA
                ? 'bg-[#2AABEE] text-[#0A1128] shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            Telegram
          </button>
        </div>
      </div>

      {/* Chat App Chrome Header */}
      <div
        className={`px-4 py-3 flex items-center justify-between transition-colors duration-200 ${
          isWA
            ? 'bg-[#075E54] border-b border-[#128C7E]/40'
            : 'bg-[#17212B] border-b border-[#2AABEE]/30'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-full p-1.5 flex items-center justify-center shrink-0 ${
              isWA
                ? 'bg-[#0A1128] border border-[#25D366]/50'
                : 'bg-[#0A1128] border border-[#2AABEE]/50'
            }`}
          >
            <img
              src="./assets/yanitech-mark.png"
              alt="YaniTech Bot"
              width={26}
              height={26}
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="font-head font-bold text-sm text-white leading-tight">
              {isWA ? 'YaniTech Business CS' : '@YaniTechCS_Bot'}
            </p>
            <p className="text-[0.72rem] text-white/80 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
              {isTyping
                ? 'Bot sedang mengetik...'
                : isWA
                  ? 'WhatsApp Cloud API Resmi · Online 24/7'
                  : 'Telegram Bot Unlimited · Inline Keyboard'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetChat}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/25 hover:bg-black/40 text-xs font-head font-semibold text-white/90 transition-colors"
          title="Reset percakapan simulasi"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Chat
        </button>
      </div>

      {/* Chat Messages Viewport */}
      <div
        ref={scrollRef}
        className={`flex-1 min-h-[380px] max-h-[560px] overflow-y-auto p-4 space-y-3 transition-colors duration-200 ${
          isWA ? 'bg-[#0B141A]/75' : 'bg-[#0E1621]/75'
        }`}
      >
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-[0.86rem] leading-relaxed shadow-sm ${
                  isUser
                    ? isWA
                      ? 'bg-[#005C4B] text-white rounded-tr-none'
                      : 'bg-[#2B5278] text-white rounded-tr-none'
                    : isWA
                      ? 'bg-[#202C33] text-slate-100 rounded-tl-none'
                      : 'bg-[#182533] text-slate-100 rounded-tl-none border border-[#2AABEE]/15'
                }`}
              >
                {msg.badge && (
                  <div className="mb-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#00D4FF]/15 text-[#00D4FF] text-[0.7rem] font-mono">
                    {msg.badge.includes('Sheets') ? (
                      <Table2 className="w-3 h-3" />
                    ) : (
                      <UserCheck className="w-3 h-3" />
                    )}
                    {msg.badge}
                  </div>
                )}

                <div className="whitespace-pre-line break-words">
                  {msg.text.split(/(\*[^*]+\*)/g).map((part, idx) =>
                    part.startsWith('*') && part.endsWith('*') ? (
                      <strong key={idx} className="font-semibold text-white">
                        {part.slice(1, -1)}
                      </strong>
                    ) : (
                      <React.Fragment key={idx}>{part}</React.Fragment>
                    )
                  )}
                </div>

                <div className="mt-1 flex items-center justify-end gap-1 text-[0.68rem] text-white/55">
                  <span>{msg.time}</span>
                  {isUser && <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" />}
                </div>
              </div>

              {/* Follow-up Interactive Buttons (Telegram Inline Keyboard / WA Quick Reply) */}
              {msg.options && msg.options.length > 0 && (
                <div
                  className={`mt-1.5 max-w-[88%] w-full ${
                    !isWA ? 'grid grid-cols-1 sm:grid-cols-2 gap-1.5' : 'flex flex-wrap gap-1.5'
                  }`}
                >
                  {msg.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isTyping}
                      onClick={() => handleOptionClick(opt)}
                      className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-head font-semibold transition-all disabled:opacity-50 ${
                        !isWA
                          ? 'rounded-lg bg-[#243447] hover:bg-[#2AABEE] hover:text-[#0A1128] text-[#7DD3FC] border border-[#2AABEE]/30'
                          : 'rounded-full bg-[#182229] hover:bg-[#128C7E] text-[#25D366] hover:text-white border border-[#128C7E]/50'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {(opt.action === 'external-wa' || opt.action === 'external-tg') && (
                        <ExternalLink className="w-3 h-3" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Typing Indicator (0.8s) */}
        {isTyping && (
          <div className="flex items-start">
            <div
              className={`inline-flex items-center gap-2 rounded-xl rounded-tl-none px-3.5 py-2.5 text-xs ${
                isWA ? 'bg-[#202C33] text-slate-300' : 'bg-[#182533] text-slate-300'
              }`}
            >
              <span>Bot sedang mengetik</span>
              <span className="inline-flex gap-1">
                <span className="yt-dot w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
                <span className="yt-dot w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
                <span className="yt-dot w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 4 Quick Scenario Buttons */}
      <div className="p-4 bg-[#111A36] border-t border-[#9E9E9E]/20">
        <p className="text-[0.72rem] font-head font-semibold uppercase tracking-[0.1em] text-[#9E9E9E] mb-2.5">
          Klik Skenario Cepat ({isWA ? 'WhatsApp' : 'Telegram'}):
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              disabled={isTyping}
              onClick={() => triggerScenario(sc.id, sc.label)}
              className="text-left px-3 py-2.5 rounded-editorial bg-[#162038] hover:bg-[#1C2947] border border-[#9E9E9E]/25 hover:border-[#00D4FF] text-xs font-head font-semibold text-slate-100 transition-all disabled:opacity-50"
            >
              {sc.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
