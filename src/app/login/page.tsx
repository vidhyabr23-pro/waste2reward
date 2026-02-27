
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [mobile, setMobile] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);

  const handleSendOtp = () => {
    if (!mobile) return;
    setIsOtpSent(true);
    toast({ title: "OTP Sent", description: "Check your messages for the verification code." });
  };

  const handleLogin = () => {
    // Demo redirection logic
    if (mobile === 'officer') {
      router.push('/officer/dashboard');
    } else {
      router.push('/citizen/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-6">
      <Card className="w-full max-w-md shadow-xl border-none">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4">
            <Leaf className="text-white h-7 w-7" />
          </div>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>Enter your mobile number to access EcoReward Hub</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!isOtpSent ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input 
                  id="mobile" 
                  placeholder="+91 9876543210" 
                  value={mobile} 
                  onChange={e => setMobile(e.target.value)}
                />
              </div>
              <Button className="w-full" onClick={handleSendOtp} disabled={!mobile}>
                Send OTP <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-4">
                Type 'officer' to login as an Officer for demo purposes.
              </p>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in">
              <div className="space-y-2">
                <Label htmlFor="otp">Enter OTP</Label>
                <Input 
                  id="otp" 
                  placeholder="6-digit code" 
                  className="text-center text-2xl tracking-widest"
                />
              </div>
              <Button className="w-full" onClick={handleLogin}>Login</Button>
              <Button variant="ghost" className="w-full" onClick={() => setIsOtpSent(false)}>Edit Mobile Number</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
