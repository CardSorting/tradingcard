import React, { useEffect, useRef } from 'react';
import { CardData, CardType } from '../types';
import { 
  Sparkles, 
  Flame, 
  Droplets, 
  Zap, 
  Mountain, 
  Cpu, 
  Leaf, 
  Moon, 
  Sun, 
  Wand2, 
  Orbit,
  Ghost,
  Sword,
  Shield
} from 'lucide-react';
import { getRarityColor, getTypeTheme } from '../utils/cardHelpers';

interface CardFrontProps {
  data: CardData;
  foilStyle: React.CSSProperties;
  glareStyle: React.CSSProperties;
  maskStyle: React.CSSProperties;
}

const getAttributeIcon = (type: CardType) => {
  switch (type) {
    case CardType.FIRE: return <Flame size={16} />;
    case CardType.WATER: return <Droplets size={16} />;
    case CardType.ELECTRIC: return <Zap size={16} />;
    case CardType.EARTH: return <Mountain size={16} />;
    case CardType.NATURE: return <Leaf size={16} />;
    case CardType.CYBER: return <Cpu size={16} />;
    case CardType.DARK: return <Moon size={16} />;
    case CardType.LIGHT: return <Sun size={16} />;
    case CardType.ARCANE: return <Wand2 size={16} />;
    case CardType.COSMIC: return <Orbit size={16} />;
    case CardType.DRAGON: return <Ghost size={16} />; // Using Ghost for now as generic 'monster' or Dragon if available
    default: return <Sparkles size={16} />;
  }
};

const CardFront: React.FC<CardFrontProps> = ({ data, foilStyle, glareStyle, maskStyle }) => {
  const theme = getTypeTheme(data.type);
  const rarityBorder = getRarityColor(data.rarity); // e.g. "border-amber-400 text-amber-400"
  
  const videoRef = useRef<HTMLVideoElement>(null);

  // Ensure video playback robustness
  useEffect(() => {
    if (videoRef.current && data.videoSrc) {
      // Force mute to ensure autoplay works in all browsers
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
      
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.warn("Video autoplay prevented:", error);
        });
      }
    }
  }, [data.videoSrc]);

  return (
    <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', transformStyle: 'preserve-3d' }}>
      
      {/* === LAYER 1: Card Base & Background (Attribute Driven) === */}
      <div 
        className={`absolute inset-0 rounded-xl bg-gradient-to-br ${theme.gradient} overflow-hidden`}
        style={{ transform: 'translateZ(0px)', backfaceVisibility: 'hidden' }}
      >
        {/* Subtle noise texture for realism */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        
        {/* Decorative Background Lines */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className={theme.text}/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        {/* Attribute Glow Orb (Bottom Right) */}
        <div className={`absolute -bottom-20 -right-20 w-64 h-64 rounded-full blur-[80px] opacity-40 ${theme.accent}`} />
        {/* Attribute Glow Orb (Top Left) */}
        <div className={`absolute -top-20 -left-20 w-64 h-64 rounded-full blur-[80px] opacity-20 ${theme.accent}`} />
      </div>

      {/* === LAYER 2: Image Container (Attribute Frame) === */}
      <div 
        className={`absolute top-[8%] left-[5%] right-[5%] aspect-square rounded-lg overflow-hidden border-2 border-opacity-60 bg-black/50 shadow-inner z-10 ${theme.border}`}
        style={{ transform: 'translateZ(20px)', backfaceVisibility: 'hidden' }}
      >
        {data.videoSrc ? (
          <video 
            ref={videoRef}
            key={data.videoSrc} // Force remount when source changes to ensure clean state
            src={data.videoSrc} 
            className="w-full h-full object-cover pointer-events-none"
            autoPlay 
            loop 
            muted 
            playsInline
            controls={false}
          />
        ) : data.imageSrc ? (
          <img 
            src={data.imageSrc} 
            alt="Card Art" 
            className="w-full h-full object-cover pointer-events-none"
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
        <div className="flex justify-between items-start mt-1">
          <h2 className={`text-xl font-bold font-['Rajdhani'] uppercase tracking-wider drop-shadow-md text-white`}>
            {data.name || 'Unknown Entity'}
          </h2>
          
          {/* Attribute Icon Badge */}
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full border bg-black/40 backdrop-blur-sm ${theme.border} ${theme.text} shadow-lg`}>
             {getAttributeIcon(data.type)}
             <span className="text-[10px] font-bold uppercase tracking-wider">{data.type}</span>
          </div>
        </div>

        {/* Stats Box */}
        <div className="mt-auto">
           {/* Description Box with Attribute Border */}
           <div className={`relative p-3 rounded-lg border bg-black/70 backdrop-blur-md mb-2 overflow-hidden ${theme.border}`}>
              {/* Corner Accents */}
              <div className={`absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 ${theme.border}`} />
              <div className={`absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 ${theme.border}`} />
              <div className={`absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 ${theme.border}`} />
              <div className={`absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 ${theme.border}`} />

              <div className="flex justify-between text-xs uppercase tracking-widest mb-1 items-center">
                  <span className="text-gray-400">Class</span>
                  <span className={`${theme.text} font-bold`}>{data.rarity}</span>
              </div>
              <div className={`h-[1px] w-full mb-2 opacity-30 ${theme.accent}`}></div>
              <p className="text-[10px] leading-relaxed text-gray-200 min-h-[40px] font-medium">
                {data.description || 'No description provided for this entity.'}
              </p>
           </div>

           {/* Stats Grid */}
           <div className="grid grid-cols-2 gap-2 text-center">
              <div className={`bg-neutral-900/60 border border-gray-700 rounded py-1 flex flex-col items-center justify-center`}>
                   <div className="flex items-center gap-1 mb-0.5 opacity-90">
                      <Sword size={10} className="text-orange-400 fill-orange-400/20" />
                      <span className="text-[8px] text-gray-400 block uppercase tracking-wider font-semibold">ATK</span>
                  </div>
                  <span className="font-bold text-white text-xs font-['Rajdhani']">{data.attack}</span>
              </div>
              <div className={`bg-neutral-900/60 border border-gray-700 rounded py-1 flex flex-col items-center justify-center`}>
                   <div className="flex items-center gap-1 mb-0.5 opacity-90">
                      <Shield size={10} className="text-blue-400 fill-blue-400/20" />
                      <span className="text-[8px] text-gray-400 block uppercase tracking-wider font-semibold">DEF</span>
                  </div>
                  <span className="font-bold text-white text-xs font-['Rajdhani']">{data.defense}</span>
              </div>
           </div>

           {/* ID Footer */}
           <div className="mt-2 flex justify-between items-center px-1">
              <span className={`text-[8px] uppercase tracking-[0.2em] opacity-60`}>
                  Serial No.
              </span>
              <span className="text-[8px] text-gray-500 font-mono">8X-2921-Ω</span>
           </div>
        </div>
      </div>

      {/* === LAYER 4: The Holo FX Overlays (FRONT) === */}
      <div className="absolute inset-0 rounded-xl overflow-hidden z-30 pointer-events-none" style={{ transform: 'translateZ(1px)', backfaceVisibility: 'hidden' }}>
          <div className="absolute inset-0 transition-opacity duration-300" style={foilStyle} />
          <div className="absolute inset-0 transition-opacity duration-300" style={glareStyle} />
          <div className="absolute inset-0" style={maskStyle} />
          {/* Outer Frame Border - Attribute Based now instead of Rarity */}
          <div className={`absolute inset-0 border-[8px] rounded-xl ${theme.border} opacity-50 mix-blend-overlay`} />
          {/* Inner Thin Border for detail */}
          <div className="absolute inset-[6px] border-[1px] rounded-lg border-white/20 opacity-50" />
      </div>
    </div>
  );
};

export default CardFront;