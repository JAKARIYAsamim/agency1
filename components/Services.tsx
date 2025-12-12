import React, { useState, useRef, useEffect } from 'react';
import { Activity, Radio, Cpu, Triangle, ScanLine, Disc, Zap, MoveRight } from 'lucide-react';

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [inView, setInView] = useState(false);
  const [scrambleText, setScrambleText] = useState("ANALYTICS // SCOPE");

  // Workflow Data
  const steps = [
    {
      id: "01",
      title: "THE PROPHECY",
      subtitle: "DISCOVERY & STRATEGY",
      desc: "We consult the oracles of data. We map the constellations of your market to find the hidden truths that guide our path.",
      tech: "ANALYTICS // SCOPE"
    },
    {
      id: "02",
      title: "THE BLUEPRINT",
      subtitle: "WIREFRAMES & LOGIC",
      desc: "Before the marble is polished, the structure must be sound. We architect the skeletal logic of your digital monument.",
      tech: "FIGMA // UX ARCH"
    },
    {
      id: "03",
      title: "THE ARTISTRY",
      subtitle: "UI & VISUAL DESIGN",
      desc: "Aphrodite meets Apollo. We apply high-fidelity aesthetics, merging typography, texture, and color into a visual language.",
      tech: "MOTION // WEBGL"
    },
    {
      id: "04",
      title: "THE ASCENSION",
      subtitle: "DEVELOPMENT & LAUNCH",
      desc: "Hephaestus strikes the anvil. We forge the code, optimize performance, and deploy your legacy to the eternal cloud.",
      tech: "REACT // NEXT.JS"
    }
  ];

  // Intersection Observer for Cinematic Reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 } // Trigger slightly after entering
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Scramble Text Effect for the first step
  useEffect(() => {
    if (inView && activeStep === 0) {
      let iteration = 0;
      const originalText = "ANALYTICS // SCOPE";
      const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//";
      
      const interval = setInterval(() => {
        setScrambleText(prev => 
          originalText
            .split("")
            .map((letter, index) => {
              if (index < iteration) {
                return originalText[index];
              }
              return letters[Math.floor(Math.random() * 26)];
            })
            .join("")
        );

        if (iteration >= originalText.length) {
          clearInterval(interval);
        }
        
        iteration += 1/2; 
      }, 30);
      
      return () => clearInterval(interval);
    }
  }, [inView, activeStep]);

  // Scroll Logic
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const sectionHeight = rect.height;
      
      const scrollDist = -rect.top;
      const totalDist = sectionHeight - viewportHeight;
      
      if (totalDist > 0) {
        let progress = scrollDist / totalDist;
        progress = Math.max(0, Math.min(1, progress));
        
        // Smoother rotation calculation
        setRotation(progress * 720); 
        const newStep = Math.min(3, Math.floor(progress * 4));
        setActiveStep(newStep);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[350vh] bg-[#0a0a0b] font-mono overflow-clip">
      
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* --- CINEMATIC SHUTTER OVERLAY --- */}
        <div className={`absolute inset-0 z-50 pointer-events-none transition-all duration-[1.5s] ease-in-out ${inView ? 'opacity-0 delay-500' : 'opacity-100 bg-black'}`}>
             {/* Central Flash Line */}
             <div className={`absolute top-1/2 left-0 w-full h-[2px] bg-myth-gold shadow-[0_0_100px_#d4af37] transition-all duration-700 ${inView ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'}`}></div>
        </div>
        
        {/* Top/Bottom Cinematic Bars (Letterbox) */}
        <div className={`absolute top-0 left-0 w-full bg-black z-40 transition-all duration-[1.2s] ease-[cubic-bezier(0.83,0,0.17,1)] ${inView ? 'h-0' : 'h-[50vh]'}`}></div>
        <div className={`absolute bottom-0 left-0 w-full bg-black z-40 transition-all duration-[1.2s] ease-[cubic-bezier(0.83,0,0.17,1)] ${inView ? 'h-0' : 'h-[50vh]'}`}></div>


        {/* Background Grids & Vignette */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
        <div className="absolute inset-0 bg-radial-gradient from-black/0 via-black/80 to-black pointer-events-none"></div>

        {/* --- MAIN CONTENT LAYOUT (CSS GRID) --- */}
        <div className={`relative w-full max-w-[1400px] mx-auto px-6 lg:px-12 h-full grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-0 transition-all duration-1000 delay-300 ${inView ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            
            {/* --- LEFT COLUMN: THE DEVICE (5 cols) --- */}
            <div className="lg:col-span-5 flex items-center justify-center lg:justify-end relative z-20 order-1">
                
                {/* Device Chassis Box - Scaled for stability */}
                <div className="relative w-[400px] h-[400px] md:w-[460px] md:h-[460px] bg-[#1a1a1c] rounded-[48px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.1)] border-b-[6px] border-r-[6px] border-[#0f0f10] transform transition-transform duration-500 hover:scale-[1.02]">
                    
                    {/* Industrial Screws */}
                    {[
                      'top-6 left-6', 'top-6 right-6', 'bottom-6 left-6', 'bottom-6 right-6'
                    ].map((pos, i) => (
                      <div key={i} className={`absolute ${pos} w-4 h-4 rounded-full bg-[#0f0f10] shadow-[inset_0_1px_2px_rgba(0,0,0,1)] flex items-center justify-center z-30`}>
                        <div className="w-full h-[1px] bg-[#333] rotate-45"></div>
                      </div>
                    ))}

                    {/* --- THE DISC ASSEMBLY (Layer 0) --- */}
                    <div className="absolute inset-6 bg-[#222] rounded-[40px] overflow-hidden shadow-inner z-0">
                        {/* The Disc itself */}
                        <div 
                             className="absolute top-1/2 left-1/2 w-[340px] h-[340px] md:w-[380px] md:h-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-transform duration-100 ease-out will-change-transform"
                             style={{ transform: `translate(-50%, -50%) rotate(${rotation}deg)` }}
                        >
                             {/* Disc Surface */}
                             <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#2a2a2a_0deg,#111_40deg,#3a3a3a_45deg,#111_50deg,#2a2a2a_360deg)]"></div>
                             {/* Iridescent Sheen */}
                             <div className="absolute inset-0 rounded-full bg-[conic-gradient(transparent_0deg,rgba(255,255,255,0.1)_180deg,transparent_360deg)] mix-blend-overlay"></div>
                             {/* Data Tracks */}
                             <div className="absolute inset-2 rounded-full border-[18px] border-[#151515]"></div>
                             <div className="absolute inset-[32%] rounded-full border border-white/5 opacity-40"></div>
                             <div className="absolute inset-[38%] rounded-full border border-white/5 opacity-30"></div>
                             
                             {/* Label on Disc */}
                             <div className="absolute top-10 left-1/2 -translate-x-1/2 text-[8px] font-bold text-white/30 tracking-[0.2em]">OLYMPUS_ARCHIVE_V{activeStep + 1}.0</div>
                             <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[8px] font-bold text-white/30 tracking-[0.2em] rotate-180">READ_ONLY_MEMORY</div>
                        </div>
                    </div>

                    {/* --- LASER READER ARM --- */}
                    <div 
                        className="absolute top-[52%] left-[50%] w-[180px] h-[16px] bg-[#1a1a1c] border border-[#333] z-10 origin-left shadow-xl flex items-center pl-10 overflow-hidden rounded-r-sm" 
                        style={{ 
                            transform: `translate(0, -50%) rotate(${-20 + (activeStep * 25)}deg)`, 
                            transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)' 
                        }}
                    >
                         <div className="w-full h-[1px] bg-white/10"></div>
                         <div className="absolute right-4 w-6 h-6 bg-[#0f0f10] border border-white/20 rounded-sm flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_8px_red]"></div>
                         </div>
                    </div>

                    {/* --- TOP PLATE / CHASSIS MASK --- */}
                    <div className="absolute inset-0 pointer-events-none z-20">
                        <svg width="100%" height="100%" viewBox="0 0 500 500" className="fill-[#1a1a1c]" preserveAspectRatio="none">
                             <defs>
                                 <mask id="scanner-mask-v2">
                                     <rect width="100%" height="100%" fill="white" />
                                     {/* Main Disc Window */}
                                     <circle cx="250" cy="260" r="180" fill="black" />
                                     {/* Side Vent Cutout */}
                                     <rect x="290" y="60" width="170" height="90" fill="black" rx="8" />
                                 </mask>
                             </defs>
                             <rect width="100%" height="100%" mask="url(#scanner-mask-v2)" fill="#1a1a1c" />
                             
                             {/* Bevels/Details */}
                             <circle cx="250" cy="260" r="180" fill="none" stroke="#000" strokeWidth="4" opacity="0.6" />
                             <rect x="290" y="60" width="170" height="90" rx="8" fill="none" stroke="#333" strokeWidth="1" />
                        </svg>
                    </div>

                    {/* --- VENT / FAN MODULE (Right Side) --- */}
                    <div className="absolute top-[12%] right-[8%] w-[34%] h-[18%] bg-[#151516] rounded-[8px] shadow-inner z-0 flex items-center justify-center">
                         <div className="w-[85%] h-[80%] relative flex justify-between items-center px-2">
                             <div className="flex flex-col gap-1.5 w-full">
                                  {[...Array(5)].map((_, i) => (
                                      <div key={i} className="w-full h-[2px] bg-[#2a2a2c] rounded-full"></div>
                                  ))}
                             </div>
                             <div className="absolute right-4 w-12 h-12 rounded-full border border-white/5 flex items-center justify-center">
                                 <Disc className="w-8 h-8 text-myth-gold/10 animate-spin-slow" />
                             </div>
                         </div>
                    </div>

                    {/* --- CENTER HUB --- */}
                    <div className="absolute top-[52%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-b from-[#d4af37] to-[#8a702a] rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.6)] flex items-center justify-center border border-white/20 z-30">
                         <div className="w-6 h-6 bg-[#0a0a0b] rounded-full shadow-[inset_0_2px_4px_black]"></div>
                    </div>
                </div>
            </div>

            {/* --- RIGHT COLUMN: THE CONTENT PROJECTION (7 cols) --- */}
            <div className="lg:col-span-7 h-[400px] flex items-center relative pl-0 lg:pl-20 order-2">
                
                {/* Connecting Line (Desktop Only) */}
                <div className={`hidden lg:block absolute left-0 top-1/2 h-[1px] bg-gradient-to-r from-myth-gold to-transparent opacity-50 transition-all duration-1000 delay-700 ${inView ? 'w-20' : 'w-0'}`}></div>
                <div className={`hidden lg:block absolute left-0 top-1/2 w-1.5 h-1.5 bg-myth-gold rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#d4af37] transition-all duration-1000 delay-700 ${inView ? 'opacity-100' : 'opacity-0'}`}></div>

                {/* Content Cards Stack */}
                <div className="relative w-full">
                    {steps.map((step, idx) => {
                        const isActive = activeStep === idx;
                        return (
                            <div 
                                key={idx}
                                className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] absolute top-1/2 -translate-y-1/2 w-full max-w-2xl
                                    ${isActive ? 'opacity-100 translate-x-0 blur-0 pointer-events-auto' : 'opacity-0 translate-x-12 blur-sm pointer-events-none'}
                                `}
                            >
                                {/* Tech Header */}
                                <div className="flex items-center gap-3 mb-6">
                                    <Zap className="w-4 h-4 text-myth-gold fill-current" />
                                    {/* SCRAMBLE EFFECT FOR FIRST ITEM */}
                                    <span className="text-myth-gold font-mono text-xs tracking-[0.25em] uppercase min-w-[150px]">
                                      {idx === 0 ? scrambleText : step.tech}
                                    </span>
                                    <div className="h-px w-16 bg-myth-gold/20"></div>
                                </div>

                                {/* Main Title */}
                                <h2 className="text-6xl md:text-7xl lg:text-8xl font-cinzel font-normal text-myth-cream mb-2 leading-[0.9] tracking-tight">
                                    {step.title}
                                </h2>
                                
                                {/* Subtitle with vertical bar */}
                                <div className="flex items-center gap-4 mb-10 pl-2">
                                    <div className="w-[3px] h-8 bg-myth-red"></div>
                                    <h3 className="text-xl md:text-2xl text-myth-red font-cinzel tracking-[0.35em] uppercase">
                                        {step.subtitle}
                                    </h3>
                                </div>

                                {/* Quote/Description Box with Bracket Corners */}
                                <div className="relative bg-[#0d0d0e] border border-white/5 p-8 md:p-10 shadow-2xl group">
                                    {/* Bracket Corners */}
                                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-myth-gold/60"></div>
                                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-myth-gold/60"></div>
                                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-myth-gold/20"></div>
                                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-myth-gold/20"></div>

                                    <p className="font-cormorant text-2xl md:text-3xl text-myth-cream/90 italic leading-relaxed">
                                        "{step.desc}"
                                    </p>
                                    
                                    {/* Progress Dots inside box */}
                                    <div className="absolute bottom-4 right-6 flex gap-1">
                                        {[0,1,2,3].map(bar => (
                                            <div key={bar} className={`w-1 h-1 rounded-full ${bar === idx ? 'bg-myth-gold' : 'bg-white/10'}`}></div>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        );
                    })}
                </div>
            </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-40 z-30 pointer-events-none">
            <span className="text-[9px] tracking-[0.3em] text-myth-gold animate-pulse uppercase">Scroll to Scan</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-myth-gold to-transparent"></div>
        </div>

      </div>
    </section>
  );
};

export default Services;