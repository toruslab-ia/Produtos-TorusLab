import React from 'react';
import { AmazonLeafVector, PaulistaVector, SugarloafVector } from './BrasilianVectors';

export const BrazilianStrip: React.FC = () => {
  return (
    <section className="py-16 bg-torus-offwhite/30 border-y border-torus-light/20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 md:gap-0">
          
          {/* Element 1: Amazonia */}
          <div className="flex flex-col items-center group cursor-default">
            <div className="w-32 h-32 text-torus-green group-hover:scale-110 transition-transform duration-500 ease-out">
              <AmazonLeafVector className="w-full h-full drop-shadow-lg" />
            </div>
            <span className="mt-4 text-xs font-bold tracking-[0.3em] text-torus-dark/50 uppercase">
              Natureza Algorítmica
            </span>
          </div>

          {/* Divider Line */}
          <div className="hidden md:block h-24 w-px bg-gradient-to-b from-transparent via-torus-green/40 to-transparent" />

          {/* Element 2: Paulista */}
          <div className="flex flex-col items-center group cursor-default">
            <div className="w-48 h-32 text-torus-green group-hover:scale-110 transition-transform duration-500 ease-out">
              <PaulistaVector className="w-full h-full drop-shadow-lg" />
            </div>
            <span className="mt-4 text-xs font-bold tracking-[0.3em] text-torus-dark/50 uppercase">
              Horizonte Corporativo
            </span>
          </div>

          {/* Divider Line */}
          <div className="hidden md:block h-24 w-px bg-gradient-to-b from-transparent via-torus-green/40 to-transparent" />

          {/* Element 3: Rio */}
          <div className="flex flex-col items-center group cursor-default">
            <div className="w-40 h-32 text-torus-green group-hover:scale-110 transition-transform duration-500 ease-out">
              <SugarloafVector className="w-full h-full drop-shadow-lg" />
            </div>
            <span className="mt-4 text-xs font-bold tracking-[0.3em] text-torus-dark/50 uppercase">
              Fluxo Orgânico
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};