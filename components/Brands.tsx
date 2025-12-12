import React from 'react';
import { Landmark, Wind, Sun, Zap, Hourglass, Anchor } from 'lucide-react';

const Brands: React.FC = () => {
  const brands = [
    { name: "ACROPOLIS TECH", icon: <Landmark className="w-5 h-5 md:w-6 md:h-6" /> },
    { name: "HERMES LOGISTICS", icon: <Wind className="w-5 h-5 md:w-6 md:h-6" /> },
    { name: "APOLLO MEDIA", icon: <Sun className="w-5 h-5 md:w-6 md:h-6" /> },
    { name: "ZEUS ENERGY", icon: <Zap className="w-5 h-5 md:w-6 md:h-6" /> },
    { name: "KRONOS SYSTEMS", icon: <Hourglass className="w-5 h-5 md:w-6 md:h-6" /> },
    { name: "POSEIDON MARINE", icon: <Anchor className="w-5 h-5 md:w-6 md:h-6" /> }
  ];

  // Duplicate the list enough times to ensure seamless scrolling on wide screens
  const marqueItems = [...brands, ...brands, ...brands, ...brands];

  return (
    <section className="py-20 border-y border-myth-gold/10 bg-[#080809] relative overflow-hidden group">
      {/* Background Noise & Vignette */}
      <div className="absolute inset-0 bg-noise opacity-30"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#000000_100%)] opacity-50"></div>
      
      {/* Decorative Horizontal Lines with Glowing Center */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-myth-gold/40 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-myth-gold/40 to-transparent"></div>

      <div className="relative z-10">
        {/* Header Label */}
        <div className="flex justify-center mb-12">
           <div className="flex items-center gap-4 px-4 py-1 border border-myth-gold/10 rounded-full bg-myth-black/50 backdrop-blur-sm">
               <div className="w-1.5 h-1.5 rounded-full bg-myth-gold animate-pulse"></div>
               <p className="text-myth-gold/80 font-cinzel text-[10px] tracking-[0.3em] uppercase">
                  Trusted by Titans
               </p>
               <div className="w-1.5 h-1.5 rounded-full bg-myth-gold animate-pulse"></div>
           </div>
        </div>

        {/* Marquee Container */}
        <div 
          className="relative flex overflow-hidden w-full"
          style={{ 
            maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
          }}
        >
           <style>{`
             @keyframes scroll {
               0% { transform: translateX(0); }
               100% { transform: translateX(-50%); }
             }
             .animate-scroll {
               animation: scroll 40s linear infinite;
             }
             .group:hover .animate-scroll {
                animation-play-state: paused;
             }
           `}</style>
           
           <div className="flex gap-16 md:gap-32 animate-scroll w-max px-4">
              {marqueItems.map((brand, idx) => (
                 <div key={idx} className="flex items-center gap-4 group/item cursor-pointer opacity-40 hover:opacity-100 transition-all duration-500 hover:scale-110 grayscale hover:grayscale-0">
                    <div className="p-2 border border-myth-gold/20 rounded-full bg-myth-gold/5 group-hover/item:border-myth-gold group-hover/item:bg-myth-gold/10 transition-all">
                        <div className="text-myth-cream group-hover/item:text-myth-gold transition-colors">
                            {brand.icon}
                        </div>
                    </div>
                    <span className="font-cinzel font-bold text-lg md:text-xl text-myth-cream tracking-[0.2em] whitespace-nowrap group-hover/item:text-white transition-colors drop-shadow-lg">
                       {brand.name}
                    </span>
                 </div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;