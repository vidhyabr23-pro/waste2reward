
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { WASTE_TYPES, WASTE_REWARD_POINTS } from '@/app/lib/constants';
import { Scan, Calculator, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function WasteCollectionPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState('');
  const [wasteType, setWasteType] = useState<string>('ORGANIC');
  const [weight, setWeight] = useState<string>('');
  
  const handleScan = () => {
    // Mocking QR scan
    setUserId('ECO-7762-RK (Ramesh Kumar)');
    setStep(2);
    toast({ title: "User Identified", description: "Ramesh Kumar - Anna Nagar Zone" });
  };

  const calculatePoints = () => {
    const w = parseFloat(weight);
    if (isNaN(w)) return 0;
    const factor = WASTE_REWARD_POINTS[wasteType as keyof typeof WASTE_REWARD_POINTS] || 0;
    return (w * factor).toFixed(0);
  };

  const handleSubmit = () => {
    toast({ 
      title: "Points Awarded!", 
      description: `${calculatePoints()} points added to Ramesh Kumar's account.`,
    });
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-secondary/20 p-6 flex items-center justify-center">
      <Card className="w-full max-w-lg shadow-xl border-none">
        <CardHeader className="flex flex-row items-center gap-4 border-b">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <CardTitle>Waste Collection</CardTitle>
            <CardDescription>Step {step} of 3</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          {step === 1 && (
            <div className="space-y-6 flex flex-col items-center">
              <div className="w-48 h-48 bg-secondary rounded-3xl flex items-center justify-center border-2 border-dashed border-primary animate-pulse">
                <Scan className="h-16 w-16 text-primary/50" />
              </div>
              <div className="text-center">
                <h4 className="font-bold text-lg">Scan Citizen QR Code</h4>
                <p className="text-sm text-muted-foreground">Align the unique QR code from citizen app within the camera frame.</p>
              </div>
              <Button onClick={handleScan} className="w-full h-12 text-lg">
                <Scan className="mr-2 h-5 w-5" /> Start Scanner
              </Button>
              <div className="w-full flex items-center gap-2">
                <div className="h-px bg-border flex-1" />
                <span className="text-xs text-muted-foreground uppercase">Or Manual Entry</span>
                <div className="h-px bg-border flex-1" />
              </div>
              <Input placeholder="Enter Citizen ID Manually" className="text-center" />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in slide-in-from-bottom-4">
              <div className="p-4 bg-primary/10 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-xs text-primary font-bold uppercase">Citizen</p>
                  <p className="font-bold">{userId}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setStep(1)} className="text-primary h-8">Change</Button>
              </div>

              <div className="space-y-4">
                <Label>Waste Category</Label>
                <RadioGroup defaultValue="ORGANIC" onValueChange={setWasteType} className="grid grid-cols-2 gap-2">
                  {WASTE_TYPES.map(type => (
                    <div key={type.id}>
                      <RadioGroupItem value={type.id} id={type.id} className="peer sr-only" />
                      <Label
                        htmlFor={type.id}
                        className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-white p-3 hover:bg-secondary/20 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer text-center"
                      >
                        <span className="text-xs font-bold">{type.label}</span>
                        <span className="text-[10px] text-muted-foreground">{type.points} pts/kg</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight">Weight (in kg)</Label>
                <div className="relative">
                  <Input 
                    id="weight" 
                    type="number" 
                    placeholder="0.00" 
                    className="pl-12 text-2xl h-14" 
                    value={weight}
                    onChange={e => setWeight(e.target.value)}
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">KG</div>
                </div>
              </div>

              <Card className="bg-secondary/40 border-none">
                <CardContent className="p-4 flex justify-between items-center">
                   <div className="flex items-center gap-2">
                     <Calculator className="h-5 w-5 text-primary" />
                     <span className="font-medium">Total Rewards</span>
                   </div>
                   <span className="text-2xl font-black text-primary">{calculatePoints()} Points</span>
                </CardContent>
              </Card>

              <Button className="w-full h-12 text-lg" onClick={handleSubmit} disabled={!weight}>
                Confirm & Award Points
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8 flex flex-col items-center py-8 animate-in zoom-in-95">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="h-12 w-12 text-green-600" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold">Points Awarded!</h3>
                <p className="text-muted-foreground">Transaction ID: TXN-88219-ECO</p>
              </div>
              <div className="w-full space-y-3 pt-4">
                <Button className="w-full" onClick={() => setStep(1)}>Next Collection</Button>
                <Button variant="outline" className="w-full" onClick={() => router.push('/officer/dashboard')}>Go to Dashboard</Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
