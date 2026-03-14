import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 w-full bg-black/80 backdrop-blur-2xl border-t border-white/5 pt-32 pb-16 px-6">
      {/* Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          {/* Brand Section */}
          <div className="md:col-span-5">
            <h2 className="text-4xl font-bold tracking-[0.3em] mb-8 glow-cyan">VÓRTICE</h2>
            <p className="text-gray-400 max-w-sm leading-relaxed text-md font-light">
              Navigating the uncharted territories of decentralized intelligence. 
              The vortex is not just a destination, but the architecture of the next evolution.
            </p>
          </div>

          <div className="md:col-span-1" />

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.4em] text-cyan-400 mb-10 font-bold">The Protocol</h4>
            <ul className="space-y-6">
              {['Vision', 'Manifesto', 'Architecture', 'Genetics'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-white transition-all tracking-[0.2em] uppercase font-medium block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.4em] text-pink-400 mb-10 font-bold">Network</h4>
            <ul className="space-y-6">
              {['Twitter', 'Discord', 'Github', 'Telegram'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-white transition-all tracking-[0.2em] uppercase font-medium block">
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
            <h5 className="text-2xl font-serif italic mb-3 text-white/90">Join the Resonance</h5>
            <p className="text-xs text-gray-500 tracking-[0.2em] uppercase">Subscribe to the weekly breach report.</p>
          </div>
          <div className="flex w-full lg:w-auto group">
            <input 
              type="email" 
              placeholder="IDENTITY@VORTEX" 
              className="bg-transparent border-b border-white/20 px-4 py-4 text-xs tracking-[0.3em] outline-none focus:border-cyan-400 transition-all w-full lg:w-80 font-mono"
            />
            <button className="border-b border-white/20 px-8 py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-cyan-400 hover:border-cyan-400 transition-all whitespace-nowrap">
              Connect
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[9px] tracking-[0.5em] font-mono text-gray-700 uppercase gap-6">
          <div className="flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-green-500/50 animate-pulse" />
            VÓRTICE // OPS CORE // 2026
          </div>
          <div className="flex gap-12">
            <a href="#" className="hover:text-cyan-400 transition-colors">Digital Autonomy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Shield</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
