import React from 'react';

interface LogoProps {
  variant?: 'navbar' | 'footer' | 'stacked';
  className?: string;
}

export const YaniTechLogo: React.FC<LogoProps> = ({
  variant = 'navbar',
  className = '',
}) => {
  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center lg:items-end select-none ${className}`}>
        <div className="relative inline-flex items-center justify-center p-4 rounded-2xl bg-gradient-to-b from-[#1A2040] via-[#131A36] to-[#0A1128] border border-[#9B5CFF]/40 shadow-[0_0_44px_-10px_rgba(155,92,255,0.42)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_35%_25%,rgba(232,122,43,0.18),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(155,92,255,0.22),transparent_65%)]"
          />
          <img
            src="./assets/yanitech-mark.png"
            alt="Logo YaniTech"
            width={104}
            height={104}
            className="relative w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_6px_18px_rgba(155,92,255,0.34)]"
          />
        </div>
        <span className="mt-4 font-head font-extrabold text-2xl sm:text-[1.7rem] tracking-[-0.03em] text-white leading-none">
          Yani
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C49BFF] via-[#00D4FF] to-[#F2A359]">
            Tech
          </span>
          <span className="inline-block w-2 h-2 rounded-full bg-[#E87A2B] ml-0.5 align-baseline" />
        </span>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <span className={`inline-flex items-center gap-3.5 select-none ${className}`}>
        <span className="relative inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[#1C2142] via-[#121A36] to-[#0A1128] border border-[#9B5CFF]/40 p-1.5 shadow-[0_0_24px_-6px_rgba(155,92,255,0.38)] shrink-0">
          <img
            src="./assets/yanitech-mark.png"
            alt="Logo YaniTech"
            width={44}
            height={44}
            className="w-full h-full object-contain drop-shadow-[0_2px_10px_rgba(155,92,255,0.3)]"
          />
        </span>
        <span className="flex flex-col">
          <span className="font-head font-extrabold text-[1.45rem] tracking-[-0.03em] text-white leading-none">
            Yani
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#C49BFF]">
              Tech
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E87A2B] ml-0.5 align-baseline" />
          </span>
          <span className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#9E9E9E]">
            Studio · AI Systems
          </span>
        </span>
      </span>
    );
  }

  // Default: 'navbar'
  return (
    <span className={`group inline-flex items-center gap-3 select-none ${className}`}>
      <span className="relative inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#1D2144] via-[#131B38] to-[#0C142C] border border-[#9B5CFF]/40 group-hover:border-[#E87A2B]/80 p-1.5 shadow-[0_0_24px_-6px_rgba(155,92,255,0.4)] transition-all duration-300 shrink-0">
        <img
          src="./assets/yanitech-mark.png"
          alt="Logo YaniTech"
          width={40}
          height={40}
          className="w-full h-full object-contain drop-shadow-[0_2px_8px_rgba(155,92,255,0.35)] group-hover:scale-105 transition-transform duration-300"
        />
      </span>
      <span className="flex flex-col">
        <span className="font-head font-extrabold text-[1.24rem] sm:text-[1.34rem] tracking-[-0.03em] text-white leading-none">
          Yani
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] via-[#B47CFF] to-[#F2A359]">
            Tech
          </span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E87A2B] ml-0.5 align-baseline" />
        </span>
        <span className="hidden sm:block mt-1 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#9E9E9E] group-hover:text-slate-300 transition-colors leading-none">
          Content · AI · Apps
        </span>
      </span>
    </span>
  );
};
