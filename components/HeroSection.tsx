import React from 'react';
import { TechPattern, AmazonLeafVector, PaulistaVector } from './BrasilianVectors';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white to-[#f0f7f4] pt-20">
      
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 text-torus-green">
        <TechPattern className="opacity-30" />
      </div>
      
      {/* Decorative Vectors - Subtle Integration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 opacity-10 pointer-events-none">
        <AmazonLeafVector className="text-torus-green w-full h-full" />
      </div>
      <div className="absolute bottom-0 left-10 w-64 h-32 opacity-10 pointer-events-none">
        <PaulistaVector className="text-torus-green w-full h-full" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-torus-light/20 border border-torus-light/50 text-torus-green text-sm font-semibold tracking-wider uppercase">
          Líder Brasileira em Automação & IA
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-torus-dark mb-6 tracking-tight leading-tight">
          Transformando a Complexidade <br />
          em <span className="text-transparent bg-clip-text bg-gradient-to-r from-torus-green to-torus-light">Vantagem Competitiva</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Somos o parceiro estratégico para a transformação digital segura dos setores jurídico e fiscal. 
          Unimos inteligência de dados, compliance nativo e a robustez necessária para o mercado brasileiro.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-4 bg-torus-green text-white rounded-lg font-semibold hover:bg-[#6a9575] transition-all shadow-lg shadow-torus-green/20 transform hover:-translate-y-1">
            Conheça Nossas Soluções
          </button>
          <button className="px-8 py-4 bg-white text-torus-green border border-torus-green/30 rounded-lg font-semibold hover:bg-torus-offwhite/30 transition-all">
            Fale com Especialistas
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-torus-green/50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};