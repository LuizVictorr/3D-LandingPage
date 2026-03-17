'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden bg-black pt-20">

      {/* Background Layer: Grain & Glows */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay" />
      <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[150px] animate-pulse pointer-events-none" />
      <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-emerald-700/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">

          {/* Left Side: Sophisticated Content */}
          {/* Left Side: Sophisticated Content */}
          <div className="flex-1 max-w-2xl">
            <div className={`flex items-center gap-4 mb-8 transition-all duration-1000 ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <span className="w-12 h-px bg-emerald-500" />
              <span className="text-emerald-500 text-xs font-bold tracking-[0.5em] uppercase">Vórtice Genômica</span>
            </div>

            <h1 className={`text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-white/40 transition-all duration-1000 delay-100 ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              O FUTURO <br />
              ESTÁ EM SEU <br />
              <span className="text-emerald-500 glow-emerald">CÓDIGO</span>
            </h1>

            <p className={`text-gray-400 text-lg md:text-xl font-medium leading-relaxed max-w-xl mb-10 transition-all duration-1000 delay-200 ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Transformamos dados genéticos complexos em insights vitais.
              Avançamos a medicina de precisão através de sequenciamento massivo e inteligência de dados proprietary.
            </p>

            <div className={`flex flex-wrap gap-6 items-center transition-all duration-1000 delay-300 ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <button className="px-12 py-5 rounded-full bg-emerald-500 text-black font-black text-sm tracking-widest uppercase hover:bg-emerald-400 transition-all shadow-[0_0_40px_rgba(16,185,129,0.3)] hover:scale-105 active:scale-95">
                Protocolo Vital
              </button>
              <button className="flex items-center gap-3 text-white font-bold text-sm tracking-widest uppercase hover:text-emerald-400 transition-colors group">
                Explorar Ciência
                <span className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-emerald-500 group-hover:translate-x-2 transition-all">
                  →
                </span>
              </button>
            </div>

            {/* Micro Stats */}
            <div className={`grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-white/5 transition-all duration-1000 delay-400 ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div>
                <div className="text-2xl font-bold text-white">99.9%</div>
                <div className="text-[10px] text-emerald-500/60 font-bold uppercase tracking-widest">Precisão</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">24h</div>
                <div className="text-[10px] text-emerald-500/60 font-bold uppercase tracking-widest">Turnaround</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">5k+</div>
                <div className="text-[10px] text-emerald-500/60 font-bold uppercase tracking-widest">Análises/Mês</div>
              </div>
            </div>
          </div>

          {/* Right Side: Abstract Visual Element */}
          <div className={`flex-1 relative w-full aspect-square lg:aspect-auto lg:h-[700px] transition-all duration-[1.5s] delay-500 ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 scale-100 rotate-0 translate-y-0' : 'opacity-0 scale-95 rotate-3 translate-y-12'}`}>
            <div className="relative w-full h-full rounded-[4rem] overflow-hidden border border-white/5 shadow-3xl group">

              {/* Image Container with Parallax-ready feel */}
              <div className={`absolute inset-0 transition-transform duration-[10s] ease-out ${isVisible ? 'scale-100' : 'scale-125'}`}>
                <Image
                  src="/assets/hero-biotech.png"
                  alt="Biotechnology Abstract Visualization"
                  fill
                  className="object-cover brightness-90 saturate-50 group-hover:saturate-100 transition-all duration-1000"
                  priority
                />
              </div>

              {/* Glass Overlay Elements */}
              <div className={`absolute bottom-10 left-10 p-8 glass rounded-3xl border-emerald-500/20 max-w-[280px] hidden md:block transition-all duration-1000 delay-1000 ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-4">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="text-white font-bold mb-2">Monitoramento Ativo</div>
                <p className="text-white/60 text-xs leading-relaxed">Pipelines automatizados de análise constante de variantes genéticas raras.</p>
              </div>

              {/* Floating Decorative Rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full pointer-events-none animate-[spin_20s_linear_infinite]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-emerald-500/5 rounded-full pointer-events-none animate-[spin_30s_linear_infinite_reverse]" />
            </div>

            {/* External floating element */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 glass rounded-2xl flex flex-col items-center justify-center gap-2 border-white/10 hidden lg:flex shadow-2xl transition-all duration-1000 delay-[1.2s] ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
              <div className="text-3xl font-bold text-emerald-500 underline decoration-emerald-500/30">AI</div>
              <div className="text-[10px] text-white/40 tracking-[0.3em] font-bold uppercase">Enhanced</div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};

export default Hero;
