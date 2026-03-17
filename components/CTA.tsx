'use client';

import React, { useEffect, useRef, useState } from 'react';

const CTA: React.FC = () => {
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
    <section id="join" ref={sectionRef} className="py-32 px-6 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none opacity-50" />
      
      <div className={`container mx-auto max-w-5xl p-12 md:p-24 rounded-[3.5rem] bg-card/20 backdrop-blur-3xl border border-primary/10 shadow-3xl relative group overflow-hidden transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-95'}`}>
        
        {/* Corner Decorations */}
        <div className="absolute -top-12 -left-12 w-24 h-24 border-t-2 border-l-2 border-emerald-500/30 rounded-tl-3xl group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute -bottom-12 -right-12 w-24 h-24 border-b-2 border-r-2 border-emerald-500/30 rounded-br-3xl group-hover:scale-110 transition-transform duration-700" />

        <div className="relative z-10 text-center">
          <h2 className="text-4xl md:text-7xl font-bold leading-tight tracking-tight mb-8">
            Pronto para transformar sua<br />
            <span className="text-emerald-500 glow-emerald">prática com genômica?</span>
          </h2>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-16 font-medium leading-relaxed">
            Fale com nossos especialistas e descubra como a GenomeLab pode integrar soluções de DNA à rotina do seu laboratório ou clínica.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="px-12 py-5 rounded-full bg-emerald-500 text-black font-bold text-sm tracking-widest uppercase hover:bg-emerald-400 transition-all shadow-[0_0_40px_rgba(16,185,129,0.5)] hover:scale-105 active:scale-95">
              Solicitar demonstração
            </button>
            <button className="px-12 py-5 rounded-full border border-emerald-500/30 text-emerald-500 font-bold text-sm tracking-widest uppercase hover:bg-emerald-500/5 hover:border-emerald-500 transition-all flex items-center gap-2 group/btn">
              Baixar portfólio técnico
              <span className="group-hover/btn:translate-y-1 transition-transform">↓</span>
            </button>
          </div>
        </div>

        {/* Floating background particles (CSS only for simplicity) */}
        <div className="absolute top-10 right-10 w-2 h-2 bg-emerald-500/20 rounded-full animate-pulse" />
        <div className="absolute bottom-20 left-10 w-3 h-3 bg-emerald-500/20 rounded-full animate-pulse delay-700" />
      </div>
    </section>
  );
};

export default CTA;
