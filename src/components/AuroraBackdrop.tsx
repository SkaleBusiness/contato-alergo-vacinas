import React from 'react';

export function AuroraBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Top-right luminous white/cyan highlight */}
      <div
        className="aurora-orb-a absolute -top-24 -right-20 w-[440px] h-[440px] sm:w-[620px] sm:h-[620px] rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(234, 248, 255, 0.38) 0%, rgba(18, 203, 181, 0.22) 45%, transparent 72%)',
        }}
      />

      {/* Mid-left turquoise aurora wave */}
      <div
        className="aurora-orb-b absolute top-[32%] -left-28 w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] rounded-full blur-[100px]"
        style={{
          background:
            'radial-gradient(circle, rgba(18, 203, 181, 0.34) 0%, rgba(0, 180, 247, 0.16) 50%, transparent 74%)',
        }}
      />

      {/* Lower deep-blue & luminous turquoise reflection */}
      <div
        className="aurora-orb-a absolute -bottom-28 right-[-10%] w-[460px] h-[460px] sm:w-[640px] sm:h-[640px] rounded-full blur-[110px]"
        style={{
          animationDelay: '-7s',
          background:
            'radial-gradient(circle, rgba(18, 203, 181, 0.28) 0%, rgba(0, 107, 133, 0.36) 52%, transparent 76%)',
        }}
      />

      {/* Subtle soft defocused light points */}
      <div
        className="bokeh-particle absolute top-[48%] left-[18%] w-20 h-20 rounded-full blur-[24px]"
        style={{ background: 'rgba(255, 255, 255, 0.22)' }}
      />
      <div
        className="bokeh-particle absolute top-[66%] right-[16%] w-28 h-28 rounded-full blur-[30px]"
        style={{
          animationDelay: '-4s',
          background: 'rgba(230, 248, 246, 0.20)',
        }}
      />
      <div
        className="bokeh-particle absolute top-[84%] left-[24%] w-24 h-24 rounded-full blur-[28px]"
        style={{
          animationDelay: '-8s',
          background: 'rgba(0, 180, 247, 0.24)',
        }}
      />
    </div>
  );
}
