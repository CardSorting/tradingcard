import React from 'react';

const Pedestal: React.FC = () => {
  return (
    <div className="absolute top-[85%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] pointer-events-none z-0 flex items-center justify-center perspective-[1000px]"
         style={{ transformStyle: 'preserve-3d' }}>
      
      {/* 
         Pedestal Container 
         Rotated X-90deg to lie flat on the "floor" of the 3D scene.
      */}
      <div className="relative w-full h-full" style={{ transform: 'rotateX(90deg) translateZ(-100px)' }}>
        
        {/* Ambient Ground Glow */}
        <div className="absolute inset-[10%] bg-indigo-500/20 blur-[100px] rounded-full" />
        
        {/* === KEYSTONE BASE STRUCTURE (Volumetric Cylinder Effect) === */}
        
        {/* Bottom Base Disc */}
        <div className="absolute inset-[25%] rounded-full bg-gray-950 border border-gray-800 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
             style={{ transform: 'translateZ(0px)' }} />

        {/* Middle Dark Core (Slightly smaller, pushed up) */}
        <div className="absolute inset-[26%] rounded-full bg-black border border-indigo-900/50"
             style={{ transform: 'translateZ(10px)' }} />

        {/* Top Platform Disc (The Keystone Surface) */}
        <div className="absolute inset-[25%] rounded-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 border border-indigo-500/30 overflow-hidden"
             style={{ transform: 'translateZ(20px)' }}>
             {/* Grid Pattern on Top */}
             <div className="absolute inset-0 opacity-20" 
                  style={{ 
                     backgroundImage: 'radial-gradient(circle, transparent 20%, #000 120%), linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)', 
                     backgroundSize: '100% 100%, 40px 40px, 40px 40px' 
                  }}>
             </div>
             {/* Central Light Emitter */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 bg-indigo-500/10 rounded-full blur-md animate-pulse" />
        </div>

        {/* === FLOATING RINGS === */}
        
        {/* Outer Slow Ring */}
        <div className="absolute inset-[15%] rounded-full border border-dashed border-indigo-500/20 animate-[spin_30s_linear_infinite]"
             style={{ transform: 'translateZ(5px)' }} />

        {/* Middle Tech Ring - Counter Rotating */}
        <div className="absolute inset-[18%] rounded-full border border-cyan-500/30 animate-[spin_20s_linear_infinite_reverse] shadow-[0_0_15px_rgba(6,182,212,0.15)]"
             style={{ transform: 'translateZ(15px)' }}>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_10px_cyan]"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_10px_cyan]"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_10px_cyan]"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_10px_cyan]"></div>
        </div>

        {/* Inner Fast Ring */}
        <div className="absolute inset-[22%] rounded-full border-[2px] border-indigo-400/10 animate-[pulse_4s_ease-in-out_infinite]"
             style={{ transform: 'translateZ(25px)' }} />
             
        {/* Holographic Cone Upward */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-gradient-to-t from-indigo-600/5 to-transparent rounded-full blur-xl pointer-events-none"
              style={{ transform: 'translateZ(30px) rotateX(-90deg) translateY(-50%)', height: '300px', transformOrigin: 'bottom center' }} />

      </div>
    </div>
  );
};

export default Pedestal;