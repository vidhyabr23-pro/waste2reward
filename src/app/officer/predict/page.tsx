
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MADURAI_AREAS } from '@/app/lib/constants';
import { BrainCircuit, Sparkles, MapPin, Calendar, Clock, Loader2, ArrowRight } from 'lucide-react';
import { optimizeWasteCollection, WasteCollectionOptimizationOutput } from '@/ai/flows/waste-collection-optimization';
import { Badge } from '@/components/ui/badge';

export default function PredictionToolPage() {
  const [loading, setLoading] = useState(false);
  const [selectedArea, setSelectedArea] = useState('');
  const [prediction, setPrediction] = useState<WasteCollectionOptimizationOutput | null>(null);

  const generatePredictions = async () => {
    if (!selectedArea) return;
    setLoading(true);
    try {
      // Calling the Genkit AI flow
      const result = await optimizeWasteCollection({
        areaName: selectedArea,
        currentCleanlinessStatus: 'Yellow', // Simulated current state
        forecastedWasteAccumulation: "Significant increase expected due to upcoming local festival in Madurai (Chithirai Festival). High organic and plastic waste predicted in temple surroundings.",
        currentCollectionSchedule: "Twice daily: 8:00 AM and 4:00 PM",
        currentRouteInformation: "Fixed routes covering main roads, narrow lanes serviced by small tricycles."
      });
      setPrediction(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <header className="flex items-center gap-2">
        <div className="p-2 bg-accent/10 rounded-lg">
          <BrainCircuit className="h-6 w-6 text-accent" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">AI Prediction Tool</h1>
          <p className="text-sm text-muted-foreground">Forecast accumulation & optimize schedules</p>
        </div>
      </header>

      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle className="text-sm">Analysis Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">Target Area</label>
            <Select onValueChange={setSelectedArea}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Madurai Zone/Area" />
              </SelectTrigger>
              <SelectContent>
                {MADURAI_AREAS.map(area => (
                  <SelectItem key={area} value={area}>{area}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button 
            className="w-full bg-accent hover:bg-accent/90" 
            onClick={generatePredictions}
            disabled={loading || !selectedArea}
          >
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            {loading ? 'Processing Models...' : 'Generate AI Strategy'}
          </Button>
        </CardContent>
      </Card>

      {prediction && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-6">
          <div className="flex items-center gap-2 px-2">
            <Badge className="bg-accent text-white border-none">AI Insight</Badge>
            <span className="text-xs text-muted-foreground">Updated for {selectedArea}</span>
          </div>

          <Card className="border-none shadow-lg bg-white overflow-hidden">
            <CardHeader className="bg-secondary/20">
              <CardTitle className="text-lg">Optimized Schedule</CardTitle>
              <CardDescription>Recommended collection adjustments</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-3">
              {prediction.optimizedScheduleRecommendations.map((rec, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="mt-1 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <Clock className="h-3 w-3 text-accent" />
                  </div>
                  <p className="text-sm">{rec}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white overflow-hidden">
            <CardHeader className="bg-primary/10">
              <CardTitle className="text-lg">Route Optimization</CardTitle>
              <CardDescription>Logistics & route strategy</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-3">
              {prediction.routeOptimizationRecommendations.map((rec, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-3 w-3 text-primary" />
                  </div>
                  <p className="text-sm">{rec}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-accent/5">
            <CardHeader>
              <CardTitle className="text-sm">Strategic Rationale</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm italic text-muted-foreground leading-relaxed">
                "{prediction.rationale}"
              </p>
            </CardContent>
          </Card>

          <Button variant="outline" className="w-full border-accent text-accent" onClick={() => window.print()}>
            Export Strategy Report
          </Button>
        </div>
      )}

      {!prediction && !loading && (
        <div className="flex flex-col items-center justify-center py-12 text-center opacity-30">
          <BrainCircuit className="h-16 w-16 mb-4" />
          <p className="max-w-xs text-sm">Select an area and click 'Generate' to see AI-powered waste collection strategies.</p>
        </div>
      )}
    </div>
  );
}
