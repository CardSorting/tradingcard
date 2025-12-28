import React from 'react';
import { CardData } from '../types';
import { Sparkles } from 'lucide-react';
import { getRarityColor, getRarityGradient } from '../utils/cardHelpers';

interface CardFrontProps {
  data: CardData;
  foilStyle: React.CSSProperties;
  glareStyle: React.CSSProperties;
  maskStyle: React.CSSProperties;
}

const CardFront: React.FC<CardFrontProps> = ({ data, foilStyle, glareStyle, maskStyle }) => {
  return (
    <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', transformStyle: 'preserve-3d' }}>
      
      {/* === LAYER 1: Card Base & Background === */}
      <div 
        className={`absolute inset-0 rounded-xl bg-gradient-to-br ${getRarityGradient(data.rarity)} overflow-hidden`}
        style={{ transform: 'translateZ(0px)', backfaceVisibility: 'hidden' }}
      >
        {/* Subtle noise texture for realism */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        
        {/* Decorative Background Lines */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* === LAYER 2: Image Container === */}
      <div 
        className="absolute top-[8%] left-[5%] right-[5%] height-[50%] aspect-square rounded-lg overflow-hidden border-2 border-opacity-30 border-white bg-black/50 shadow-inner z-10"
        style={{ transform: 'translateZ(20px)', backfaceVisibility: 'hidden' }}
      >
        {data.imageSrc ? (
          <img 
            src={data.imageSrc} 
            alt="Card Art" 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500 bg-gray-900">
            <Sparkles className="w-12 h-12 opacity-50" />
          </div>
        )}
      </div>

      {/* === LAYER 3: Card Content/UI === */}
      <div 
        className="absolute inset-0 z-20 flex flex-col justify-between p-6 pointer-events-none"
        style={{ transform: 'translateZ(40px)', backfaceVisibility: 'hidden' }}
      >
        {/* Header */}
        <div className="flex justify-between items-start mt-2">
          <h2 className={`text-xl font-bold font-['Rajdhani'] uppercase tracking-wider text-white drop-shadow-md`}>
            {data.name || 'Unknown Entity'}
          </h2>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${getRarityColor(data.rarity)} bg-black/60 backdrop-blur-sm`}>
            <span className="text-xs font-bold">{data.hp}</span>
          </div>
        </div>

        {/* Stats Box */}
        <div className="mt-auto">
           <div className={`p-3 rounded-lg border ${getRarityColor(data.rarity)} bg-black/60 backdrop-blur-md mb-2`}>
              <div className="flex justify-between text-xs text-gray-300 uppercase tracking-widest mb-1">
                  <span>Type</span>
                  <span className={getRarityColor(data.rarity).split(' ')[1]}>{data.type}</span>
              </div>
              <div className="h-[1px] w-full bg-white/20 mb-2"></div>
              <p className="text-[10px] leading-relaxed text-gray-200 min-h-[40px]">
                {data.description || 'No description provided for this entity.'}
              </p>
           </div>

           <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-red-900/40 border border-red-500/30 rounded py-1">
                  <span className="text-[10px] text-red-200 block uppercase">ATK</span>
                  <span className="font-bold text-white">{data.attack}</span>
              </div>
              <div className="bg-blue-900/40 border border-blue-500/30 rounded py-1">
                  <span className="text-[10px] text-blue-200 block uppercase">DEF</span>
                  <span className="font-bold text-white">{data.defense}</span>
              </div>
           </div>

           <div className="mt-3 flex justify-between items-center px-1">
              <span className={`text-[9px] uppercase tracking-[0.2em] ${getRarityColor(data.rarity).split(' ')[1]}`}>
                  {data.rarity}
              </span>
              <span className="text-[8px] text-gray-500">ID: 8X-2921</span>
           </div>
        </div>
      </div>

      {/* === LAYER 4: The Holo FX Overlays (FRONT) === */}
      <div className="absolute inset-0 rounded-xl overflow-hidden z-30 pointer-events-none" style={{ transform: 'translateZ(1px)', backfaceVisibility: 'hidden' }}>
          <div className="absolute inset-0 transition-opacity duration-300" style={foilStyle} />
          <div className="absolute inset-0 transition-opacity duration-300" style={glareStyle} />
          <div className="absolute inset-0" style={maskStyle} />
          <div className={`absolute inset-0 border-[6px] rounded-xl ${getRarityColor(data.rarity).split(' ')[0]} opacity-80 mix-blend-overlay`} />
      </div>
    </div>
  );
};

export default CardFront;