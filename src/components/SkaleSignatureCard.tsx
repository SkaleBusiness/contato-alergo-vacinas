import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CLINIC_ASSETS, CLINIC_LINKS } from '../constants/links';

export function SkaleSignatureCard() {
  const [logoError, setLogoError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.aside
      aria-label="Gestão de Tráfego Pago e Marketing por Skale Marketing"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      <motion.a
        href={CLINIC_LINKS.skaleInstagram}
        target="_blank"
        rel="noopener noreferrer"
        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        className="group relative flex flex-row items-center justify-between gap-3.5 sm:gap-5 w-full min-h-[96px] sm:min-h-[108px] px-4 sm:px-5 py-3.5 rounded-[22px] liquid-glass-skale overflow-hidden transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#006B85]"
      >
        {/* Specular upper and lower rim refraction */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-[#12CBB5]/55 to-transparent"
        />

        {/* Animated luminous shimmer across surface */}
        <span
          aria-hidden="true"
          className="shimmer-sweep-delayed pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/22 to-transparent"
        />

        {/* Interactive light wash */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-200 bg-gradient-to-r from-white/5 via-white/10 to-transparent"
        />

        {/* Left: Exact institutional text */}
        <div className="relative z-10 flex-1 min-w-0 text-left pr-1">
          <p className="text-[12.5px] sm:text-[13.5px] font-medium leading-[1.38] text-white/95 tracking-[-0.005em]">
            Gestão de Tráfego Pago e Marketing por
          </p>
        </div>

        {/* Center: Thin 1px translucent vertical divider */}
        <div
          aria-hidden="true"
          className="relative z-10 w-px h-12 sm:h-14 shrink-0 bg-gradient-to-b from-transparent via-white/45 to-transparent"
        />

        {/* Right: Official Skale Marketing logo (~45% internal card width, original proportions & colors) */}
        <div className="relative z-10 w-[46%] shrink-0 flex items-center justify-center">
          {!logoError ? (
            <img
              src={CLINIC_ASSETS.skaleLogo}
              alt="Skale Marketing"
              className="w-full h-auto max-h-[104px] sm:max-h-[118px] object-contain -my-3 sm:-my-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.22)] transition-transform duration-200 group-hover:scale-[1.03]"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              onError={() => setLogoError(true)}
            />
          ) : (
            <span className="text-base font-semibold tracking-tight text-white">
              Skale Marketing
            </span>
          )}
        </div>
      </motion.a>
    </motion.aside>
  );
}
