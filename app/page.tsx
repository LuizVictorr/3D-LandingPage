'use client';

import React from 'react';
import Experience3D from '@/components/Experience3D';
import Chapter from '@/components/Chapter';

import Footer from '@/components/Footer';
import Testimonials from '@/components/Testimonials';

export default function Home() {
  return (
    <div>
      <Experience3D>
        {/* Persistent Header */}
        <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-6 z-50">
          <div className="text-xl font-bold tracking-widest glow-cyan">VÓRTICE</div>
          <div className="flex gap-8 items-center">
            <a href="#" className="text-sm tracking-widest uppercase hover:text-cyan-400 transition-colors">Vision</a>
            <a href="#" className="text-sm tracking-widest uppercase hover:text-cyan-400 transition-colors">Manifesto</a>
            <button className="px-6 py-2 rounded-full bg-yellow-400 text-black font-bold text-xs tracking-widest uppercase hover:bg-yellow-300 transition-all glow-yellow">
              Join Now
            </button>
            <div className="w-8 h-8 flex flex-col justify-center gap-1.5 cursor-pointer group">
              <div className="w-full h-px bg-white group-hover:scale-x-75 transition-transform origin-right" />
              <div className="w-full h-px bg-white" />
            </div>
          </div>
        </nav>

        <div className="container mx-auto">
          {/* Intro */}
          <section className="flex flex-col items-center justify-center min-h-screen text-center px-4">
            <h1 className="text-7xl md:text-9xl font-serif mb-6 leading-none tracking-tighter">
              Digital <br /> Vertigo
            </h1>
            <p className="text-sm md:text-md text-cyan-400 tracking-[0.5em] uppercase font-light">
              Beyond the Decentralized Horizon
            </p>
          </section>

          <Chapter
            number="01"
            title="The Genesis of Flow"
            description="In a world bound by rigid structures, the vortex represents the ultimate liberation. A dynamic system of energy and information, constantly evolving, never static."
          />

          <Chapter
            number="02"
            title="Architectural Fluidity"
            description="Building on top of open protocols allows for a new kind of social fabric. One that isn't owned by corporations, but shaped by those who inhabit it."
          />

          <Chapter
            number="03"
            title="The Resonance of Value"
            description="Every interaction is a node, every node a frequency. Value isn't extracted; it's amplified through the collective resonance of the network."
          />

          <div className="h-[40vh]" /> {/* Large vertical spacer */}

          <Chapter
            number="04"
            title="The Digital Frontier"
            description="We are the cartographers of a new world, mapping the uncharted territories of decentralized intelligence and autonomous agency."
          />

          <div className="h-[40vh]" /> {/* Large vertical spacer */}

          <Chapter
            number="05"
            title="The Genetic Breach"
            description="A new pattern emerges. Not an error, but an evolution. The breach represents the moment of complete metamorphosis."
          />

          <div className="h-[120vh]" /> {/* Doubled spacer */}

          <Chapter
            number="06"
            title="CRISPR Metamorphosis"
            description="The precision of intervention. Genetic cartographers rewrite the code, carving a new path for sentient information."
          />

          {/* Closing */}
          <section className="flex flex-col items-center justify-center min-h-screen text-center px-4">
            <h3 className="text-3xl md:text-5xl font-serif mb-12 italic">
              "The future is not a destination, but a state of motion."
            </h3>
            <button className="px-12 py-4 rounded-full border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition-all text-sm tracking-widest uppercase">
              Learn the Protocol
            </button>
          </section>
        </div>
      </Experience3D>
      <Testimonials />
      <Footer />
    </div>
  );
}
