import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const REASONS = [
  {
    title: "Inovação Brasileira de Ponta",
    description: "Tecnologia global desenvolvida com DNA local. Entendemos as nuances que ferramentas estrangeiras ignoram."
  },
  {
    title: "IA Generativa & Estatística",
    description: "Combinamos o poder da IA generativa com o rigor da estatística aplicada para resultados precisos e auditáveis."
  },
  {
    title: "Contexto Nacional",
    description: "Dados e automações treinados especificamente na legislação e jurisprudência do Brasil (CNJ, RFB)."
  },
  {
    title: "Escalabilidade Operacional",
    description: "Arquitetura robusta preparada para grandes volumes de dados e transações críticas."
  }
];

export const WhySection: React.FC = () => {
  return (
    <section id="why" className="py-24 bg-torus-dark text-white relative overflow-hidden">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-torus-dark to-[#3d554a] opacity-90" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-torus-offwhite">
              Por que a TorusLab é Diferente?
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Não somos apenas fornecedores de software; somos arquitetos de uma nova era jurídica e fiscal. 
              Enquanto o mercado adapta soluções legadas, nós construímos o futuro do fluxo regulatório.
            </p>
            <button className="text-torus-green font-bold bg-white px-6 py-3 rounded-lg hover:bg-torus-offwhite transition-colors">
              Agende uma Demo
            </button>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {REASONS.map((reason, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-torus-green/30">
                <CheckCircle2 className="text-torus-green shrink-0 mt-1" />
                <div>
                  <h4 className="text-xl font-semibold mb-2 text-torus-light">{reason.title}</h4>
                  <p className="text-gray-400 text-sm">{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};