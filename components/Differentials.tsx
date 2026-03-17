'use client';

import React, { useEffect, useRef, useState } from 'react';

const differentials = [
  {
    icon: "🎯",
    title: "Precisão clínica certificada",
    content: "Certificação ISO 15189 e acreditação PALC. Todos os ensaios validados de acordo com diretrizes ACMG."
  },
  {
    icon: "🔒",
    title: "Segurança e privacidade de dados",
    content: "Conformidade com LGPD e GDPR. Dados genômicos armazenados em nuvem privativa com criptografia AES-256."
  },
  {
    icon: "🌐",
    title: "Banco de dados proprietário",
    content: "Mais de 2 milhões de variantes catalogadas na população brasileira, aumentando a assertividade dos laudos."
  },
  {
    icon: "⚕️",
    title: "Equipe multidisciplinar",
    content: "Geneticistas, bioinformatas e médicos especialistas trabalham juntos em cada caso para garantir o melhor resultado."
  }
];

const Differentials: React.FC = () => {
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
    <section id="differentials" ref={sectionRef} className="relative py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] uppercase tracking-[0.4em] font-bold mb-6">
            Diferenciais
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            Por que escolher a Vórtice?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
            Combinamos infraestrutura de laboratório de referência com tecnologia de análise de dados de última geração.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {differentials.map((item, index) => (
            <div
              key={index}
              className={`group relative p-10 rounded-3xl bg-card/30 backdrop-blur-2xl border border-primary/10 hover:border-emerald-500/30 transition-all duration-1000 ease-[var(--ease-out-expo)] shadow-2xl overflow-hidden ${isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-20'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Card Background Glow */}
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all duration-1000" />

              <div className="text-4xl mb-6 relative z-10">{item.icon}</div>
              <h3 className="text-xl font-bold mb-4 text-white relative z-10 group-hover:text-emerald-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-400 leading-relaxed font-medium relative z-10">
                {item.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentials;
