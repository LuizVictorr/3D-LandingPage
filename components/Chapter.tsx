import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ChapterProps {
  number: string;
  title: string;
  description: string;
  align?: 'left' | 'right' | 'center';
  className?: string;
}

const Chapter: React.FC<ChapterProps> = ({
  number,
  title,
  description,
  align = 'center',
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !contentRef.current) return;

    const xOffset = align === 'left' ? -100 : align === 'right' ? 100 : 0;

    gsap.fromTo(contentRef.current, 
      { 
        opacity: 0, 
        y: 100, 
        x: xOffset,
        scale: 0.9,
      }, 
      {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration: 1.5,
        ease: "expo.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "top 30%",
          scrub: 1,
          toggleActions: "play none none reverse"
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [align]);

  const alignmentClasses = {
    left: 'md:mr-auto md:text-left text-center md:items-start',
    right: 'md:ml-auto md:text-right text-center md:items-end',
    center: 'mx-auto text-center items-center'
  };

  return (
    <div
      ref={containerRef}
      className={`flex flex-col min-h-screen px-4 py-20 ${className}`}
    >
      <div 
        ref={contentRef}
        className={`max-w-2xl w-full p-8 md:p-12 rounded-2xl bg-card/30 backdrop-blur-xl border border-primary/10 shadow-2xl relative group overflow-hidden flex flex-col ${alignmentClasses[align]}`}
      >
        {/* Decorative background glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-1000 pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-1000 pointer-events-none" />

        <span className="text-primary font-mono text-sm tracking-widest mb-4 block uppercase opacity-70">
          Chapter {number}
        </span>
        <h2 className="text-4xl md:text-6xl text-emerald-500 font-bold mb-8 leading-tight tracking-tight">
          {title}
        </h2>
        <div className={`w-20 h-px bg-primary mb-8 opacity-30 ${align === 'center' ? 'mx-auto' : ''}`} />
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
          {description}
        </p>
      </div>
    </div>
  );
};

export default Chapter;
