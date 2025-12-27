import React from 'react';

const Pedestal: React.FC = () => {
  return (
    <div className="absolute top-[85%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] pointer-events-none z-0 flex items-center justify-center perspective-[1000px]"
         style={{ transformStyle: 'preserve-3d' }}>
      
      {/* Main Tilt Group to flatten the rings into a floor */}
      <div className="relative w-full h-full" style={{ transform: 'rotateX(75deg)' }}>
        
        {/* Ambient Glow */}
        <div className="absolute inset-0 bg-indigo-500/10 blur-[80px] rounded-full" />
        
        {/* Ring 1 - Outer Dashed */}
        <div className="absolute inset-0 border-2 border-indigo-500/20 rounded-full animate-[spin_20s_linear_infinite]" 
             style={{ borderStyle: 'dashed' }}/>
        
        {/* Ring 2 - Counter Rotating Tech Ring */}
        <div className="absolute inset-[10%] border border-cyan-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse] shadow-[0_0_20px_rgba(6,182,212,0.2)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-cyan-400 rounded-full blur-[1px]"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-cyan-400 rounded-full blur-[1px]"></div>
        </div>
        
        {/* Ring 3 - Inner Solid */}
        <div className="absolute inset-[25%] border-[3px] border-indigo-400/10 rounded-full animate-[pulse_4s_ease-in-out_infinite]" />
        
        {/* Center Base */}
        <div className="absolute inset-[35%] bg-gradient-to-t from-gray-900 via-indigo-950 to-black rounded-full border border-white/5 opacity-80 backdrop-blur-sm shadow-inner" />
        
        {/* Center Emitter Light */}
        <div className="absolute inset-[42%] bg-cyan-500/20 rounded-full blur-md animate-pulse" />
        
        {/* Upward projecting light beams (fake hologram light) */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-gradient-to-t from-cyan-500/10 to-transparent rounded-full blur-xl"
              style={{ transform: 'translateZ(-20px) scale(0.8)' }} />
      </div>
    </div>
  );
};

export default Pedestal;