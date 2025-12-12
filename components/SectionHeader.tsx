import React from 'react';
import GreekPattern from './GreekPattern';

interface SectionHeaderProps {
  subtitle: string;
  title: string;
  align?: 'left' | 'center' | 'right';
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ subtitle, title, align = 'center' }) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={`flex flex-col gap-4 mb-16 ${alignmentClasses[align]}`}>
      <div className="flex items-center gap-4">
        <div className="h-[1px] w-12 bg-myth-gold/40"></div>
        <span className="text-myth-gold font-cinzel text-sm tracking-[0.3em] uppercase">
          {subtitle}
        </span>
        <div className="h-[1px] w-12 bg-myth-gold/40"></div>
      </div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-cinzel font-bold text-myth-cream tracking-widest">
        {title}
      </h2>
      <div className="mt-2 text-myth-gold/30">
        <GreekPattern className="h-4 w-64" />
      </div>
    </div>
  );
};

export default SectionHeader;