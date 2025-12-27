import React, { useState } from 'react';
import HoloCard from './components/HoloCard';
import Controls from './components/Controls';
import Pedestal from './components/Pedestal';
import { CardData, CardType, HoloSettings, Rarity } from './types';
import { Zap } from 'lucide-react';

const INITIAL_DATA: CardData = {
  name: "Neo-Valkyrie",
  description: "A cybernetic warrior forged in the digital void. She commands the flow of data streams to obliterate firewalls.",
  hp: 4200,
  attack: 3100,
  defense: 2800,
  type: CardType.CYBER,
  rarity: Rarity.SECRET,
  imageSrc: "https://picsum.photos/seed/cyber123/500/500",
  backImageSrc: null
};

const INITIAL_SETTINGS: HoloSettings = {
  tiltIntensity: 15,
  glareOpacity: 0.6,
  holoOpacity: 0.35,
  maskOpacity: 0.2,
  pattern: 'diagonal',
};

function App() {
  const [cardData, setCardData] = useState<CardData>(INITIAL_DATA);
  const [holoSettings, setHoloSettings] = useState<HoloSettings>(INITIAL_SETTINGS);
  const [showcaseMode, setShowcaseMode] = useState(false);

  const handleUpdateData = (key: keyof CardData, value: any) => {
    setCardData(prev => ({ ...prev, [key]: value }));
  };

  const handleUpdateSettings = (key: keyof HoloSettings, value: any) => {
    setHoloSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (typeof event.target?.result === 'string') {
          handleUpdateData('imageSrc', event.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBackImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (typeof event.target?.result === 'string') {
          handleUpdateData('backImageSrc', event.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-full bg-black overflow-hidden selection:bg-indigo-500 selection:text-white">
      
      {/* Left Panel: Preview Area */}
      <main className="flex-1 relative flex flex-col items-center justify-center p-8 overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800 via-gray-950 to-black">
        
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ 
               backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)', 
               backgroundSize: '40px 40px' 
             }}>
        </div>

        {/* Logo/Header */}
        <div className="absolute top-6 left-8 z-10 pointer-events-none">
           <div className="flex items-center gap-2 text-white/80">
              <Zap className="text-indigo-500 fill-indigo-500" />
              <h1 className="text-2xl font-bold tracking-tight font-['Rajdhani'] uppercase">HoloForge</h1>
           </div>
           <p className="text-xs text-gray-500 mt-1 ml-1">v1.0.0 // Interactive Card System</p>
        </div>

        {/* 3D Scene Viewport */}
        <div className="relative w-full h-full flex items-center justify-center perspective-[2000px]">
           
           {/* Showcase Rotator Group */}
           {/* If showcase mode is active, this group handles the constant Y-axis rotation */}
           <div className={`relative flex items-center justify-center transition-all duration-1000 ${
              showcaseMode ? 'scale-75' : 'scale-90 sm:scale-100 xl:scale-110'
           }`} style={{ transformStyle: 'preserve-3d' }}>
              
              {/* Spinning container for showcase mode */}
              <div className={`${showcaseMode ? 'animate-spin-y' : ''}`} style={{ transformStyle: 'preserve-3d' }}>
                  
                  {/* Floating Animation Wrapper (Smoother Float) */}
                  <div className={`${showcaseMode ? 'animate-float' : ''}`} style={{ 
                      transformStyle: 'preserve-3d',
                  }}>
                      <HoloCard data={cardData} settings={holoSettings} showcase={showcaseMode} />
                  </div>

                  {/* Pedestal - Only visible in showcase mode */}
                  <div className={`transition-opacity duration-700 ${showcaseMode ? 'opacity-100' : 'opacity-0'}`} 
                       style={{ transformStyle: 'preserve-3d' }}>
                      <Pedestal />
                  </div>

              </div>

           </div>
        </div>

        <div className="absolute bottom-6 text-center text-gray-600 text-xs z-10">
           <p>{showcaseMode ? 'Showcase Mode Active' : 'Move cursor to tilt • Edit properties on the right'}</p>
        </div>
      </main>

      {/* Right Panel: Controls */}
      <aside className="w-full md:w-[350px] lg:w-[400px] h-1/2 md:h-full z-20 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <Controls 
          data={cardData} 
          settings={holoSettings} 
          showcaseMode={showcaseMode}
          onUpdateData={handleUpdateData}
          onUpdateSettings={handleUpdateSettings}
          onImageUpload={handleImageUpload}
          onBackImageUpload={handleBackImageUpload}
          onToggleShowcase={() => setShowcaseMode(!showcaseMode)}
        />
      </aside>

    </div>
  );
}

export default App;