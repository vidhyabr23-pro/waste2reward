
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MADURAI_AREAS } from '@/app/lib/constants';
import { Leaf, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    address: '',
    area: '',
    otp: '',
  });

  const handleNext = () => {
    if (step === 1 && (!formData.name || !formData.mobile)) {
      toast({ title: "Validation Error", description: "Please fill name and mobile number.", variant: "destructive" });
      return;
    }
    if (step === 2 && (!formData.address || !formData.area)) {
      toast({ title: "Validation Error", description: "Please provide address and area.", variant: "destructive" });
      return;
    }
    setStep(prev => prev + 1);
  };

  const handleRegister = () => {
    // In a real app, verify OTP here.
    toast({ title: "Success", description: "Registration successful! Welcome to EcoReward Hub." });
    router.push('/citizen/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-6">
      <Card className="w-full max-w-md shadow-xl border-none">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4">
            <Leaf className="text-white h-7 w-7" />
          </div>
          <CardTitle className="text-2xl">Create Your Account</CardTitle>
          <CardDescription>Join Madurai's green initiative today.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input id="mobile" placeholder="+91 9876543210" value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value})} />
              </div>
              <Button className="w-full mt-4" onClick={handleNext}>
                Next <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <div className="space-y-2">
                <Label htmlFor="area">Select Your Area</Label>
                <Select onValueChange={v => setFormData({...formData, area: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose an area in Madurai" />
                  </SelectTrigger>
                  <SelectContent>
                    {MADURAI_AREAS.map(area => (
                      <SelectItem key={area} value={area}>{area}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Full Address</Label>
                <Input id="address" placeholder="Door No, Street Name" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                <Button className="flex-1" onClick={handleNext}>Next <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <div className="text-center p-4 bg-secondary rounded-lg mb-4">
                <p className="text-sm text-muted-foreground">OTP sent to {formData.mobile}</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="otp">Verification Code</Label>
                <Input id="otp" placeholder="123456" maxLength={6} className="text-center text-2xl tracking-widest" value={formData.otp} onChange={e => setFormData({...formData, otp: e.target.value})} />
              </div>
              <Button className="w-full mt-4" onClick={handleRegister}>Verify & Register</Button>
              <Button variant="link" className="w-full text-xs" onClick={() => setStep(1)}>Change details</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
