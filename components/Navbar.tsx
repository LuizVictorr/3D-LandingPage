'use client';

import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Sobre', href: '#about' },
    { name: 'Metodologia', href: '#methodology' },
    { name: 'Diferenciais', href: '#differentials' },
    { name: 'Depoimentos', href: '#testimonials' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled || isMobileMenuOpen ? 'bg-black/60 backdrop-blur-xl py-4 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-8 flex justify-between items-center text-center">
        <div className="text-xl font-bold tracking-widest glow-emerald">VÓRTICE GENÔMICA</div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[10px] tracking-[0.3em] uppercase font-bold text-white/70 hover:text-emerald-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
          
          <a 
            href="#join"
            className="px-6 py-2 rounded-full bg-emerald-500 text-black font-black text-[10px] tracking-widest uppercase hover:bg-emerald-400 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:scale-105 active:scale-95"
          >
            Junte-se
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <div className="md:hidden flex items-center gap-4">
          <a 
            href="#join"
            className="px-4 py-1.5 rounded-full bg-emerald-500 text-black font-bold text-[9px] tracking-widest uppercase"
          >
            Junte-se
          </a>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-8 h-8 flex flex-col justify-center gap-1.5 cursor-pointer group relative z-50"
          >
            <div className={`w-full h-px bg-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <div className={`w-full h-px bg-white transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
            <div className={`w-full h-px bg-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full overflow-hidden transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-black/95 backdrop-blur-3xl border-t border-white/5 py-8 px-8 flex flex-col gap-6 items-center shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm tracking-[0.4em] uppercase font-bold text-white/80 hover:text-emerald-400 transition-colors w-full text-center py-4 border-b border-white/5 last:border-none"
            >
              {link.name}
            </a>
          ))}
          
          <div className="pt-4 w-full text-center">
            <p className="text-[9px] tracking-[0.6em] text-emerald-500/40 uppercase font-bold mb-4">
              Padrão Ouro em NGS
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
