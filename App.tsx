import React, { useState, useRef, useEffect } from 'react';
import HoloCard from './components/HoloCard';
import Controls from './components/Controls';
import Pedestal from './components/Pedestal';
import JsonModal from './components/JsonModal';
import { CardData, CardType, HoloSettings, Rarity } from './types';
import { Zap } from 'lucide-react';
import { toPng } from 'html-to-image';
import { GoogleGenAI, Type } from "@google/genai";

const INITIAL_DATA: CardData = {
  name: "Neo-Valkyrie",
  description: "A cybernetic warrior forged in the digital void. She commands the flow of data streams to obliterate firewalls.",
  attack: 3100,
  defense: 2800,
  type: CardType.CYBER,
  rarity: Rarity.SECRET,
  imageSrc: "https://picsum.photos/seed/cyber123/500/500",
  videoSrc: null,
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
  const [isJsonModalOpen, setIsJsonModalOpen] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Ref for the rotating container
  const showcaseRef = useRef<HTMLDivElement>(null);
  
  // Ref for capturing the specific card element
  const captureRef = useRef<HTMLDivElement>(null);

  const handleUpdateData = (key: keyof CardData, value: any) => {
    setCardData(prev => ({ ...prev, [key]: value }));
  };

  const handleUpdateSettings = (key: keyof HoloSettings, value: any) => {
    setHoloSettings(prev => ({ ...prev, [key]: value }));
  };

  const generateCardDataFromImage = async (base64Image: string) => {
    setIsAnalyzing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Extract base64 data
      const match = base64Image.match(/^data:(.+);base64,(.+)$/);
      if (!match) return;
      
      const mimeType = match[1];
      const data = match[2];

      const prompt = `Analyze this image and create a fictional trading card character profile.
      Respond with a JSON object.
      
      Fields required:
      - name: Creative character name.
      - description: 1-2 sentence lore description.
      - attack: Integer between 100 and 5000.
      - defense: Integer between 100 and 5000.
      - type: Must be exactly one of: ${Object.values(CardType).join(', ')}.
      - rarity: Must be exactly one of: ${Object.values(Rarity).join(', ')}.
      
      Base the stats and type on the visual characteristics of the image.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            { inlineData: { mimeType, data } },
            { text: prompt }
          ]
        },
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              attack: { type: Type.INTEGER },
              defense: { type: Type.INTEGER },
              type: { type: Type.STRING },
              rarity: { type: Type.STRING }
            },
            required: ["name", "description", "attack", "defense", "type", "rarity"]
          }
        }
      });

      const json = JSON.parse(response.text || "{}");
      
      if (json.name) {
        setCardData(prev => ({
          ...prev,
          name: json.name,
          description: json.description,
          attack: json.attack,
          defense: json.defense,
          type: Object.values(CardType).includes(json.type) ? json.type : prev.type,
          rarity: Object.values(Rarity).includes(json.rarity) ? json.rarity : prev.rarity,
        }));
      }

    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (typeof event.target?.result === 'string') {
          const result = event.target.result;
          handleUpdateData('imageSrc', result);
          // Trigger AI analysis
          generateCardDataFromImage(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (typeof event.target?.result === 'string') {
          handleUpdateData('videoSrc', event.target.result);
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
  
  const handleSaveImage = async () => {
    if (captureRef.current === null) {
      return;
    }

    try {
      // Small delay to ensure any render updates are done
      // We use pixelRatio: 2 for better quality on retina displays
      const dataUrl = await toPng(captureRef.current, { 
          cacheBust: true, 
          pixelRatio: 2,
          // Attempt to fix potential CORS issues by enabling CORS request if possible
          // Note: External images without CORS headers will still fail or need a proxy
          backgroundColor: 'transparent'
      });
      
      const link = document.createElement('a');
      link.download = `${cardData.name.replace(/\s+/g, '_')}_card.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to capture image:', err);
      alert('Failed to save image. If you are using external images (like the default one), this may be due to browser security restrictions (CORS). Try uploading a local image first.');
    }
  };

  // Complex 3D Animation Loop for Showcase Mode
  useEffect(() => {
    if (!showcaseMode) {
      // Reset transform when exiting showcase mode
      if (showcaseRef.current) {
        showcaseRef.current.style.transform = '';
      }
      return;
    }

    let frameId: number;
    const startTime = performance.now();

    const animate = (time: number) => {
      const t = (time - startTime) / 1000; // seconds

      if (showcaseRef.current) {
        // 1. Variable Rotation Y (The Turntable)
        // Linear rotation + Sine wave to create "slow down" and "speed up" moments
        const rotY = (t * 20) + (Math.sin(t * 0.5) * 20); 

        // 2. Vertical Float (Y-axis translation)
        // Smooth sine wave
        const transY = Math.sin(t * 0.8) * 25; 

        // 3. Dynamic Tipping (X and Z axis Rotation)
        // Simulates imperfection/floating instability
        const rotX = Math.sin(t * 0.35) * 6;  // Pitch +/- 6 deg
        const rotZ = Math.cos(t * 0.25) * 4;  // Roll +/- 4 deg

        // 4. Camera Zoom/Breathing (Scale)
        // Zooms in slightly when the rotation slows down (approx sync with rotY sine)
        const scale = 1 + (Math.sin(t * 0.4) * 0.08);

        showcaseRef.current.style.transform = 
          `translate3d(0, ${transY}px, 0) rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale3d(${scale}, ${scale}, ${scale})`;
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [showcaseMode]);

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
           {/* Controlled by JS Animation Loop in useEffect */}
           <div 
              ref={showcaseRef}
              className={`relative flex items-center justify-center transition-transform duration-700 ease-out will-change-transform ${
                 // Initial scale when not in showcase mode
                 !showcaseMode ? 'scale-90 sm:scale-100 xl:scale-110' : ''
              }`} 
              style={{ transformStyle: 'preserve-3d' }}
           >
              
              {/* Card Container */}
              <div style={{ transformStyle: 'preserve-3d' }}>
                  {/* Wrapper specifically for image capture to isolate the card from pedestal */}
                  <div ref={captureRef} style={{ transformStyle: 'preserve-3d', display: 'inline-block' }}>
                     <HoloCard data={cardData} settings={holoSettings} showcase={showcaseMode} />
                  </div>

                  {/* Pedestal - Only visible in showcase mode */}
                  <div className={`transition-opacity duration-1000 delay-200 ${showcaseMode ? 'opacity-100' : 'opacity-0'}`} 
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
          isAnalyzing={isAnalyzing}
          onUpdateData={handleUpdateData}
          onUpdateSettings={handleUpdateSettings}
          onImageUpload={handleImageUpload}
          onVideoUpload={handleVideoUpload}
          onBackImageUpload={handleBackImageUpload}
          onToggleShowcase={() => setShowcaseMode(!showcaseMode)}
          onOpenJson={() => setIsJsonModalOpen(true)}
          onSaveImage={handleSaveImage}
        />
      </aside>

      {/* JSON Export Modal */}
      <JsonModal 
        isOpen={isJsonModalOpen} 
        onClose={() => setIsJsonModalOpen(false)}
        data={cardData}
        settings={holoSettings}
      />

    </div>
  );
}

export default App;