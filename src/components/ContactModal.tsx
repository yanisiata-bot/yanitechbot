import React, { useEffect } from 'react';
import { ArrowRight, Mail, MessageCircle, Send, X } from 'lucide-react';
import { buildTelegramUrl, buildWhatsAppUrl, YANITECH_CONTACT } from '../utils/contact';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  initialMessage?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  open,
  onClose,
  initialMessage,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const message =
    initialMessage ||
    'Halo YaniTech, saya ingin konsultasi gratis mengenai layanan konten / bot CS / website untuk bisnis saya.';

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-editorial bg-[#111A36] border border-[#00D4FF]/35 shadow-2xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#00D4FF]">
              Ngobrol Santai · Zero Pressure
            </p>
            <h3 id="contact-modal-title" className="mt-1 font-head font-bold text-2xl text-white">
              Langsung Chat Aja, Nggak Perlu Isi Form Ribet
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal kontak"
            className="p-2 rounded-full border border-[#9E9E9E]/30 text-slate-300 hover:text-white hover:border-[#00D4FF]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
          Pilih jalur paling nyaman buatmu — WhatsApp atau Telegram. Ceritain aja vibe brand &amp;
          kendala jualanmu, kita bantu cariin racikan paket yang paling masuk akal sama budget.
        </p>

        <div className="mt-6 space-y-3">
          <a
            href={buildWhatsAppUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full flex items-center justify-between gap-3 p-4 rounded-editorial bg-[#B87333] hover:bg-[#CC823E] text-white shadow-yt-copper transition-all"
          >
            <div className="flex items-center gap-3">
              <MessageCircle className="w-5 h-5 shrink-0" />
              <div>
                <p className="font-head font-bold text-sm">WhatsApp YaniTech (Paling Cepat)</p>
                <p className="text-xs text-white/85">{YANITECH_CONTACT.whatsappDisplay}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 yt-arrow shrink-0" />
          </a>

          <a
            href={buildTelegramUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full flex items-center justify-between gap-3 p-4 rounded-editorial bg-[#162038] hover:bg-[#1C2947] border border-[#00D4FF]/40 text-white transition-all"
          >
            <div className="flex items-center gap-3">
              <Send className="w-5 h-5 text-[#00D4FF] shrink-0" />
              <div>
                <p className="font-head font-bold text-sm">Telegram YaniTech</p>
                <p className="text-xs text-slate-300">@{YANITECH_CONTACT.telegramUsername}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#00D4FF] yt-arrow shrink-0" />
          </a>

          <a
            href={`mailto:${YANITECH_CONTACT.email}?subject=Konsultasi%20YaniTech&body=${encodeURIComponent(
              message
            )}`}
            className="group w-full flex items-center justify-between gap-3 p-4 rounded-editorial bg-[#0A1128] hover:bg-[#162038] border border-[#9E9E9E]/25 text-slate-200 transition-all"
          >
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#E3A466] shrink-0" />
              <div>
                <p className="font-head font-bold text-sm text-white">Email Bisnis</p>
                <p className="text-xs text-[#9E9E9E]">{YANITECH_CONTACT.email}</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 yt-arrow shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
};
