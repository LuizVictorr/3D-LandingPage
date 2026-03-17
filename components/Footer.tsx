import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 w-full bg-black/80 backdrop-blur-2xl border-t border-white/5 pt-32 pb-16 px-6 font-sans">
      {/* Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-emerald-600/5 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          {/* Brand Section */}
          <div className="md:col-span-5">
            <h2 className="text-4xl font-bold tracking-[0.3em] mb-8 glow-emerald">VÓRTICE</h2>
            <p className="text-gray-400 max-w-sm leading-relaxed text-md font-medium">
              Navegando nos territórios inexplorados da inteligência descentralizada. 
              O vórtice não é apenas um destino, mas a arquitetura da próxima evolução biológica.
            </p>
          </div>

          <div className="md:col-span-1" />

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.4em] text-emerald-500 mb-10 font-bold">O Protocolo</h4>
            <ul className="space-y-6">
              {['Visão', 'Manifesto', 'Arquitetura', 'Genética'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-emerald-400 transition-all tracking-[0.2em] uppercase font-bold block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.4em] text-emerald-500 mb-10 font-bold">Rede</h4>
            <ul className="space-y-6">
              {['Twitter', 'Discord', 'Github', 'Telegram'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-emerald-400 transition-all tracking-[0.2em] uppercase font-bold block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-y border-white/5 py-16 flex flex-col lg:flex-row justify-between items-center gap-12 mb-16">
          <div className="text-center lg:text-left">
            <h5 className="text-2xl mb-3 text-white/90 font-bold">Junte-se à Ressonância</h5>
            <p className="text-xs text-gray-500 tracking-[0.2em] uppercase font-medium">Inscreva-se para o relatório semanal do projeto.</p>
          </div>
          <div className="flex w-full lg:w-auto group">
            <input
              type="email"
              placeholder="IDENTIDADE@VORTICE"
              className="bg-transparent border-b border-white/20 px-4 py-4 text-xs tracking-[0.3em] outline-none focus:border-emerald-400 transition-all w-full lg:w-80 font-bold"
            />
            <button className="border-b border-white/20 px-8 py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-emerald-400 hover:border-emerald-400 transition-all whitespace-nowrap">
              Conectar
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[9px] tracking-[0.5em] text-emerald-900 absolute-bottom-0 uppercase gap-6 font-bold">
          <div className="flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500/50 animate-pulse" />
            VÓRTICE // OPS CORE // 2026
          </div>
          <div className="flex gap-12">
            <a href="#" className="hover:text-emerald-400 transition-colors">Autonomia Digital</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Escudo de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
