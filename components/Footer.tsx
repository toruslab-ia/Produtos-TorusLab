import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-torus-light/20 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
          <div className="mb-4 md:mb-0">
            <Logo />
            <p className="mt-4 text-sm text-gray-500 max-w-xs">
              Transformando a complexidade regulatória do Brasil em fluxo digital inteligente.
            </p>
          </div>
          
          <div className="flex gap-8 text-sm text-gray-600">
            <a href="#" className="hover:text-torus-green transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-torus-green transition-colors">Instagram</a>
            <a href="#" className="hover:text-torus-green transition-colors">Contato</a>
          </div>
          
          <div className="text-right text-xs text-gray-400">
            <p>&copy; {new Date().getFullYear()} TorusLab Tecnologia.</p>
            <p>Todos os direitos reservados.</p>
            <p className="mt-2">São Paulo • Brasil</p>
          </div>
        </div>
      </div>
    </footer>
  );
};