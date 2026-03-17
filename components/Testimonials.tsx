import React, { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    name: "Dra. Renata Meireles",
    role: "Oncogeneticista — Hospital das Clínicas SP",
    content: "A qualidade dos laudos da GenomeLab mudou nossa abordagem em oncologia de precisão. Variantes que antes levavam semanas para identificar são entregues em menos de 24 horas, com curadoria clínica impecável.",
    avatar: "RM"
  },
  {
    name: "Carlos Santana",
    role: "CTO — Grupo Saúde Conectada",
    content: "Integramos a API da GenomeLab ao nosso sistema de prontuário eletrônico. A documentação técnica é excelente e o suporte à integração foi ágil e profissional. Recomendo a qualquer rede hospitalar.",
    avatar: "CS"
  },
  {
    name: "Prof.ª Lucia Ferreira",
    role: "Pesquisadora — FIOCRUZ",
    content: "Nossa pesquisa em doenças raras avançou significativamente com o banco de variantes proprietário da GenomeLab. A cobertura da população brasileira é incomparável às bases internacionais.",
    avatar: "LF"
  }
];

const Testimonials: React.FC = () => {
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
    <section id="testimonials" ref={sectionRef} className="relative z-10 py-32 px-6 bg-black/40 backdrop-blur-sm overflow-hidden">
      {/* Background Accent */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-emerald-500/5 rounded-full blur-[160px] pointer-events-none transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} />

      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-24 transition-all duration-1000 ease-[var(--ease-out-expo)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-xs uppercase tracking-[0.6em] text-emerald-500 mb-6 font-bold">Depoimentos</h2>
          <h3 className="text-4xl md:text-6xl text-white/90 leading-tight font-bold mb-8">
            O que dizem nossos parceiros
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
            Hospitais, clínicas e centros de pesquisa que já utilizam a GenomeLab em sua rotina diagnóstica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`group relative p-8 rounded-2xl border border-primary/10 bg-card/30 backdrop-blur-xl hover:bg-card/40 transition-all duration-1000 ease-[var(--ease-out-expo)] hover:border-emerald-500/30 overflow-hidden ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
              style={{ transitionDelay: `${i * 150 + 300}ms` }}
            >
              {/* Decorative background glows */}
              <div className="absolute -top-16 -right-16 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all duration-700" />
              
              <div className="flex text-emerald-500 text-xs mb-6 gap-1">
                {Array(5).fill(0).map((_, i) => <span key={i}>★</span>)}
              </div>

              <p className="text-gray-300 leading-relaxed text-sm font-medium italic mb-8">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-emerald-500/30 flex items-center justify-center text-[10px] font-bold tracking-tighter text-emerald-500 bg-emerald-500/5 shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-[0.1em] text-white/90">{t.name}</h4>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-500/60 font-medium">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Closing micro-copy */}
        <div className={`mt-20 text-center transition-opacity duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-[9px] tracking-[0.5em] text-emerald-500/40 uppercase font-bold">
            Junte-se a 4.209 cidadãos na fronteira genética
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
