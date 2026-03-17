'use client';

import React from 'react';
import Experience3D from '@/components/Experience3D';
import Chapter from '@/components/Chapter';

import Footer from '@/components/Footer';
import Testimonials from '@/components/Testimonials';
import Differentials from '@/components/Differentials';
import Hero from '@/components/Hero';
import Introduction from '@/components/Introduction';
import Closing from '@/components/Closing';
import CTA from '@/components/CTA';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <div>
      <Hero />
      <Introduction />
      <Experience3D>
        <Navbar />

        <div className="container mx-auto">

          {/* Intro */}
          <section id="methodology" className="flex flex-col items-center justify-center min-h-screen px-4">
            <div className="max-w-4xl w-full p-12 md:p-20 rounded-3xl bg-card/30 backdrop-blur-2xl border border-primary/10 shadow-2xl relative group overflow-hidden text-center">
              {/* Decorative background glows */}
              <div className="absolute -top-32 -left-32 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all duration-1000 pointer-events-none" />
              <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all duration-1000 pointer-events-none" />

              <h1 className="text-5xl md:text-8xl mb-8 font-bold leading-tight tracking-tight max-w-5xl mx-auto relative z-10">
                Como funciona nossa análise genômica
              </h1>
              <p className="text-sm md:text-lg text-emerald-500 tracking-[0.3em] uppercase font-bold max-w-3xl mx-auto leading-relaxed relative z-10">
                Do material biológico ao laudo completo em menos de 24 horas, com rastreabilidade total e segurança de dados.
              </p>
            </div>
          </section>

          <Chapter
            number="01"
            title="A Origem: Coleta de Alta Fidelidade"
            description="Tudo começa com a preservação da integridade molecular. Utilizamos kits de coleta ultra-precisos para swab oral, sangue periférico ou tecidos complexos. Garantimos que sua assinatura genética seja capturada sem interferências, enviando a logística diretamente ao seu domicílio ou parceiro clínico estratégico."
            align="left"
          />

          <Chapter
            number="02"
            title="O Refino: Extração Automatizada"
            description="Transformamos material biológico em dados puros. Através de métodos robóticos de última geração, o DNA é isolado com pureza absoluta, passando por um controle de qualidade multidimensional que valida cada nanograma antes de prosseguir para a fase de decodificação."
            align="right"
          />

          <Chapter
            number="03"
            title="A Decifração: Sequenciamento NGS"
            description="Mergulhamos nas profundezas do seu código. Utilizando Next-Generation Sequencing (NGS) de alta profundidade, lemos cada base do seu genoma com precisão cirúrgica, gerando terabytes de dados brutos que compõem o mapa fundamental da sua biologia única."
            align="left"
          />

          <div className="h-[20vh]" />

          <Chapter
            number="04"
            title="O Nexo: Inteligência Bioinformática"
            description="Onde o código encontra o significado. Nossos pipelines computacionais avançados processam variantes, SNPs e CNVs em segundos, correlacionando-os com as descobertas científicas mais recentes. Uma curadoria minuciosa realizada por especialistas em genética clínica garante que nenhuma informação vital passe despercebida."
            align="right"
          />

          <div className="h-[20vh]" />

          <Chapter
            number="05"
            title="O Legado: Laudo Dinâmico"
            description="Mais do que um papel, um roteiro para sua vitalidade. Entregamos um relatório clínico estruturado e interativo em nossa plataforma segura, acompanhado de aconselhamento genético personalizado para que você entenda não apenas seus riscos, mas suas potencialidades infinitas."
            align="left"
          />

          {/* Closing */}
          <Closing />
        </div>
      </Experience3D>
      <Differentials />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
