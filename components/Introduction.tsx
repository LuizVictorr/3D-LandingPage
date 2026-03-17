'use client';

import React, { useEffect, useRef, useState } from 'react';

const Introduction: React.FC = () => {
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
    <section id="about" ref={sectionRef} className="py-24 px-4 bg-black relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-emerald-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className={`max-w-7xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side: Content */}
          <div className="flex-1 space-y-8">
            <div className={`inline-block px-4 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] uppercase tracking-[0.5em] font-bold transition-all duration-1000 ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              Quem Somos
            </div>
            
            <h2 className={`text-4xl md:text-6xl font-bold leading-tight tracking-tight transition-all duration-1000 delay-100 ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Pioneirismo em <br />
              <span className="text-emerald-500 glow-emerald">Inteligência Biológica</span>
            </h2>

            <p className={`text-gray-400 text-lg leading-relaxed max-w-2xl transition-all duration-1000 delay-200 ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Nascemos da convergência entre biologia molecular e processamento de dados em alta escala. A Vórtice não é apenas um laboratório, mas um nexo tecnológico dedicado a traduzir o código da vida em longevidade e precisão clínica.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div 
                className={`p-6 rounded-2xl bg-card/10 border border-white/5 backdrop-blur-sm hover:border-emerald-500/30 transition-all duration-1000 delay-300 ease-[var(--ease-out-expo)] group ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
              >
                <div className="text-emerald-500 text-xl font-bold mb-2 group-hover:scale-110 transition-transform origin-left">Precisão Absoluta</div>
                <p className="text-gray-500 text-sm">Sequenciamento de última geração com 99.9% de fidelidade molecular.</p>
              </div>
              <div 
                className={`p-6 rounded-2xl bg-card/10 border border-white/5 backdrop-blur-sm hover:border-emerald-500/30 transition-all duration-1000 delay-400 ease-[var(--ease-out-expo)] group ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
              >
                <div className="text-emerald-500 text-xl font-bold mb-2 group-hover:scale-110 transition-transform origin-left">Inovação Ágil</div>
                <p className="text-gray-500 text-sm">Pipelines de bioinformática exclusivos que entregam resultados em tempo recorde.</p>
              </div>
            </div>
          </div>

          {/* Right Side: Visual/About Card */}
          <div className={`flex-1 w-full max-w-xl transition-all duration-[1.2s] delay-500 ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-90 translate-x-10'}`}>
            <div className="relative group">
              {/* Glow effect hinter the card */}
              <div className="absolute inset-0 bg-emerald-500/10 rounded-3xl blur-2xl group-hover:bg-emerald-500/20 transition-all duration-700" />
              
              <div className="relative p-10 rounded-3xl bg-card/20 border border-emerald-500/10 backdrop-blur-3xl shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                  <div className="w-24 h-24 border-t-2 border-r-2 border-emerald-500 rounded-tr-3xl" />
                </div>

                <div className="space-y-6 relative z-10">
                  <h3 className="text-2xl font-bold text-white">Nossa Missão</h3>
                  <p className="text-gray-300 leading-relaxed italic">
                    "Democratizar o acesso à genômica de alta complexidade, transformando dados genéticos em decisões que salvam vidas e otimizam o potencial humano."
                  </p>
                  
                  <div className="pt-6 border-t border-white/5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <div className="w-6 h-6 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                      <div>
                        <div className="text-white font-bold text-sm">Vórtice Lab Global</div>
                        <div className="text-emerald-500/60 text-xs tracking-widest uppercase">Padrão Ouro em NGS</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative scanning line animation */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent animate-scan pointer-events-none" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Introduction;
