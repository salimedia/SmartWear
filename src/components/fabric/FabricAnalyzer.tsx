import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../base/Button';
import { LoadingSpinner } from '../base/LoadingSpinner';
import type { FabricAnalysis, ScanMode } from '../../types';
import { analyzeFabric } from '../../lib/api';

interface FabricAnalyzerProps {
  onAnalysisComplete: (analysis: FabricAnalysis, imageData: string) => void;
}

export function FabricAnalyzer({ onAnalysisComplete }: FabricAnalyzerProps) {
  const { t } = useTranslation();
  const [scanMode, setScanMode] = useState<ScanMode | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      // Cleanup: stop camera stream when component unmounts
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      const constraints = {
        video: {
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      };
      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setScanMode('camera');
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please check permissions.');
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      if (context) {
        context.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        setCapturedImage(imageData);

        // Stop camera stream
        if (stream) {
          stream.getTracks().forEach((track) => track.stop());
          setStream(null);
        }
      }
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCapturedImage(reader.result as string);
        setScanMode('gallery');
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!capturedImage) return;

    setAnalyzing(true);
    try {
      // Extract base64 data without prefix
      const base64Data = capturedImage.split(',')[1];

      const analysis = await analyzeFabric(base64Data);
      onAnalysisComplete(analysis, capturedImage);
    } catch (error) {
      console.error('Error analyzing fabric:', error);
      alert('Failed to analyze fabric. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const retake = () => {
    setCapturedImage(null);
    if (scanMode === 'camera') {
      startCamera();
    }
  };

  if (analyzing) {
    return (
      <div className="flex flex-col items-center justify-center h-screen p-6">
        <LoadingSpinner size="lg" />
        <p className="mt-4 text-lg text-gray-600">{t('scan.analyzing')}</p>
      </div>
    );
  }

  if (capturedImage) {
    return (
      <div className="flex flex-col h-screen p-4">
        <div className="flex-1 flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden">
          <img src={capturedImage} alt="Captured fabric" className="max-w-full max-h-full object-contain" />
        </div>
        <div className="flex gap-3 mt-4 pb-20">
          <Button variant="outline" onClick={retake} className="flex-1">
            {t('scan.retake')}
          </Button>
          <Button onClick={analyzeImage} className="flex-1">
            {t('analysis.analyze', 'Analyze')}
          </Button>
        </div>
      </div>
    );
  }

  if (scanMode === 'camera' && stream) {
    return (
      <div className="flex flex-col h-screen">
        <div className="flex-1 relative bg-black">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
          <canvas ref={canvasRef} className="hidden" />
        </div>
        <div className="p-4 bg-white pb-20">
          <Button onClick={capturePhoto} className="w-full">
            {t('scan.capture')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 pb-24">
      <h2 className="text-2xl font-bold mb-8 text-center">{t('scan.selectMode')}</h2>
      <div className="w-full max-w-sm space-y-4">
        <Button onClick={startCamera} className="w-full flex items-center justify-center gap-3">
          <span className="text-2xl">📷</span>
          {t('scan.camera')}
        </Button>
        <Button
          onClick={() => fileInputRef.current?.click()}
          variant="outline"
          className="w-full flex items-center justify-center gap-3"
        >
          <span className="text-2xl">🖼️</span>
          {t('scan.gallery')}
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </div>
  );
}
