import React from 'react';
import { AuroraBackdrop } from './components/AuroraBackdrop';
import { HeroFacade } from './components/HeroFacade';
import { ActionButtons } from './components/ActionButtons';
import { SkaleSignatureCard } from './components/SkaleSignatureCard';

export default function App() {
  return (
    <div className="relative min-h-dvh w-full alergo-aurora-canvas overflow-x-clip">
      {/* Shared animated Aurora Blue & Turquoise illumination */}
      <AuroraBackdrop />

      {/* Main single-flow seamless experience */}
      <div className="relative z-10 flex flex-col min-h-dvh">
        <HeroFacade />

        <main className="relative z-10 w-full max-w-[500px] mx-auto -mt-10 sm:-mt-12 px-4 sm:px-5 pb-[max(2.25rem,env(safe-area-inset-bottom))] space-y-5 flex-1 flex flex-col justify-between">
          {/* 4 Mandatory Priority Action Buttons */}
          <ActionButtons />

          {/* High-Priority Skale Marketing Institutional Signature */}
          <div className="pt-2">
            <SkaleSignatureCard />
          </div>
        </main>
      </div>
    </div>
  );
}
