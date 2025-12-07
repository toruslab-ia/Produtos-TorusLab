import React from 'react';
import { ProductData } from '../types';

export const ProductCard: React.FC<{ product: ProductData }> = ({ product }) => {
  const Icon = product.icon;

  return (
    <div className="group relative glass-card rounded-2xl p-8 hover:shadow-xl hover:shadow-torus-green/10 transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-torus-light/50 overflow-hidden">
      {/* Hover Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-torus-offwhite/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-torus-green to-torus-light flex items-center justify-center mb-6 shadow-md text-white group-hover:scale-110 transition-transform duration-300">
          <Icon size={28} />
        </div>
        
        <h3 className="text-2xl font-bold text-torus-dark mb-3">{product.title}</h3>
        
        <p className="text-gray-600 mb-6 leading-relaxed text-sm">
          {product.description}
        </p>
        
        <div className="border-t border-torus-light/30 pt-4">
          <span className="text-xs font-bold text-torus-green uppercase tracking-wide block mb-2">
            Diferencial Competitivo
          </span>
          <p className="text-sm text-gray-500 italic">
            "{product.differential}"
          </p>
        </div>
      </div>
      
      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-torus-light/10 rounded-bl-full -mr-10 -mt-10 transition-all group-hover:bg-torus-light/20" />
    </div>
  );
};