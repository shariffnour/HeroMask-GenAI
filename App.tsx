import React, { useState, useEffect } from 'react';
import { CameraCapture } from './components/CameraCapture';
import { Button } from './components/Button';
import { HERO_MASKS } from './constants';
import { AppState, HeroMask } from './types';
import { generateSuperHeroSelfie } from './services/geminiService';
import { Shield, ChevronLeft, Download, AlertCircle, Zap, Star, Share2 } from 'lucide-react';

const BACKGROUND_IMAGES = [
  "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?auto=format&fit=crop&q=80&w=1920", // Comic dots
  "https://images.unsplash.com/photo-1620428268482-cf1851a38ceb?auto=format&fit=crop&q=80&w=1920", // Action
  "https://images.unsplash.com/photo-1601645191163-c654976bb987?auto=format&fit=crop&q=80&w=1920", // City
];

const BackgroundCarousel = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] bg-comic-black">
      {BACKGROUND_IMAGES.map((img, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === index ? 'opacity-60' : 'opacity-0'
          }`}
        >
          <img
            src={img}
            alt="Background"
            className="w-full h-full object-cover opacity-70"
          />
          {/* Halftone Overlay for Comic Effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.5)_2px,transparent_2.5px)] bg-[length:4px_4px]"></div>
        </div>
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [selectedMask, setSelectedMask] = useState<HeroMask | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCapture = (imageSrc: string) => {
    setCapturedImage(imageSrc);
    setAppState(AppState.PREVIEW);
  };

  const handleGenerate = async () => {
    if (!capturedImage || !selectedMask) return;

    setAppState(AppState.PROCESSING);
    setError(null);

    try {
      const generatedUrl = await generateSuperHeroSelfie(capturedImage, selectedMask.promptModifier);
      setResultImage(generatedUrl);
      setAppState(AppState.RESULT);
    } catch (err) {
      console.error(err);
      setError("Failed to forge suit. The foundry is busy. Try again!");
      setAppState(AppState.ERROR);
    }
  };

  const handleShare = async () => {
    if (!resultImage) return;
    
    try {
        // Convert base64 data URL to Blob
        const response = await fetch(resultImage);
        const blob = await response.blob();
        const file = new File([blob], 'hero-identity.png', { type: 'image/png' });

        if (navigator.share) {
            await navigator.share({
                title: 'HeroMask Identity',
                text: `Check out my new secret identity as ${selectedMask?.name || 'a superhero'}! #HeroMask`,
                files: [file]
            });
        } else {
            alert("Sharing is not supported on this device. Please save the image instead.");
        }
    } catch (error) {
        console.error("Error sharing:", error);
    }
  };

  const resetApp = () => {
    setCapturedImage(null);
    setResultImage(null);
    setSelectedMask(null);
    setError(null);
    setAppState(AppState.LANDING);
  };
  
  const retryGeneration = () => {
      setAppState(AppState.PREVIEW);
  }

  const renderContent = () => {
    switch (appState) {
      case AppState.LANDING:
        return (
          <div className="flex flex-col items-center justify-center min-h-[85vh] p-6 animate-fadeIn">
             {/* Title Card */}
             <div className="bg-white border-4 border-black shadow-comic p-8 md:p-12 max-w-2xl w-full transform -rotate-1 relative overflow-hidden">
                <div className="absolute -top-4 -right-4 bg-comic-yellow text-black font-comic text-xl p-4 border-2 border-black shadow-sm rotate-12 z-10">
                   GENAI POWERED!
                </div>
                
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <Shield size={100} className="text-comic-blue fill-current stroke-[2px] stroke-black drop-shadow-[4px_4px_0_rgba(0,0,0,1)]" />
                    <Zap size={60} className="text-comic-yellow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 stroke-[3px] stroke-black" />
                  </div>
                </div>
                
                <h1 className="font-comic text-7xl md:text-9xl text-center text-comic-red text-stroke leading-[0.8] mb-4 drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">
                  HERO<br/>MASK
                </h1>
                
                <div className="bg-black text-white p-4 mb-8 -mx-4 md:-mx-8 transform rotate-1">
                   <p className="font-bold text-center text-xl tracking-widest uppercase">
                      Secret Identity Generator
                   </p>
                </div>
                
                <div className="flex justify-center">
                   <Button onClick={() => setAppState(AppState.CAMERA)} className="text-2xl px-12 py-6">
                      START MISSION
                   </Button>
                </div>
             </div>
          </div>
        );

      case AppState.CAMERA:
        return (
          <div className="w-full flex flex-col items-center animate-fadeIn max-w-md mx-auto pt-10 px-4">
             <div className="w-full bg-white border-4 border-black shadow-comic p-2 mb-6 flex items-center">
                <button onClick={() => setAppState(AppState.LANDING)} className="p-2 hover:bg-gray-200 rounded border-2 border-transparent hover:border-black transition-colors">
                    <ChevronLeft size={32} className="text-black" />
                </button>
                <h2 className="font-comic text-3xl ml-4 text-black">FRAME YOUR FACE</h2>
             </div>
             
             <CameraCapture onCapture={handleCapture} />
          </div>
        );

      case AppState.PREVIEW:
        return (
          <div className="w-full h-full flex flex-col animate-fadeIn p-4 max-w-7xl mx-auto pt-8">
            <div className="flex items-center justify-between mb-6 bg-comic-yellow border-4 border-black shadow-comic-sm p-3">
               <button onClick={() => setAppState(AppState.CAMERA)} className="flex items-center font-bold text-black uppercase tracking-wider hover:underline">
                 <ChevronLeft size={24} className="mr-1 stroke-[3px]"/> Retake
               </button>
               <h2 className="font-comic text-4xl text-black tracking-wide absolute left-1/2 transform -translate-x-1/2">CHOOSE ALLIANCE</h2>
               <div className="w-20"></div> 
            </div>

            <div className="flex flex-col lg:flex-row gap-6 h-full">
              {/* Left Side: Image Preview Panel */}
              <div className="relative flex-1 bg-white border-4 border-black shadow-comic p-2 lg:sticky lg:top-4 self-start">
                <div className="relative aspect-[3/4] bg-gray-200 overflow-hidden border-2 border-black">
                    {capturedImage && (
                    <img src={capturedImage} alt="Selfie" className="w-full h-full object-cover transform -scale-x-100" />
                    )}
                    
                    {/* Comic Caption Box */}
                    <div className="absolute top-4 left-0 bg-comic-yellow border-y-4 border-r-4 border-black px-4 py-2 shadow-[4px_4px_0_rgba(0,0,0,0.5)]">
                       <span className="font-comic text-2xl">SUBJECT: UNKNOWN</span>
                    </div>
                </div>
                <div className="mt-3 bg-black p-3 text-white text-center transform rotate-[0.5deg]">
                   <p className="font-comic text-2xl tracking-widest text-comic-yellow">
                       {selectedMask ? `SELECTED: ${selectedMask.name.toUpperCase()}` : 'AWAITING SELECTION...'}
                   </p>
                </div>
              </div>

              {/* Right Side: Mask Selection Grid */}
              <div className="w-full lg:w-[480px] shrink-0 flex flex-col bg-white border-4 border-black shadow-comic h-[70vh]">
                 <div className="p-3 bg-black text-white border-b-4 border-black">
                    <h3 className="font-comic text-2xl tracking-wide text-center">AVAILABLE GEAR</h3>
                 </div>
                 
                 <div className="flex-1 overflow-y-auto comic-scroll p-4 bg-halftone-pattern">
                    <div className="grid grid-cols-1 gap-4">
                        {HERO_MASKS.map((mask) => {
                            const Icon = mask.icon;
                            const isSelected = selectedMask?.id === mask.id;
                            return (
                                <div 
                                    key={mask.id}
                                    onClick={() => setSelectedMask(mask)}
                                    className={`
                                        cursor-pointer relative p-4 border-4 transition-all duration-200
                                        flex items-center gap-4 group
                                        ${isSelected 
                                            ? 'border-black bg-comic-blue text-white shadow-comic scale-[1.02] -rotate-1 z-10' 
                                            : 'border-black bg-white hover:bg-gray-50 shadow-comic-sm hover:shadow-comic hover:-translate-y-1'}
                                    `}
                                >
                                    <div className={`
                                        p-3 border-2 border-black shadow-[2px_2px_0_rgba(0,0,0,1)]
                                        ${isSelected ? 'bg-white text-black' : 'bg-gray-100 text-gray-800'}
                                    `}>
                                        <Icon size={28} strokeWidth={2.5} />
                                    </div>
                                    
                                    <div className="flex-1">
                                        <h3 className="font-comic text-2xl leading-none mb-1">{mask.name.toUpperCase()}</h3>
                                        <p className={`text-sm font-bold leading-tight ${isSelected ? 'text-blue-100' : 'text-gray-500'}`}>{mask.description}</p>
                                    </div>

                                    {isSelected && (
                                        <div className="absolute -right-3 -top-3 bg-comic-yellow text-black border-2 border-black rounded-full p-1 animate-bounce">
                                            <Star size={20} fill="currentColor" />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                 </div>
                 
                 <div className="p-4 border-t-4 border-black bg-gray-100">
                     <Button 
                        fullWidth
                        onClick={handleGenerate}
                        disabled={!selectedMask}
                        className="text-2xl py-4"
                    >
                        FORGE MASK!
                    </Button>
                 </div>
              </div>
            </div>
          </div>
        );

      case AppState.PROCESSING:
        return (
          <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center animate-fadeIn">
             <div className="bg-white p-8 border-4 border-black shadow-comic max-w-md w-full relative">
                 <div className="absolute -top-3 -left-3 w-full h-full bg-comic-blue border-4 border-black -z-10"></div>
                 
                 <div className="flex justify-center mb-8">
                    <div className="relative w-32 h-32 animate-spin">
                        <div className="absolute inset-0 border-8 border-gray-200 rounded-full"></div>
                        <div className="absolute inset-0 border-8 border-t-black border-r-transparent border-b-transparent border-l-transparent rounded-full"></div>
                    </div>
                    <Zap size={48} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-black fill-comic-yellow" />
                 </div>
                 
                 <h2 className="font-comic text-5xl mb-4">WORKING...</h2>
                 <div className="bg-black text-white p-2 font-mono text-sm">
                    CALCULATING GEOMETRY...
                    <br/>
                    APPLYING NANO-TECH...
                 </div>
             </div>
          </div>
        );

      case AppState.RESULT:
        return (
          <div className="w-full h-full flex flex-col animate-fadeIn p-4 max-w-6xl mx-auto pt-8">
             <div className="flex items-center justify-between mb-6 bg-white border-4 border-black shadow-comic-sm p-4">
               <button onClick={resetApp} className="flex items-center font-bold uppercase hover:underline">
                 <ChevronLeft size={24} className="mr-1 stroke-[3px]"/> New Hero
               </button>
               <h2 className="font-comic text-4xl tracking-wide text-center">IDENTITY FORGED</h2>
               <div className="w-24"></div> 
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start justify-center h-full">
                {/* Result Image */}
                <div className="relative w-full max-w-lg aspect-[3/4] border-4 border-black shadow-comic bg-white p-2 transform rotate-1">
                  {resultImage && (
                    <img src={resultImage} alt="Result" className="w-full h-full object-cover border-2 border-black" />
                  )}
                  
                  {/* Corner Label */}
                  <div className="absolute -bottom-4 -right-4 bg-comic-red text-white font-comic text-2xl px-6 py-2 border-4 border-black transform -rotate-2 shadow-md">
                      {selectedMask?.name.toUpperCase()}
                  </div>
                </div>

                {/* Actions Panel */}
                <div className="flex flex-col gap-6 w-full max-w-sm">
                    <div className="bg-white p-6 border-4 border-black shadow-comic relative">
                         {/* Speech Bubble Triangle */}
                        <div className="absolute top-10 -left-4 w-0 h-0 border-t-[10px] border-t-transparent border-r-[16px] border-r-black border-b-[10px] border-b-transparent md:block hidden"></div>
                        <div className="absolute top-10 -left-[11px] w-0 h-0 border-t-[7px] border-t-transparent border-r-[13px] border-r-white border-b-[7px] border-b-transparent md:block hidden z-10"></div>
                        
                        <h3 className="font-comic text-3xl mb-2">SUCCESS!</h3>
                        <p className="font-bold text-gray-700 mb-6 leading-relaxed">
                            The transformation is complete. Your new identity is ready for the streets.
                        </p>
                        
                        <div className="flex flex-col gap-4">
                            <a href={resultImage || '#'} download={`hero-mask-${Date.now()}.png`} className="contents">
                                <Button variant="primary" fullWidth className="text-xl">
                                    <Download size={24} className="mr-2" /> SAVE IMAGE
                                </Button>
                            </a>
                            
                            <Button variant="secondary" onClick={handleShare} fullWidth className="text-xl">
                                <Share2 size={24} className="mr-2" /> SHARE IDENTITY
                            </Button>

                            <Button variant="secondary" onClick={retryGeneration} fullWidth>
                                TRY ANOTHER
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        );

      case AppState.ERROR:
        return (
          <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center animate-fadeIn">
              <div className="bg-white border-4 border-black shadow-comic p-10 max-w-md relative">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-comic-red p-4 border-4 border-black rounded-full">
                    <AlertCircle className="text-white" size={48} />
                  </div>
                  
                  <h2 className="font-comic text-5xl mt-6 mb-4 text-comic-red">FAILURE!</h2>
                  <p className="font-bold text-xl mb-8">{error}</p>
                  
                  <div className="flex gap-4 justify-center">
                      <Button variant="secondary" onClick={resetApp}>
                          RESET
                      </Button>
                      <Button variant="primary" onClick={retryGeneration}>
                          RETRY
                      </Button>
                  </div>
              </div>
          </div>
        );
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden text-black">
      <BackgroundCarousel />
      
      {/* Main Content Area - Transparent background to show carousel */}
      <div className="relative z-10 min-h-screen flex flex-col bg-transparent">
        {renderContent()}
        
        <footer className="mt-auto p-6 text-center">
             <span className="bg-white px-3 py-1 border-2 border-black font-bold text-xs tracking-widest shadow-[2px_2px_0_rgba(0,0,0,1)]">
                POWERED BY GEMINI 2.5 FLASH
             </span>
        </footer>
      </div>
    </div>
  );
};

export default App;