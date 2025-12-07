import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductsSection } from './components/ProductsSection';
import { WhySection } from './components/WhySection';
import { BrazilianStrip } from './components/BrazilianStrip';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#f8fcf9] selection:bg-torus-green selection:text-white">
      <Header />
      <main>
        <HeroSection />
        <ProductsSection />
        <BrazilianStrip />
        <WhySection />
      </main>
      <Footer />
    </div>
  );
}

export default App;