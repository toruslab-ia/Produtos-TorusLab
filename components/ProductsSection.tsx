import React from 'react';
import { PRODUCTS } from '../constants';
import { ProductCard } from './ProductCard';

export const ProductsSection: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-torus-dark mb-4">
            Ecossistema Integrado
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Uma suíte completa de soluções desenhadas especificamente para os desafios regulatórios do Brasil.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};