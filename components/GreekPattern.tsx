import React from 'react';

interface GreekPatternProps {
  className?: string;
  vertical?: boolean;
}

const GreekPattern: React.FC<GreekPatternProps> = ({ className = "", vertical = false }) => {
  // A simple meander pattern (Greek Key)
  // If vertical, we rotate the pattern conceptually or use a vertical variant
  
  return (
    <svg 
      className={className} 
      viewBox={vertical ? "0 0 20 100" : "0 0 100 20"} 
      preserveAspectRatio="none"
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1.5"
    >
      {vertical ? (
        <path d="M10,0 L10,100 M2,5 L18,5 L18,15 L2,15 L2,25 L18,25 L18,35 L2,35 L2,45 L18,45 L18,55 L2,55 L2,65 L18,65 L18,75 L2,75 L2,85 L18,85 L18,95 L2,95" vectorEffect="non-scaling-stroke" strokeDasharray="4 4" />
      ) : (
        <path d="M0,10 L100,10 M5,2 L5,18 M15,2 L15,18 M25,2 L25,18 M35,2 L35,18 M45,2 L45,18 M55,2 L55,18 M65,2 L65,18 M75,2 L75,18 M85,2 L85,18 M95,2 L95,18" vectorEffect="non-scaling-stroke" strokeDasharray="2 2" />
      )}
      
      {/* Decorative corners inside pattern */}
      <rect x={vertical ? 8 : 45} y={vertical ? 45 : 8} width={vertical ? 4 : 10} height={vertical ? 10 : 4} fill="currentColor" opacity="0.5" />
    </svg>
  );
};

export default GreekPattern;