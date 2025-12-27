import React, { useRef, useState, useCallback, useEffect } from 'react';
import { CardData, HoloSettings, Rarity } from '../types';
import { Sparkles, Zap } from 'lucide-react';

interface HoloCardProps {
  data: CardData;
  settings: HoloSettings;
  showcase?: boolean;
}

const HoloCard: React.FC<HoloCardProps> = ({ data, settings, showcase = false }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [cursor, setCursor] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);

  // Auto-animate for showcase mode
  useEffect(() => {
    if (!showcase) {
      setRotation({ x: 0, y: 0 });
      return;
    }

    let frameId: number;
    const start = performance.now();

    const animate = (t: number) => {
      const elapsed = t - start;
      
      // Animate cursor in a figure-8 to show off foil gradients
      const cx = 50 + Math.cos(elapsed * 0.0015) * 40;
      const cy = 50 + Math.sin(elapsed * 0.002) * 40;
      setCursor({ x: cx, y: cy });

      // Gentle idle sway
      setRotation({ 
        x: Math.sin(elapsed * 0.001) * 3, 
        y: Math.cos(elapsed * 0.0012) * 3 
      });

      setIsHovering(true); // Force glare to show
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [showcase]);

  // Reset to neutral position when mouse leaves (only if not in showcase)
  const handleMouseLeave = useCallback(() => {
    if (showcase) return;
    setIsHovering(false);
    setRotation({ x: 0, y: 0 });
    setCursor({ x: 50, y: 50 });
  }, [showcase]);

  // Calculate 3D rotation and gradient positions based on mouse position
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (showcase) return;
    if (!cardRef.current) return;

    setIsHovering(true);
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Coordinates relative to the card (0 to width/height)
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Percentage (0 to 100)
    const xPct = (mouseX / width) * 100;
    const yPct = (mouseY / height) * 100;

    // Rotation values (-1 to 1) multiplied by intensity
    const xRotation = ((yPct - 50) / 50) * -1 * settings.tiltIntensity;
    const yRotation = ((xPct - 50) / 50) * settings.tiltIntensity;

    setRotation({ x: xRotation, y: yRotation });
    setCursor({ x: xPct, y: yPct });
  }, [settings.tiltIntensity, showcase]);

  // Determine rarity colors
  const getRarityColor = (rarity: Rarity) => {
    switch (rarity) {
      case Rarity.COMMON: return 'border-gray-400 text-gray-400';
      case Rarity.RARE: return 'border-blue-400 text-blue-400';
      case Rarity.EPIC: return 'border-purple-500 text-purple-400';
      case Rarity.LEGENDARY: return 'border-amber-400 text-amber-400';
      case Rarity.SECRET: return 'border-red-500 text-rose-500';
      default: return 'border-gray-500';
    }
  };

  const getRarityGradient = (rarity: Rarity) => {
    switch (rarity) {
      case Rarity.COMMON: return 'from-gray-700 to-gray-900';
      case Rarity.RARE: return 'from-blue-900 to-slate-900';
      case Rarity.EPIC: return 'from-purple-900 to-indigo-950';
      case Rarity.LEGENDARY: return 'from-amber-700 to-yellow-950';
      case Rarity.SECRET: return 'from-rose-900 to-black';
      default: return 'from-gray-800 to-black';
    }
  };

  // Generate dynamic styles for the holo effect
  const cardStyle = {
    transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1, 1, 1)`,
    transition: isHovering && !showcase ? 'none' : 'transform 0.5s ease-out',
  };

  const glareStyle = {
    opacity: isHovering ? settings.glareOpacity : 0,
    background: `radial-gradient(
      farthest-corner circle at ${cursor.x}% ${cursor.y}%,
      rgba(255, 255, 255, 0.8) 0%,
      rgba(255, 255, 255, 0.65) 10%,
      rgba(255, 255, 255, 0) 60%
    )`,
    mixBlendMode: 'overlay' as const,
  };

  // The rainbow holo foil effect
  const foilStyle = {
    opacity: settings.holoOpacity,
    background: settings.pattern === 'sparkles' 
      ? `url("https://grainy-gradients.vercel.app/noise.svg"), linear-gradient(115deg, transparent 20%, rgba(255,0,128,0.5) 30%, rgba(0,255,255,0.5) 70%, transparent 80%)`
      : `linear-gradient(115deg, transparent 0%, rgba(255,0,0,0.4) ${cursor.x - 20}%, rgba(0,255,0,0.4) ${cursor.x}%, rgba(0,0,255,0.4) ${cursor.x + 20}%, transparent 100%)`,
    backgroundPosition: `${50 + (cursor.x - 50) / 5}% ${50 + (cursor.y - 50) / 5}%`,
    mixBlendMode: 'color-dodge' as const,
    filter: `brightness(1.5) contrast(1.2)`,
  };

  // Mask layer to emphasize the 3D depth on borders
  const maskStyle = {
    opacity: settings.maskOpacity,
    background: `linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.3) 45%, rgba(255,255,255,0) 50%)`,
    backgroundPosition: `${cursor.x}% ${cursor.y}%`,
    mixBlendMode: 'soft-light' as const,
  };

  return (
    <div className={`relative w-full h-full flex items-center justify-center p-4 ${showcase ? 'pointer-events-none' : ''}`}>
      {/* 3D Container Wrapper */}
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-[340px] h-[500px] rounded-xl shadow-2xl transition-all duration-200 will-change-transform"
        style={{
          transformStyle: 'preserve-3d',
          ...cardStyle,
          boxShadow: isHovering 
            ? '0 25px 50px -12px rgba(0, 0, 0, 0.7)' 
            : '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
        }}
      >
        {/* === FRONT FACE WRAPPER === */}
        {/* Everything inside here is only visible from the front */}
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

        {/* === BACK FACE WRAPPER === */}
        {/* Rendered rotated 180deg, so it is only visible when looking from the back */}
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

      </div>
    </div>
  );
};

export default HoloCard;