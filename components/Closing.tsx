'use client';

import React, { useEffect, useRef, useState } from 'react';

const Closing: React.FC = () => {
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
    <section ref={sectionRef} className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 relative overflow-hidden bg-transparent py-24">

      {/* Background Decorative Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 left-1/4 w-96 h-96 bg-emerald-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div id="join" className={`max-w-4xl w-full p-12 md:p-24 rounded-[4rem] bg-card/10 border border-emerald-500/20 backdrop-blur-3xl shadow-3xl relative group overflow-hidden transition-all duration-[1.2s] ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 scale-100 blur-0 translate-y-0' : 'opacity-0 scale-95 blur-md translate-y-10'}`}>

        {/* Holographic background decoration */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent animate-scan pointer-events-none" />

        <div className="relative z-10 space-y-10">
          <div className="inline-block px-4 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] uppercase tracking-[0.5em] font-bold">
            Comprometimento Humano
          </div>

          <h3 className="text-4xl md:text-6xl font-black leading-tight tracking-tighter">
            A inteligência genética <br />
            <span className="text-emerald-500 glow-emerald">a serviço da sua vida</span>
          </h3>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            O código para a sua longevidade e bem-estar está pronto para ser revelado. Inicie sua jornada genomica hoje com a tecnologia de precisão da Vórtice.
          </p>

          <div className="pt-8">
            <button className="px-16 py-5 rounded-full bg-emerald-500 text-black font-black text-sm tracking-widest uppercase hover:bg-emerald-400 transition-all shadow-[0_0_40px_rgba(16,185,129,0.4)] hover:scale-105 active:scale-95 group relative overflow-hidden">
              <span className="relative z-10">Iniciar Protocolo Vital</span>
            </button>
          </div>
        </div>

        {/* Decorative elements behind the card */}
        <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      </div>
    </section>
  );
};

export default Closing;
