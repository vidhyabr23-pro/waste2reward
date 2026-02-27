"use client";

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Camera, RefreshCcw, ArrowLeft, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import { smartSort, SmartSortOutput } from '@/ai/flows/smart-sort';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export default function SmartSortPage() {
  const router = useRouter();
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [result, setResult] = useState<SmartSortOutput | null>(null);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions to use Smart Sort.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0);
      const dataUri = canvas.toDataURL('image/jpeg');
      setCapturedImage(dataUri);
      analyzeImage(dataUri);
    }
  };

  const analyzeImage = async (dataUri: string) => {
    setIsAnalyzing(true);
    try {
      const prediction = await smartSort({ photoDataUri: dataUri });
      setResult(prediction);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Could not identify the waste. Please try again with a clearer photo.',
      });
      setCapturedImage(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setCapturedImage(null);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-secondary/10 p-6 flex flex-col gap-6">
      <header className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-xl font-bold">AI Smart Sort</h1>
          <p className="text-xs text-muted-foreground">Scan your waste for instant guidance</p>
        </div>
      </header>

      {!capturedImage ? (
        <div className="flex-1 flex flex-col gap-6">
          <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-black shadow-2xl border-4 border-white/20">
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            {hasCameraPermission === false && (
              <div className="absolute inset-0 flex items-center justify-center p-6 bg-black/80">
                <Alert variant="destructive" className="bg-white">
                  <AlertTitle>Camera Access Required</AlertTitle>
                  <AlertDescription>
                    We need camera access to identify your waste. Please check your browser settings.
                  </AlertDescription>
                </Alert>
              </div>
            )}
            <div className="absolute inset-0 pointer-events-none border-[2rem] border-black/10">
              <div className="w-full h-full border-2 border-dashed border-white/50 rounded-2xl" />
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-4">
            <Button 
              size="lg" 
              className="w-20 h-20 rounded-full shadow-xl bg-primary hover:bg-primary/90 p-0" 
              onClick={capturePhoto}
              disabled={hasCameraPermission === false}
            >
              <Camera className="h-10 w-10 text-white" />
            </Button>
            <p className="text-sm font-medium text-muted-foreground">Point camera at waste item</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 space-y-6">
          <Card className="overflow-hidden border-none shadow-xl bg-white">
            <div className="relative aspect-video">
              <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
              {isAnalyzing && (
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-white">
                  <Loader2 className="h-10 w-10 animate-spin mb-2" />
                  <p className="font-bold animate-pulse">Analyzing with AI...</p>
                </div>
              )}
            </div>
            
            {result && (
              <CardContent className="p-6 space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold">{result.itemName}</h2>
                    <Badge variant="secondary" className="mt-1 bg-primary/10 text-primary border-none">
                      {result.category} Waste
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Est. Value</p>
                    <p className="text-2xl font-black text-primary">+{result.estimatedPoints} pts</p>
                  </div>
                </div>

                <div className="space-y-2 p-4 bg-secondary/30 rounded-2xl border border-secondary">
                  <p className="text-sm font-bold flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-accent" /> How to dispose:
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {result.instructions}
                  </p>
                </div>

                <div className="space-y-4 pt-4">
                  <Button className="w-full h-12 text-lg" onClick={() => router.push('/citizen/dashboard')}>
                    <CheckCircle2 className="mr-2 h-5 w-5" /> Got it!
                  </Button>
                  <Button variant="outline" className="w-full h-12" onClick={reset}>
                    <RefreshCcw className="mr-2 h-4 w-4" /> Rescan Item
                  </Button>
                </div>
              </CardContent>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
