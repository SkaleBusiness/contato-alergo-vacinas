import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { CLINIC_LINKS } from '../constants/links';
import {
  GoogleLogoIcon,
  LocationPinIcon,
  OutlinedStarIcon,
  VaccineShieldIcon,
  WhatsAppIcon,
} from './Icons';

interface ActionItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  surfaceClass: string;
  isPrimary?: boolean;
  isLightSurface?: boolean;
  icon: React.ReactNode;
}

const ACTION_ITEMS: ActionItem[] = [
  {
    id: 'whatsapp-primary',
    title: 'Fale com a Alergo',
    subtitle: 'Agende sua vacinação e tire suas dúvidas.',
    href: CLINIC_LINKS.whatsapp,
    surfaceClass: 'liquid-glass-turquoise',
    isPrimary: true,
    icon: (
      <div className="relative flex items-center justify-center w-12 h-12 rounded-[16px] bg-white/20 border border-white/45 shadow-[inset_0_1px_1px_rgba(255,255,255,0.65)] shrink-0">
        <WhatsAppIcon className="w-7 h-7 text-white drop-shadow-sm" />
      </div>
    ),
  },
  {
    id: 'vaccine-info',
    title: 'Consulte sua vacina',
    subtitle: 'Informações sobre vacinas e disponibilidade.',
    href: CLINIC_LINKS.whatsapp,
    surfaceClass: 'liquid-glass-blue',
    icon: (
      <div className="flex items-center justify-center w-11 h-11 rounded-[15px] bg-white/16 border border-white/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] shrink-0">
        <VaccineShieldIcon className="w-6 h-6 text-[#EAF8FF]" />
      </div>
    ),
  },
  {
    id: 'clinic-location',
    title: 'Nossa localização',
    subtitle: 'Encontre a Alergo Vacinas em Rio Verde.',
    href: CLINIC_LINKS.maps,
    surfaceClass: 'liquid-glass-institutional',
    icon: (
      <div className="flex items-center justify-center w-11 h-11 rounded-[15px] bg-white/14 border border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)] shrink-0">
        <LocationPinIcon className="w-6 h-6 text-[#E6F8F6]" />
      </div>
    ),
  },
  {
    id: 'google-review',
    title: 'Avalie-nos no Google',
    subtitle: 'Sua opinião é importante para nós.',
    href: CLINIC_LINKS.googleReview,
    surfaceClass: 'liquid-glass-white-blue',
    isLightSurface: true,
    icon: (
      <div className="relative flex items-center justify-center w-11 h-11 rounded-[15px] bg-white border border-[#008FC4]/15 shadow-sm shrink-0">
        <GoogleLogoIcon className="w-6 h-6" />
        <span
          aria-hidden="true"
          className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-5 h-5 rounded-full bg-[#EAF8FF] border border-[#008FC4]/25 shadow-xs"
        >
          <OutlinedStarIcon className="w-3 h-3 text-[#008FC4]" />
        </span>
      </div>
    ),
  },
];

export function ActionButtons() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <nav aria-label="Links principais da Alergo Vacinas" className="w-full space-y-3.5">
      {ACTION_ITEMS.map((item, index) => (
        <motion.a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.55,
            delay: 0.18 + index * 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          className={`group relative flex items-center gap-3.5 w-full overflow-hidden rounded-[22px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#008FC4] ${
            item.isPrimary ? 'min-h-[82px] px-4 py-4' : 'min-h-[74px] px-4 py-3.5'
          } ${item.surfaceClass}`}
        >
          {/* Specular top refraction highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent opacity-80"
          />

          {/* Periodic luminous shimmer sweep on primary CTA */}
          {item.isPrimary && (
            <span
              aria-hidden="true"
              className="shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
          )}

          {/* Subtle interactive glow on hover/press */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-200 ${
              item.isLightSurface
                ? 'bg-gradient-to-r from-[#00B4F7]/5 via-white/30 to-[#12CBB5]/5'
                : 'bg-gradient-to-r from-white/10 via-white/15 to-transparent'
            }`}
          />

          {/* Left Icon */}
          <div className="relative z-10 transition-transform duration-200 group-hover:scale-105">
            {item.icon}
          </div>

          {/* Vertically centered Title & Subtitle */}
          <div className="relative z-10 flex-1 min-w-0 text-left">
            <span
              className={`block font-semibold leading-tight tracking-[-0.01em] ${
                item.isPrimary ? 'text-[17px] sm:text-[18px]' : 'text-[15.5px] sm:text-[16px]'
              } ${item.isLightSurface ? 'text-[#004B63]' : 'text-white'}`}
            >
              {item.title}
            </span>
            <span
              className={`block mt-0.5 text-[12.5px] sm:text-[13px] font-normal leading-snug ${
                item.isLightSurface ? 'text-[#006B85]' : 'text-[#EAF8FF]/92'
              }`}
            >
              {item.subtitle}
            </span>
          </div>

          {/* Right Arrow Indicator */}
          <ChevronRight
            aria-hidden="true"
            className={`relative z-10 w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${
              item.isLightSurface ? 'text-[#008FC4]' : 'text-white/85 group-hover:text-white'
            }`}
          />
        </motion.a>
      ))}
    </nav>
  );
}
