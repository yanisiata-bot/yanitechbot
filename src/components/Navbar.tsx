import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { YaniTechLogo } from './YaniTechLogo';

interface NavbarProps {
  onOpenContact: (contextMessage?: string) => void;
}

const NAV_LINKS = [
  { label: 'Layanan', href: '#layanan' },
  { label: 'Live Demo', href: '#sandbox' },
  { label: 'Paket & Harga', href: '#paket' },
  { label: 'Karya IG', href: '#karya-ig' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Alur Kerja', href: '#alur-kerja' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-[90] transition-colors duration-200 border-b ${
          menuOpen
            ? 'bg-[#0A1128] border-[#9E9E9E]/20'
            : scrolled
              ? 'bg-[#0A1128]/95 backdrop-blur-md border-[#9E9E9E]/20 shadow-lg shadow-black/25'
              : 'bg-[#0A1128]/90 backdrop-blur-md border-transparent'
        }`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:px-4 focus:py-2 focus:rounded-editorial focus:bg-[#00D4FF] focus:text-[#0A1128] focus:font-head focus:font-bold"
        >
          Lewati ke konten utama
        </a>

        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 h-[70px] flex items-center justify-between gap-4">
          <a
            href="#top"
            aria-label="Beranda YaniTech"
            onClick={() => setMenuOpen(false)}
            className="focus-visible:outline-[#00D4FF]"
          >
            <YaniTechLogo />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-7">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-head text-[0.92rem] font-medium text-slate-200 hover:text-white py-2 border-b-2 border-transparent hover:border-[#9B5CFF] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onOpenContact()}
              className="group inline-flex items-center gap-2 h-[42px] px-5 rounded-full bg-gradient-to-r from-[#B87333] via-[#D47A2C] to-[#E87A2B] hover:brightness-110 text-white font-head font-semibold text-[0.9rem] shadow-yt-copper transition-all"
            >
              Konsultasi Gratis
              <ArrowRight className="w-4 h-4 yt-arrow" />
            </button>
          </nav>

          {/* Mobile Toggle */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenContact();
              }}
              className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#B87333] hover:bg-[#CC823E] text-white font-head font-semibold text-sm transition-colors"
            >
              Konsultasi
            </button>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 h-11 px-4 rounded-full border border-[#9E9E9E]/35 bg-[#162038] text-white font-head font-semibold text-sm hover:border-[#00D4FF] transition-colors"
            >
              {menuOpen ? (
                <>
                  <X className="w-4 h-4 text-[#00D4FF]" />
                  <span>Tutup</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4 text-[#00D4FF]" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Dimmed Backdrop (rendered outside <header> so backdrop-blur never traps stacking/fixed positioning) */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="lg:hidden fixed inset-0 top-[70px] z-[88] bg-black/80 backdrop-blur-sm"
        />
      )}

      {/* Mobile Solid Opaque Slide-Down Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`lg:hidden fixed inset-x-0 top-[70px] z-[89] bg-[#0A1128] border-b border-[#9B5CFF]/30 shadow-[0_24px_60px_rgba(0,0,0,0.85)] max-h-[calc(100dvh-70px)] overflow-y-auto transition-all duration-200 ${
          menuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto visible'
            : 'opacity-0 -translate-y-2 pointer-events-none invisible'
        }`}
      >
        <nav aria-label="Navigasi Mobile" className="max-w-[1280px] mx-auto px-5 py-6 flex flex-col gap-5">
          <ul className="flex flex-col divide-y divide-[#9E9E9E]/15">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3.5 font-head text-[1.08rem] font-semibold text-slate-100 hover:text-[#00D4FF] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenContact();
            }}
            className="group w-full inline-flex items-center justify-center gap-2 h-12 rounded-full bg-gradient-to-r from-[#B87333] via-[#D47A2C] to-[#E87A2B] hover:brightness-110 text-white font-head font-semibold text-base shadow-yt-copper transition-all"
          >
            Konsultasi Gratis
            <ArrowRight className="w-4 h-4 yt-arrow" />
          </button>
        </nav>
      </div>
    </>
  );
};
