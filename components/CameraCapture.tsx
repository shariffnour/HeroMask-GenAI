import React, { useRef, useEffect, useState } from 'react';
import { Camera, RefreshCw, AlertTriangle } from 'lucide-react';
import { Button } from './Button';

interface CameraCaptureProps {
  onCapture: (imageSrc: string) => void;
}

export const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string>('');

  const startCamera = async () => {
    try {
      setError('');
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError('Access to camera was denied or not available.');
      console.error(err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Match canvas size to video resolution
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const context = canvas.getContext('2d');
      if (context) {
        // Flip horizontally for a mirror effect if using front camera
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageSrc = canvas.toDataURL('image/jpeg', 0.9);
        onCapture(imageSrc);
      }
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto space-y-4">
      {/* Comic Panel Frame */}
      <div className="relative w-full aspect-[3/4] bg-comic-black border-4 border-black shadow-comic p-2 transform -rotate-1">
        <div className="relative w-full h-full overflow-hidden bg-gray-900 border-2 border-black">
            {error ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-comic-red text-center p-4 bg-comic-paper">
                <AlertTriangle size={48} className="mb-2" />
                <p className="font-comic text-xl">{error}</p>
            </div>
            ) : (
            <video 
                ref={videoRef}
                autoPlay 
                playsInline 
                muted 
                className="absolute inset-0 w-full h-full object-cover transform -scale-x-100"
            />
            )}
            
            {/* Grid overlay for framing */}
            {!error && (
            <div className="absolute inset-0 pointer-events-none opacity-50">
                <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-comic-yellow"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-comic-yellow"></div>
                
                {/* Face guide circle - dashed comic style */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-64 border-4 border-dashed border-white/70 rounded-[50%]"></div>
            </div>
            )}
        </div>
        
        {/* Decorative "REC" indicator */}
        <div className="absolute top-4 left-4 bg-red-600 px-2 py-0.5 text-white font-bold text-xs border border-black z-10 animate-pulse">
            REC
        </div>
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <div className="flex gap-4 w-full px-2">
        <Button 
            variant="secondary"
            onClick={() => { stopCamera(); startCamera(); }}
            className="flex-1"
        >
            <RefreshCw size={20} /> 
        </Button>
        
        <Button 
            variant="primary"
            onClick={handleCapture}
            disabled={!!error}
            className="flex-[2] text-2xl"
        >
            SNAP!
        </Button>
      </div>
    </div>
  );
};