import React from 'react';
import { ArrowRight, Mail, MessageCircle, Send } from 'lucide-react';
import { FAQS, WORKFLOW_STEPS } from '../data/yanitechData';
import { buildTelegramUrl, buildWhatsAppUrl, YANITECH_CONTACT } from '../utils/contact';
import { YaniTechLogo } from './YaniTechLogo';

export const WorkflowAndFooter: React.FC = () => {
  return (
    <>
      {/* SECTION G: ALUR KERJA (4 LANGKAH — BLUEPRINT.md Timeline Pattern) */}
      <section
        id="alur-kerja"
        aria-labelledby="alur-heading"
        className="py-20 lg:py-28 bg-[#0D1631]/55 border-t border-[#9E9E9E]/15"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="yt-eyebrow mb-4">Cara Mainnya</p>
            <h2 id="alur-heading" className="yt-h2 text-white">
              4 step santai. Kirim bahan, kita racik rasa &amp; sistemnya, langsung gas jualan.
            </h2>
            <p className="mt-4 text-slate-300 text-[1.04rem] leading-relaxed">
              No drama meeting berjam-jam. AI bikin eksekusinya ngebut, tapi <em>human touch</em>{' '}
              tim YaniTech yang jaga karakter visual, alur bot, &amp; hasil akhirnya biar tetap
              manusiawi dan nggak terasa kayak robot.
            </p>
          </div>

          <ol className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6 relative">
            {WORKFLOW_STEPS.map((step, idx) => (
              <li
                key={step.num}
                className={`relative pl-10 lg:pl-0 lg:pt-12 ${
                  idx === WORKFLOW_STEPS.length - 1 ? 'yt-step-line yt-step-last' : 'yt-step-line'
                }`}
              >
                {/* Vertical connector on mobile */}
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="lg:hidden absolute left-[7px] top-6 bottom-[-24px] w-[2px] bg-gradient-to-b from-[#00D4FF] to-[#00D4FF]/20"
                  />
                )}
                {/* Node dot harmonized with logo circuit palette */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1 lg:top-[2px] w-4 h-4 rounded-full border-2 bg-[#0D1631] ${
                    idx === 0
                      ? 'border-[#E87A2B]'
                      : idx === 1
                        ? 'border-[#9B5CFF]'
                        : idx === 2
                          ? 'border-[#00D4FF]'
                          : 'border-[#E87A2B]'
                  }`}
                />

                <span
                  className={`font-mono text-xs font-semibold tracking-[0.12em] ${
                    idx === 1 ? 'text-[#C49BFF]' : idx === 0 || idx === 3 ? 'text-[#F2A359]' : 'text-[#00D4FF]'
                  }`}
                >
                  {step.num}
                </span>
                <h3 className="mt-2 font-head font-bold text-xl text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
                <span
                  className={`inline-block mt-4 px-3 py-1 rounded-full font-head font-bold text-[0.68rem] uppercase tracking-[0.08em] ${
                    step.accent
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00D4FF] text-white shadow-yt-violet'
                      : 'border border-[#9E9E9E]/35 text-slate-200'
                  }`}
                >
                  {step.owner}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* NATIVE FAQ ACCORDION (BLUEPRINT.md Zero-JS <details> pattern) */}
      <section aria-labelledby="faq-heading" className="py-16 lg:py-24 bg-[#0A1128]/45">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="yt-eyebrow mb-4">FAQ</p>
            <h2 id="faq-heading" className="yt-h2 text-white">
              Yang paling sering masuk ke chat kita.
            </h2>
          </div>

          <div className="lg:col-span-8 border-t border-[#9E9E9E]/20">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="yt-faq border-b border-[#9E9E9E]/20 group"
              >
                <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer font-head font-semibold text-base sm:text-[1.06rem] text-white hover:text-[#00D4FF] transition-colors">
                  <span>{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className="yt-plus text-2xl font-normal text-[#00D4FF] leading-none shrink-0"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 text-sm sm:text-[0.96rem] text-slate-300 leading-relaxed max-w-3xl">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING MULTI-CHANNEL CTA (BLUEPRINT.md zero-friction funnel) */}
      <section
        id="kontak"
        aria-labelledby="cta-heading"
        className="py-20 lg:py-24 bg-gradient-to-br from-[#171B3D]/65 via-[#141E3A]/60 to-[#0A1128]/60 border-t border-[#9B5CFF]/25"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="yt-eyebrow mb-4">Yuk Mulai Ngobrol</p>
            <h2
              id="cta-heading"
              className="font-head font-extrabold text-[clamp(2rem,4.8vw,4rem)] leading-[1.05] tracking-[-0.03em] text-white"
            >
              Siap bikin brand kamu lebih relate, dipercaya, &amp; jalan 24/7?
            </h2>
            <p className="mt-5 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Santai aja, nggak harus udah tau mau ambil paket mana. Spill dulu cerita &amp; kendala
              bisnismu di chat — ngobrol awal gratis, no pressure, no hard-selling.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Halo YaniTech, saya habis lihat website YaniTech dan mau ngobrol santai soal kebutuhan brand saya.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 min-h-[52px] px-6 rounded-full bg-gradient-to-r from-[#B87333] via-[#D47A2C] to-[#E87A2B] hover:brightness-110 text-white font-head font-semibold text-base shadow-yt-copper transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                Chat WhatsApp
                <ArrowRight className="w-4 h-4 yt-arrow" />
              </a>

              <a
                href={buildTelegramUrl(
                  'Halo YaniTech, saya mau ngobrol soal layanan konten / bot CS / website.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 min-h-[52px] px-6 rounded-full border border-[#00D4FF]/50 hover:border-[#00D4FF] bg-[#0A1128]/70 text-white font-head font-semibold text-base transition-all"
              >
                <Send className="w-4 h-4 text-[#00D4FF]" />
                Chat Telegram
                <ArrowRight className="w-4 h-4 text-[#00D4FF] yt-arrow" />
              </a>

              <a
                href={`mailto:${YANITECH_CONTACT.email}?subject=Ngobrol%20Proyek%20YaniTech`}
                className="group inline-flex items-center gap-2 min-h-[52px] px-6 rounded-full border border-[#9E9E9E]/35 hover:border-white text-slate-200 hover:text-white font-head font-semibold text-base transition-all"
              >
                <Mail className="w-4 h-4" />
                Kirim Email
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end lg:text-right">
            <YaniTechLogo variant="stacked" />
            <p className="mt-3 font-head font-bold text-base text-white">
              Konten Punya Rasa. Sistem Nyambung 24/7.
            </p>
            <p className="mt-1 text-xs font-mono text-[#00D4FF]">
              Human-First Content Studio &amp; Connected AI Systems
            </p>
          </div>
        </div>
      </section>

      {/* GLOBAL FOOTER (4-col asymmetric BLUEPRINT.md grid) */}
      <footer className="bg-[#060B1A]/70 border-t border-[#9E9E9E]/15 pt-14 pb-8 text-sm text-slate-300">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
            {/* Brand Column */}
            <div className="sm:col-span-2 lg:col-span-4">
              <YaniTechLogo variant="footer" />
              <p className="mt-4 font-head font-semibold text-white text-base max-w-xs">
                Human-First Content Studio &amp; Connected AI Systems.
              </p>
              <p className="mt-2 text-xs text-[#9E9E9E] leading-relaxed max-w-sm">
                Bantuin brand kamu makin relate lewat visual &amp; cerita yang nggak kaku, terus
                nyambung mulus ke Bot CS resmi, kalkulator harga interaktif, sampai website &amp;
                aplikasi praktis.
              </p>
            </div>

            {/* Layanan Links */}
            <nav aria-label="Tautan Layanan" className="lg:col-span-3">
              <h2 className="font-head font-bold text-xs uppercase tracking-[0.14em] text-[#00D4FF] mb-4">
                Layanan Utama
              </h2>
              <ul className="space-y-2.5">
                <li>
                  <a href="#layanan" className="hover:text-white hover:underline underline-offset-4">
                    Image &amp; Carousel Set
                  </a>
                </li>
                <li>
                  <a href="#layanan" className="hover:text-white hover:underline underline-offset-4">
                    Video 9:16 &amp; AI Virtual UGC
                  </a>
                </li>
                <li>
                  <a href="#sandbox" className="hover:text-white hover:underline underline-offset-4">
                    Bot CS WhatsApp &amp; Telegram
                  </a>
                </li>
                <li>
                  <a href="#price-calculator" className="hover:text-white hover:underline underline-offset-4">
                    Custom Interactive Calculator
                  </a>
                </li>
                <li>
                  <a href="#layanan" className="hover:text-white hover:underline underline-offset-4">
                    Website &amp; Aplikasi (Android/iOS)
                  </a>
                </li>
              </ul>
            </nav>

            {/* Navigasi Cepat */}
            <nav aria-label="Tautan Cepat" className="lg:col-span-2">
              <h2 className="font-head font-bold text-xs uppercase tracking-[0.14em] text-[#00D4FF] mb-4">
                Eksplorasi
              </h2>
              <ul className="space-y-2.5">
                <li>
                  <a href="#sandbox" className="hover:text-white hover:underline underline-offset-4">
                    Live Demo Sandbox
                  </a>
                </li>
                <li>
                  <a href="#paket" className="hover:text-white hover:underline underline-offset-4">
                    Paket Hemat UMKM
                  </a>
                </li>
                <li>
                  <a href="#paket" className="hover:text-white hover:underline underline-offset-4">
                    Paket Growth &amp; Bundle
                  </a>
                </li>
                <li>
                  <a href="#portofolio" className="hover:text-white hover:underline underline-offset-4">
                    Portofolio Showcase
                  </a>
                </li>
                <li>
                  <a href="#alur-kerja" className="hover:text-white hover:underline underline-offset-4">
                    Alur Kerja
                  </a>
                </li>
              </ul>
            </nav>

            {/* Direct Contact */}
            <div className="lg:col-span-3">
              <h2 className="font-head font-bold text-xs uppercase tracking-[0.14em] text-[#00D4FF] mb-4">
                Kontak Langsung
              </h2>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={buildWhatsAppUrl('Halo YaniTech, saya ingin konsultasi gratis.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:text-[#00D4FF] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    WhatsApp {YANITECH_CONTACT.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={buildTelegramUrl('Halo YaniTech, saya ingin konsultasi.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:text-[#00D4FF] transition-colors"
                  >
                    <Send className="w-4 h-4 text-[#00D4FF]" />
                    Telegram @{YANITECH_CONTACT.telegramUsername}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${YANITECH_CONTACT.email}`}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#E3A466]" />
                    {YANITECH_CONTACT.email}
                  </a>
                </li>
                <li className="text-xs text-[#9E9E9E] pt-1">{YANITECH_CONTACT.location}</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[#9E9E9E]/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#9E9E9E]">
            <p>
              © {new Date().getFullYear()} YaniTech. Seluruh harga adalah biaya jasa produksi &amp;
              setup; akun &amp; aset pihak ketiga 100% milik klien.
            </p>
            <p className="font-mono">Official API · Transparent Pricing</p>
          </div>
        </div>
      </footer>
    </>
  );
};
