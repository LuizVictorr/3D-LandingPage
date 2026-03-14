import React from 'react';

const testimonials = [
  {
    name: "Dr. Aris Thorne",
    role: "Genetic Cartographer",
    content: "The precision of the Vórtice protocol has redefined our understanding of decentralized biological intelligence. We are no longer just observing; we are orchestrating.",
    avatar: "AT"
  },
  {
    name: "Elena Vance",
    role: "Protocol Architect",
    content: "Moving from static structures to dynamic resonance was the breakthrough. Vórtice is the canvas where biological code meets autonomous agency.",
    avatar: "EV"
  },
  {
    name: "Marcus Kael",
    role: "Network Citizen",
    content: "The metamorphosis isn't coming; it's already here. The resonance within the vortex creates a value system that is truly immutable and alive.",
    avatar: "MK"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="relative z-10 py-32 px-6 bg-black/40 backdrop-blur-sm overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-24">
          <h2 className="text-xs font-mono uppercase tracking-[0.6em] text-cyan-400 mb-6 font-bold">Voices from the Vortex</h2>
          <h3 className="text-4xl md:text-6xl font-serif italic text-white/90 leading-tight">
            "The architecture of <br /> collective resonance."
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div 
              key={i} 
              className="group relative p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-700 hover:border-cyan-400/20"
            >
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10 group-hover:border-cyan-400/30 transition-colors" />
              
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full border border-cyan-400/30 flex items-center justify-center text-[10px] font-mono tracking-tighter text-cyan-400 bg-cyan-400/5">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-[0.1em] text-white/90">{t.name}</h4>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">{t.role}</p>
                </div>
              </div>

              <p className="text-gray-400 leading-relaxed text-sm font-light italic">
                "{t.content}"
              </p>
            </div>
          ))}
        </div>

        {/* Closing micro-copy */}
        <div className="mt-20 text-center">
          <p className="text-[9px] font-mono tracking-[0.5em] text-gray-600 uppercase">
            Join 4,209 citizens in the genetic breach
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
