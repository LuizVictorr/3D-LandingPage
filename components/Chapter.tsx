'use client';

import React from 'react';

interface ChapterProps {
  number: string;
  title: string;
  description: string;
  className?: string;
}

const Chapter: React.FC<ChapterProps> = ({ number, title, description, className = '' }) => {
  return (
    <div className={`flex flex-col items-center justify-center min-h-screen px-4 py-20 ${className}`}>
      <div className="max-w-4xl w-full text-center">
        <span className="text-cyan-400 font-mono text-sm tracking-widest mb-4 block uppercase opacity-70">
          Chapter {number}
        </span>
        <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-tight tracking-tight">
          {title}
        </h2>
        <div className="w-20 h-px bg-cyan-400 mx-auto mb-8 opacity-30" />
        <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto font-light">
          {description}
        </p>
      </div>
    </div>
  );
};

export default Chapter;
