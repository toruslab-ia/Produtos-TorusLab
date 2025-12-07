import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { NAV_LINKS } from '../constants';
import { Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Logo />

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-gray-600 hover:text-torus-green font-medium text-sm transition-colors uppercase tracking-wide"
            >
              {link.name}
            </a>
          ))}
          <button className="px-5 py-2 bg-torus-green text-white rounded-full text-sm font-semibold hover:bg-[#6a9575] transition-colors shadow-lg shadow-torus-green/20">
            Acessar Plataforma
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-torus-dark"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-100 md:hidden flex flex-col p-6 shadow-xl">
           {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="py-3 text-gray-700 font-medium border-b border-gray-50 last:border-0"
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};