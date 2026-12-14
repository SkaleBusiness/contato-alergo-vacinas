import React, { useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CLINIC_ASSETS } from '../constants/links';

export function HeroFacade() {
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 420], [0, prefersReducedMotion ? 0 : 22]);

  return (
    <header className="relative w-full">
      <h1 className="sr-only">Alergo Vacinas – Clínica de Vacinação em Rio Verde – GO</h1>

      {/* Seamless masked facade photograph */}
      <div className="w-full sm:max-w-[540px] sm:mx-auto hero-photo-side-feather">
        <div className="hero-photo-mask h-[44svh] min-h-[290px] max-h-[430px] sm:h-[46svh] sm:max-h-[460px]">
          {!imgError ? (
            <motion.div
              className="relative w-full h-[112%] -top-[6%]"
              style={{ y: parallaxY }}
              initial={prefersReducedMotion ? { opacity: 1, scale: 1.03 } : { opacity: 0, scale: 1.09 }}
              animate={{ opacity: 1, scale: 1.03 }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src={CLINIC_ASSETS.facadePhoto}
                alt="Fachada da Alergo Vacinas Clínica de Vacinação em Rio Verde – GO"
                className="hero-photo object-[30%_22%] sm:object-[36%_22%]"
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                onError={() => setImgError(true)}
              />
            </motion.div>
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{
                background:
                  'linear-gradient(160deg, rgba(234,248,255,0.28) 0%, rgba(18,203,181,0.22) 100%)',
              }}
            >
              <span className="text-white/90 text-sm font-medium">
                Alergo Vacinas · Rio Verde – GO
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
