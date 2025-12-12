import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Scan, Moon, Star, Compass, Globe, Cpu, X, ScrollText } from 'lucide-react';

const Hero: React.FC = () => {
  const [scrollPos, setScrollPos] = useState(0);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [isZooming, setIsZooming] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPos(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleArtifactClick = () => {
    setIsZooming(true);
    document.body.style.overflow = 'hidden'; // Lock scroll during story mode
    
    // Sequence: Zoom animation start -> Show Overlay -> Zoom state persists behind
    setTimeout(() => {
        setIsStoryOpen(true);
    }, 800);
  };

  const handleCloseStory = () => {
    setIsStoryOpen(false);
    setTimeout(() => {
        setIsZooming(false);
        document.body.style.overflow = ''; // Unlock scroll
    }, 800);
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col bg-myth-black overflow-hidden pt-20"
    >
      <style>{`
        @keyframes scan-vertical {
          0% { top: -20%; opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { top: 120%; opacity: 0; }
        }
        @keyframes reverse-spin {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-scan {
          animation: scan-vertical 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .animate-spin-slow {
            animation: spin 60s linear infinite;
        }
        .animate-reverse-spin {
            animation: reverse-spin 40s linear infinite;
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
      `}</style>

      {/* --- STORY OVERLAY (FIXED FULLSCREEN) --- */}
      <div 
        className={`fixed inset-0 z-[60] bg-myth-black flex flex-col items-center justify-center transition-all duration-1000 ${isStoryOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
          {/* Background Effects */}
          <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000000_100%)] opacity-95"></div>
          <div className="absolute inset-4 md:inset-8 border-[1px] border-myth-gold/20 pointer-events-none">
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-myth-gold"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-myth-gold"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-myth-gold"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-myth-gold"></div>
          </div>

          {/* Close Button */}
          <button 
            onClick={handleCloseStory}
            className="absolute top-8 right-8 z-[70] text-myth-gold hover:text-white transition-all hover:rotate-90 duration-500 group"
          >
              <div className="absolute inset-0 bg-myth-gold/10 scale-0 group-hover:scale-150 rounded-full transition-transform duration-300"></div>
              <X className="w-8 h-8 relative" />
          </button>

          {/* Story Content */}
          <div className={`relative max-w-3xl px-8 text-center space-y-8 transform transition-all duration-1000 delay-300 ${isStoryOpen ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
             
             <div className="flex justify-center mb-8">
                <div className="p-4 rounded-full border border-myth-gold/20 bg-myth-gold/5">
                    <ScrollText className="w-10 h-10 text-myth-gold" />
                </div>
             </div>

             <div className="space-y-4">
                 <div className="flex items-center justify-center gap-4 opacity-60">
                     <div className="h-px w-12 bg-myth-gold"></div>
                     <p className="font-mono text-myth-gold tracking-[0.4em] text-xs">ARCHIVE_RECORD_01</p>
                     <div className="h-px w-12 bg-myth-gold"></div>
                 </div>
                 <h2 className="font-cinzel text-5xl md:text-7xl text-myth-cream tracking-tight">THE ORIGIN</h2>
             </div>

             <div className="relative py-8">
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-8 bg-gradient-to-b from-transparent to-myth-gold/40"></div>
                 <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-8 bg-gradient-to-b from-myth-gold/40 to-transparent"></div>
                 
                 <p className="font-cormorant text-2xl md:text-3xl text-myth-cream/90 leading-relaxed italic">
                    "In the age of silicon and starlight, we sought to bridge the chasm between the ancient and the infinite. Born from the digital ether in MMXIV, Olympus was not merely founded—it was forged."
                 </p>
             </div>
             
             <p className="font-cormorant text-lg md:text-xl text-myth-cream/60 leading-relaxed max-w-2xl mx-auto">
                We are the architects of the new digital pantheon. Where others see code, we see the marble of a new Parthenon. Our mission is to craft digital experiences that echo through eternity, blending the golden ratio of classical beauty with the raw power of modern computation.
             </p>

             <div className="pt-10">
                 <button 
                    onClick={handleCloseStory}
                    className="px-8 py-3 border border-myth-gold/30 text-myth-gold font-cinzel tracking-widest text-sm hover:bg-myth-gold hover:text-myth-black transition-all duration-300"
                 >
                    RETURN TO TERMINAL
                 </button>
             </div>
          </div>
      </div>


      {/* --- TOP SECTION: THE DIGITAL ASTROLABE --- */}
      <div className="relative w-full h-[55vh] overflow-hidden bg-[#050505] flex items-center justify-center border-b border-myth-gold/10">
         {/* Background Starfield & Texture */}
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000000_100%)] opacity-80"></div>
         <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay"></div>
         
         {/* Subtle Grid Floor */}
         <div className="absolute bottom-0 w-full h-full bg-[linear-gradient(rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:linear-gradient(to_bottom,transparent_20%,black_100%)] pointer-events-none"></div>

         {/* --- CENTRAL ARTIFACT COMPOSITION (CLICKABLE) --- */}
         <div 
            className={`relative z-10 flex items-center justify-center transition-all duration-[1500ms] cubic-bezier(0.7, 0, 0.3, 1) cursor-pointer group/artifact
            ${isZooming ? 'scale-[25] opacity-0 rotate-[20deg] pointer-events-none' : 'scale-75 md:scale-100 opacity-100'}`}
            onClick={handleArtifactClick}
         >
            
            {/* Hover Tooltip/Label */}
            <div className={`absolute -top-24 left-1/2 -translate-x-1/2 text-center opacity-0 group-hover/artifact:opacity-100 transition-all duration-500 translate-y-4 group-hover/artifact:translate-y-0 pointer-events-none z-40 ${isZooming ? 'hidden' : ''}`}>
                <div className="bg-myth-black/90 backdrop-blur border border-myth-gold/30 px-6 py-2 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                    <span className="font-cinzel text-myth-gold text-xs tracking-[0.3em]">
                        ACCESS ARCHIVE
                    </span>
                </div>
                <div className="w-px h-8 bg-gradient-to-b from-myth-gold/50 to-transparent mx-auto"></div>
            </div>

            {/* Outer Decorative Ring (Static with decorations) */}
            <div className="absolute w-[600px] h-[600px] border border-myth-gold/5 rounded-full flex items-center justify-center group-hover/artifact:border-myth-gold/20 transition-colors duration-500">
                <div className="absolute top-0 w-1 h-2 bg-myth-gold/30"></div>
                <div className="absolute bottom-0 w-1 h-2 bg-myth-gold/30"></div>
                <div className="absolute left-0 w-2 h-1 bg-myth-gold/30"></div>
                <div className="absolute right-0 w-2 h-1 bg-myth-gold/30"></div>
            </div>

            {/* Rotating Ring 1 - Large */}
            <div className="absolute w-[500px] h-[500px] border border-myth-gold/10 rounded-full animate-spin-slow border-dashed group-hover/artifact:border-myth-gold/30 transition-colors"></div>
            
            {/* Rotating Ring 2 - Medium Reverse */}
            <div className="absolute w-[380px] h-[380px] rounded-full animate-reverse-spin border border-myth-gold/20 opacity-50">
               <div className="absolute -top-1 left-1/2 w-2 h-2 bg-myth-gold rounded-full -translate-x-1/2 shadow-[0_0_10px_#d4af37]"></div>
            </div>

            {/* Rotating Ring 3 - Small Orbit */}
            <div className="absolute w-[300px] h-[300px] border border-myth-gold/10 rounded-full animate-[spin_10s_linear_infinite] opacity-30">
               <div className="absolute top-1/2 -right-1 w-2 h-2 bg-myth-cream rounded-full"></div>
            </div>

            {/* --- THE HOLOGRAM CORE (FIXED) --- */}
            <div className="relative w-72 h-96 bg-myth-black rounded-full overflow-hidden border border-myth-gold/40 shadow-[0_0_50px_rgba(212,175,55,0.15)] group-hover/artifact:shadow-[0_0_80px_rgba(212,175,55,0.4)] group-hover/artifact:border-myth-gold transition-all duration-500 z-20">
                {/* Statue Image */}
                <img 
                    src="https://images.unsplash.com/photo-1549488497-600302b1f86f?q=80&w=800&auto=format&fit=crop" 
                    alt="Digital Statue" 
                    className="w-full h-full object-cover grayscale contrast-125 brightness-75 scale-110 transition-transform duration-[10s] ease-in-out group-hover/artifact:scale-105 mix-blend-luminosity"
                />
                
                {/* Vignette & Texture Overlay */}
                <div className="absolute inset-0 bg-radial-gradient from-transparent via-myth-black/20 to-myth-black/80"></div>
                <div className="absolute inset-0 bg-noise opacity-10 mix-blend-overlay"></div>
                
                {/* Horizontal Scan Lines (Static TV Effect) */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,20,0)_50%,rgba(0,0,0,0.3)_50%)] z-10 bg-[length:100%_4px] pointer-events-none opacity-40"></div>
                
                {/* Active Scanner Beam - Animation Fixed using 'top' instead of transform */}
                <div className="absolute left-0 w-full h-[2px] bg-[#fff0c0] shadow-[0_0_15px_#d4af37,0_0_30px_#d4af37] animate-scan z-30 mix-blend-screen"></div>
                <div className="absolute left-0 w-full h-40 bg-gradient-to-b from-myth-gold/40 to-transparent animate-scan z-20 mix-blend-overlay"></div>
                
                {/* Click Hint Overlay */}
                <div className="absolute inset-0 bg-myth-gold/0 group-hover/artifact:bg-myth-gold/10 transition-colors duration-300 z-40"></div>
            </div>

            {/* Floating Data Nodes */}
            <div className="absolute -right-24 top-0 flex flex-col items-end gap-2 opacity-60 group-hover/artifact:opacity-100 transition-opacity">
                <div className="h-px w-12 bg-myth-gold"></div>
                <span className="font-mono text-[9px] text-myth-gold tracking-widest">ARTIFACT_01</span>
                <span className="font-mono text-[9px] text-myth-cream/50">CHRONOS_GATE</span>
            </div>
            
             <div className="absolute -left-24 bottom-10 flex flex-col items-start gap-2 opacity-60 group-hover/artifact:opacity-100 transition-opacity">
                <div className="h-px w-12 bg-myth-gold"></div>
                <span className="font-mono text-[9px] text-myth-gold tracking-widest">SYNCING...</span>
                <span className="font-mono text-[9px] text-myth-cream/50">98.4% COMPLETE</span>
            </div>
         </div>

         {/* Corner Accents */}
         <div className="absolute top-8 left-8 text-myth-gold/20">
            <Compass className="w-8 h-8 animate-[spin_10s_linear_infinite]" />
         </div>
         <div className="absolute top-8 right-8 text-myth-gold/20">
            <Globe className="w-8 h-8 animate-pulse" />
         </div>
      </div>

      {/* --- MIDDLE SECTION: THE TECH BAR --- */}
      <div className="relative w-full h-14 border-b border-myth-gold/20 flex items-center justify-between px-4 md:px-12 bg-myth-black z-20">
         {/* Center Decor */}
         <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-full flex items-center justify-center bg-myth-black border-x border-myth-gold/20">
            <Cpu className="w-4 h-4 text-myth-gold animate-pulse" />
         </div>

         {/* Left Data */}
         <div className="hidden md:flex items-center gap-8 text-[9px] font-mono text-myth-gold/60 tracking-[0.2em]">
            <div className="flex items-center gap-2">
               <Scan className="w-3 h-3" />
               <span>SYSTEM_ONLINE</span>
            </div>
            <span>/// MMXIV</span>
         </div>

         {/* Right Data */}
         <div className="hidden md:flex items-center gap-8 text-[9px] font-mono text-myth-gold/60 tracking-[0.2em]">
            <span>OLYMPIAN_NET</span>
            <div className="flex items-center gap-2">
               <span>NODE: ALPHA</span>
               <div className="w-1.5 h-1.5 rounded-full bg-myth-gold animate-pulse"></div>
            </div>
         </div>
      </div>

      {/* --- BOTTOM SECTION: TYPOGRAPHY --- */}
      <div className="relative flex-1 w-full flex flex-col items-center justify-center p-8 lg:p-12">
          
          {/* Decorative Side Lines */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-myth-gold/20 to-transparent"></div>
          <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-myth-gold/20 to-transparent"></div>

          {/* Subtitle */}
          <div className="flex items-center gap-4 mb-2">
            <Star className="w-3 h-3 text-myth-gold/60" />
            <span className="font-mono text-[10px] text-myth-cream/60 tracking-[0.4em]">EST. MMXIV</span>
            <Star className="w-3 h-3 text-myth-gold/60" />
          </div>

          {/* MAIN TITLE */}
          <h1 className="relative font-cinzel font-bold text-6xl md:text-8xl lg:text-9xl text-myth-cream tracking-tighter leading-none select-none text-center">
             OLYMPUS
             {/* Swirly Decor Overlay */}
             <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] pointer-events-none opacity-10" viewBox="0 0 400 100">
                <path d="M0,50 Q100,0 200,50 T400,50" fill="none" stroke="#d4af37" strokeWidth="1" />
             </svg>
          </h1>
          
          <div className="mt-4 flex items-center gap-4">
             <div className="w-20 h-px bg-gradient-to-r from-transparent to-myth-gold/50"></div>
             <p className="font-cormorant italic text-myth-gold text-lg md:text-xl">The Digital Atelier</p>
             <div className="w-20 h-px bg-gradient-to-l from-transparent to-myth-gold/50"></div>
          </div>

          {/* Bottom Grid Info */}
          <div className="w-full max-w-6xl mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-[10px] text-myth-cream/40 font-mono border-t border-myth-gold/10 pt-8">
              <div className="hidden md:block">
                  <p className="mb-2">/// LOCATION</p>
                  <p>ATHENS, GREECE</p>
                  <p>37.9838° N, 23.7275° E</p>
              </div>
              
              <div className="text-center">
                  <p className="max-w-md mx-auto leading-relaxed">
                     FORGING DIGITAL LEGACIES THROUGH CODE AND MYTH. WE BUILD MONUMENTS IN THE CLOUD THAT STAND THE TEST OF TIME.
                  </p>
                  <div className="mt-6 flex justify-center">
                    <div className="p-2 border border-myth-gold/20 rounded-full hover:border-myth-gold transition-colors cursor-pointer animate-bounce">
                        <ArrowDown className="w-4 h-4 text-myth-gold" />
                    </div>
                  </div>
              </div>

              <div className="hidden md:flex flex-col items-end text-right">
                  <p className="mb-2">/// ARCHITECTURE</p>
                  <p>REACT / THREE.JS / TAILWIND</p>
                  <p>VERSION 2.4.0</p>
              </div>
          </div>
      </div>
    </section>
  );
};

export default Hero;