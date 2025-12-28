import React from 'react';
import { CardData } from '../types';
import { Zap } from 'lucide-react';

interface CardBackProps {
  data: CardData;
  foilStyle: React.CSSProperties;
  glareStyle: React.CSSProperties;
  maskStyle: React.CSSProperties;
}

const CardBack: React.FC<CardBackProps> = ({ data, foilStyle, glareStyle, maskStyle }) => {
  return (
    <div 
      className="absolute inset-0 rounded-xl bg-neutral-900 overflow-hidden shadow-2xl" 
      style={{ 
        transform: 'rotateY(180deg) translateZ(1px)', 
        backfaceVisibility: 'hidden',
        transformStyle: 'preserve-3d'
      }}
    >
        {data.backImageSrc ? (
          <img 
            src={data.backImageSrc} 
            alt="Card Back" 
            className="w-full h-full object-cover" 
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center border-4 border-gray-800 rounded-xl relative">
              <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
              <div className="absolute inset-4 border border-gray-700/50 rounded-lg flex flex-col items-center justify-center gap-4">
                <Zap className="w-16 h-16 text-indigo-500/50" />
                <div className="text-gray-700 font-['Rajdhani'] font-bold text-2xl tracking-widest uppercase">HoloForge</div>
              </div>
              {/* Default back holographic strip */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-indigo-500/10 to-transparent" />
          </div>
        )}

        {/* === BACK FACE HOLO OVERLAYS === */}
        {/* We duplicate the holo effects here so the back also looks shiny */}
        <div className="absolute inset-0 z-10 pointer-events-none">
             <div className="absolute inset-0 transition-opacity duration-300" style={foilStyle} />
             <div className="absolute inset-0 transition-opacity duration-300" style={glareStyle} />
             <div className="absolute inset-0" style={maskStyle} />
             {/* Optional: Add a subtle border overlay for the back if using default, or general border */}
             <div className="absolute inset-0 border-[6px] border-white/10 rounded-xl opacity-50 mix-blend-overlay" />
        </div>
    </div>
  );
};

export default CardBack;