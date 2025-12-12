import React, { useEffect, useRef, useState } from 'react';
import SectionHeader from './SectionHeader';
import { Triangle, Hexagon, Circle } from 'lucide-react';

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const end = 150;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-32 px-6 md:px-12 relative overflow-hidden bg-myth-black group">
      
      {/* --- New Animated Elements --- */}
      <style>{`
        @keyframes float-symbol {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.05; }
          50% { transform: translateY(-30px) rotate(5deg); opacity: 0.15; }
        }
        @keyframes scan-slow {
          0% { top: -10%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
        .animate-float-1 { animation: float-symbol 12s ease-in-out infinite; }
        .animate-float-2 { animation: float-symbol 15s ease-in-out infinite reverse; }
        .animate-float-3 { animation: float-symbol 18s ease-in-out infinite; }
        .animate-scan-slow { animation: scan-slow 6s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
      `}</style>

      {/* Background Floating Greek Characters */}
      <div className="absolute top-[10%] left-[5%] font-cinzel text-9xl text-myth-gold pointer-events-none animate-float-1 select-none z-0">Ω</div>
      <div className="absolute bottom-[15%] right-[5%] font-cinzel text-8xl text-myth-gold pointer-events-none animate-float-2 select-none z-0">Σ</div>
      <div className="absolute top-[40%] right-[15%] font-cinzel text-6xl text-myth-gold pointer-events-none animate-float-3 delay-1000 select-none z-0">π</div>

      {/* Background Decor Circles */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] border border-myth-gold/5 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 animate-[spin_60s_linear_infinite]"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] border border-myth-gold/5 rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none z-0 animate-[spin_40s_linear_infinite_reverse]"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left: Visual (5 cols) */}
        <div className={`relative order-2 lg:order-1 lg:col-span-5 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          
          {/* Archway Frame */}
          <div className="relative z-10 group/image">
             {/* Pulsing Border Aura */}
             <div className="absolute -inset-4 border border-myth-gold/20 rounded-t-full scale-[1.02] translate-y-2 group-hover/image:border-myth-gold/40 transition-colors duration-700"></div>
             
             {/* Orbiting Particle Ring */}
             <div className="absolute -inset-8 rounded-t-full border border-dashed border-myth-gold/10 animate-[spin_20s_linear_infinite] pointer-events-none">
                <div className="absolute top-[10%] -left-[4px] w-2 h-2 bg-myth-gold rounded-full shadow-[0_0_15px_#d4af37]"></div>
             </div>

             <div className="relative aspect-[3/4] rounded-t-full overflow-hidden border border-myth-gold/30 bg-myth-dark">
                {/* Scanning Laser Line */}
                <div className="absolute left-0 w-full h-[1px] bg-myth-gold/60 shadow-[0_0_20px_#d4af37] animate-scan-slow z-30 pointer-events-none mix-blend-screen"></div>
                
                <img 
                  src="https://images.unsplash.com/photo-1555677284-6a6f971638e0?q=80&w=1000&auto=format&fit=crop" 
                  alt="Plato Bust" 
                  className="w-full h-full object-cover grayscale contrast-125 hover:scale-110 transition-transform duration-[2s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-myth-black opacity-90"></div>
                
                {/* Floating Geometry Overlay - Enhanced */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-myth-gold/30 rounded-full animate-[spin_10s_linear_infinite] opacity-50 mix-blend-overlay"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-myth-gold/30 rotate-45 opacity-50 mix-blend-overlay animate-[spin_15s_linear_infinite_reverse]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border border-myth-gold/20 opacity-50 animate-pulse">
                    <Hexagon className="w-full h-full stroke-[1px]" />
                </div>

                {/* Quote Card */}
                <div className="absolute bottom-8 left-8 right-8 text-center z-40">
                    <div className="w-1 h-8 bg-myth-gold mx-auto mb-4 animate-pulse"></div>
                   <p className="font-cinzel text-myth-cream text-lg tracking-widest mb-2">PLATO</p>
                   <p className="font-cormorant text-myth-gold/80 text-sm italic leading-relaxed">
                     "The beginning is the most important part of the work."
                   </p>
                </div>
             </div>
          </div>
          
          {/* Background Elements behind image */}
          <div className="absolute top-10 -left-10 text-myth-gold/5 animate-pulse duration-[4000ms]">
             <Triangle size={120} strokeWidth={1} className="animate-[spin_60s_linear_infinite]" />
          </div>
        </div>

        {/* Right: Content (7 cols) */}
        <div className="order-1 lg:order-2 lg:col-span-7 pl-0 lg:pl-12">
          <div className={`transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
            <SectionHeader subtitle="The Genesis" title="DIGITAL ARCHITECTS" align="left" />
          </div>
          
          <div className="space-y-8 mt-8">
            <p className={`text-xl text-myth-cream/80 font-cormorant leading-relaxed transition-all duration-1000 delay-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <span className="text-6xl float-left mr-4 mt-[-8px] font-cinzel text-myth-gold border border-myth-gold/30 p-2 leading-none bg-myth-black relative group-hover:border-myth-gold transition-colors duration-500">
                W
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-myth-gold opacity-0 group-hover:opacity-100 transition-opacity"></span>
              </span>
              e view code not merely as syntax, but as the marble of the modern era. Just as the architects of the Parthenon obsessed over the Golden Ratio to achieve divine harmony, we obsess over pixel perfection, clean architecture, and enduring digital strategy.
            </p>
            
            <p className={`text-lg text-myth-cream/60 font-cormorant leading-relaxed transition-all duration-1000 delay-700 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              Founded in MMXIV, Olympus was born from a desire to merge classical aesthetics with cutting-edge technology. We do not simply build websites; we construct digital legacies that stand the test of time against the eroding winds of trends.
            </p>

            {/* Stats / Milestones */}
            <div className={`grid grid-cols-2 gap-8 pt-8 border-t border-myth-gold/10 mt-12 transition-all duration-1000 delay-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="group cursor-default">
                <div className="flex items-baseline gap-2">
                    <h4 className="font-cinzel text-4xl text-myth-gold group-hover:text-white transition-colors relative">
                        {count}
                        <span className="text-2xl">+</span>
                        <div className="absolute -right-4 top-0 w-1 h-1 bg-myth-gold opacity-0 group-hover:opacity-100 animate-ping"></div>
                    </h4>
                </div>
                <div className="h-px w-12 bg-myth-gold/30 my-3 group-hover:w-full transition-all duration-700 relative overflow-hidden">
                    <div className="absolute inset-0 bg-myth-gold -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                </div>
                <p className="text-[10px] uppercase tracking-[0.3em] font-cinzel text-myth-cream/60">Monuments Built</p>
              </div>

              <div className="group cursor-default">
                <div className="flex items-baseline gap-2">
                    <h4 className="font-cinzel text-4xl text-myth-gold group-hover:text-white transition-colors relative">
                        X
                        <div className="absolute -right-4 top-0 w-1 h-1 bg-myth-gold opacity-0 group-hover:opacity-100 animate-ping"></div>
                    </h4>
                </div>
                 <div className="h-px w-12 bg-myth-gold/30 my-3 group-hover:w-full transition-all duration-700 relative overflow-hidden">
                    <div className="absolute inset-0 bg-myth-gold -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                 </div>
                <p className="text-[10px] uppercase tracking-[0.3em] font-cinzel text-myth-cream/60">Years of Era</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;