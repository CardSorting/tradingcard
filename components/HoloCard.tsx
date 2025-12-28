import React, { useRef, useState, useCallback, useEffect } from 'react';
import { CardData, HoloSettings } from '../types';
import CardFront from './CardFront';
import CardBack from './CardBack';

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
      const seconds = elapsed / 1000;
      
      // Dynamic Lighting: Move cursor in a fast, chaotic Lissajous pattern
      // This makes the foil and glare shimmer aggressively as if passing under multiple lights
      const cx = 50 + Math.cos(seconds * 1.5) * 45;
      const cy = 50 + Math.sin(seconds * 2.1) * 45;
      setCursor({ x: cx, y: cy });

      // Dynamic Physics: Internal sway independent of the pedestal rotation
      // This adds a layer of "inertial lag" or floating stabilization to the card itself
      setRotation({ 
        x: Math.sin(seconds * 1.1) * 12, // Increased tilt range
        y: Math.cos(seconds * 0.9) * 15  // Increased tilt range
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

  // Generate dynamic styles for the holo effect
  const cardStyle = {
    transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1, 1, 1)`,
    transition: isHovering && !showcase ? 'none' : 'transform 0.5s ease-out',
  };

  const glareStyle: React.CSSProperties = {
    opacity: isHovering ? settings.glareOpacity : 0,
    background: `radial-gradient(
      farthest-corner circle at ${cursor.x}% ${cursor.y}%,
      rgba(255, 255, 255, 0.8) 0%,
      rgba(255, 255, 255, 0.65) 10%,
      rgba(255, 255, 255, 0) 60%
    )`,
    mixBlendMode: 'overlay',
  };

  // The rainbow holo foil effect
  const foilStyle: React.CSSProperties = {
    opacity: settings.holoOpacity,
    background: settings.pattern === 'sparkles' 
      ? `url("https://grainy-gradients.vercel.app/noise.svg"), linear-gradient(115deg, transparent 20%, rgba(255,0,128,0.5) 30%, rgba(0,255,255,0.5) 70%, transparent 80%)`
      : `linear-gradient(115deg, transparent 0%, rgba(255,0,0,0.4) ${cursor.x - 20}%, rgba(0,255,0,0.4) ${cursor.x}%, rgba(0,0,255,0.4) ${cursor.x + 20}%, transparent 100%)`,
    backgroundPosition: `${50 + (cursor.x - 50) / 5}% ${50 + (cursor.y - 50) / 5}%`,
    mixBlendMode: 'color-dodge',
    filter: `brightness(1.5) contrast(1.2)`,
  };

  // Mask layer to emphasize the 3D depth on borders
  const maskStyle: React.CSSProperties = {
    opacity: settings.maskOpacity,
    background: `linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.3) 45%, rgba(255,255,255,0) 50%)`,
    backgroundPosition: `${cursor.x}% ${cursor.y}%`,
    mixBlendMode: 'soft-light',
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
        <CardFront 
          data={data} 
          foilStyle={foilStyle} 
          glareStyle={glareStyle} 
          maskStyle={maskStyle} 
        />
        <CardBack 
          data={data} 
          foilStyle={foilStyle} 
          glareStyle={glareStyle} 
          maskStyle={maskStyle} 
        />
      </div>
    </div>
  );
};

export default HoloCard;