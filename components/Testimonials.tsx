import React, { useState, useEffect } from 'react';
import SectionHeader from './SectionHeader';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials = [
    {
      quote: "Working with Olympus was like consulting the Delphic Oracle. They anticipated our needs before we spoke them and built a platform that rivals the engineering of the ancients.",
      author: "ALEXANDER M.",
      role: "CEO, SPARTATECH",
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      quote: "A masterclass in digital architecture. The attention to detail is not just professional, it is devout. They have forged a legacy for our brand that will stand for eras.",
      author: "ELARA VANCE",
      role: "DIRECTOR, AETHEL GARDENS",
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      quote: "Speed, precision, and beauty. The trifecta of the gods. Our user engagement has ascended to Mount Olympus since the relaunch. Truly divine work.",
      author: "CASSIUS K.",
      role: "FOUNDER, HELIOS ENERGY",
      image: "https://randomuser.me/api/portraits/men/85.jpg"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [activeIndex]);

  const handleNext = () => {
    setIsAnimating(true);
    setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
        setIsAnimating(false);
    }, 500); // Wait for fade out
  };

  const handleDotClick = (index: number) => {
      if (index === activeIndex) return;
      setIsAnimating(true);
      setTimeout(() => {
          setActiveIndex(index);
          setIsAnimating(false);
      }, 500);
  }

  return (
    <section className="py-24 px-6 md:px-12 bg-myth-dark relative overflow-hidden group">
      {/* Background Noise & Vignette */}
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-80 pointer-events-none"></div>

      {/* Rotating Background Circles */}
      <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-64 h-64 border border-myth-gold/5 rounded-full animate-[spin_60s_linear_infinite]"></div>
      <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-80 h-80 border border-dashed border-myth-gold/5 rounded-full animate-[spin_45s_linear_infinite_reverse]"></div>
      
      {/* Floating Particles */}
      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-myth-gold rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-myth-gold rounded-full opacity-20 animate-pulse delay-700"></div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <SectionHeader subtitle="The Oracle Speaks" title="CLIENT TESTIMONIALS" />
        
        <div className="mt-12 relative min-h-[400px] flex flex-col justify-center">
           
           {/* Decorative Top Element */}
           <div className="flex justify-center mb-8">
                <div className="relative">
                    <div className="absolute inset-0 bg-myth-gold blur-[40px] opacity-10 rounded-full animate-pulse"></div>
                    <Quote className="w-12 h-12 text-myth-gold/30 relative z-10" />
                </div>
           </div>
           
           {/* Dynamic Content Container */}
           <div className={`transition-all duration-500 transform ${isAnimating ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'}`}>
                
                {/* Quote Text */}
                <p className="font-playfair text-2xl md:text-4xl lg:text-5xl italic text-myth-cream/90 leading-tight mb-12 max-w-4xl mx-auto drop-shadow-2xl">
                    "{testimonials[activeIndex].quote}"
                </p>

                {/* Author Info */}
                <div className="flex flex-col items-center gap-4">
                    {/* Avatar with Ring */}
                    <div className="relative w-16 h-16 group/avatar">
                        <div className="absolute inset-0 rounded-full border border-myth-gold/30 animate-[spin_10s_linear_infinite]"></div>
                        <div className="absolute -inset-1 rounded-full border border-dashed border-myth-gold/20 animate-[spin_15s_linear_infinite_reverse]"></div>
                        <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#1a1a1c] relative z-10">
                            <img 
                                src={testimonials[activeIndex].image} 
                                alt={testimonials[activeIndex].author} 
                                className="w-full h-full object-cover grayscale contrast-125" 
                            />
                        </div>
                    </div>
                    
                    <div className="flex flex-col items-center gap-1">
                        <div className="flex items-center gap-2">
                            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-myth-gold/50"></div>
                            <span className="font-cinzel text-myth-gold text-base tracking-[0.2em] font-bold">
                                {testimonials[activeIndex].author}
                            </span>
                            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-myth-gold/50"></div>
                        </div>
                        <span className="font-mono text-[10px] text-myth-cream/40 tracking-[0.3em] uppercase">
                            {testimonials[activeIndex].role}
                        </span>
                    </div>
                </div>
           </div>

        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center items-center gap-4 mt-16">
            {testimonials.map((_, idx) => (
                <button 
                    key={idx}
                    onClick={() => handleDotClick(idx)}
                    className={`relative w-3 h-3 flex items-center justify-center transition-all duration-300 group/dot`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                >
                    {/* Active State Ring */}
                    <div className={`absolute inset-0 rounded-full border border-myth-gold transition-all duration-300 ${activeIndex === idx ? 'scale-150 opacity-100' : 'scale-0 opacity-0'}`}></div>
                    
                    {/* The Dot */}
                    <div className={`rounded-full transition-all duration-300 ${activeIndex === idx ? 'w-1.5 h-1.5 bg-myth-gold' : 'w-1 h-1 bg-myth-gold/30 group-hover/dot:bg-myth-gold/60'}`}></div>
                </button>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;