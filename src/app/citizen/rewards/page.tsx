
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Gift, ShoppingBag, Droplets, Bus, Sprout, Sun, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { REWARD_ITEMS } from '@/app/lib/constants';
import { useToast } from '@/hooks/use-toast';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogTrigger 
} from "@/components/ui/dialog";

export default function RewardsMarketplace() {
  const { toast } = useToast();
  const [points, setPoints] = useState(1250);
  const [selectedReward, setSelectedReward] = useState<typeof REWARD_ITEMS[0] | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleRedeem = (reward: typeof REWARD_ITEMS[0]) => {
    if (points < reward.points) {
      toast({
        variant: "destructive",
        title: "Insufficient Points",
        description: `You need ${reward.points - points} more points to redeem this.`
      });
      return;
    }
    
    // Process redemption
    setPoints(prev => prev - reward.points);
    setIsSuccess(true);
  };

  return (
    <div className="min-h-screen bg-secondary/5 pb-24">
      <header className="bg-primary p-6 text-white sticky top-0 z-20 shadow-md">
        <div className="flex items-center gap-4 mb-4">
          <Button variant="ghost" size="icon" asChild className="text-white hover:bg-white/20 rounded-full">
            <Link href="/citizen/dashboard"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-xl font-bold">Rewards Hub</h1>
        </div>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-xs uppercase opacity-80">Available Balance</p>
            <h3 className="text-3xl font-black">{points.toLocaleString()} pts</h3>
          </div>
          <Gift className="h-10 w-10 opacity-30" />
        </div>
      </header>

      <main className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-lg flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-primary" /> Active Offers
          </h2>
          <Badge variant="outline" className="bg-white border-primary/20 text-primary">Local Partners</Badge>
        </div>

        <div className="grid gap-4">
          {REWARD_ITEMS.map((item) => (
            <Card key={item.id} className="border-none shadow-sm overflow-hidden bg-white hover:shadow-md transition-all">
              <CardContent className="p-4 flex gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  {getRewardIcon(item.icon)}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-sm">{item.title}</h4>
                    <Badge variant="secondary" className="text-[10px] bg-secondary/50">{item.category}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{item.description}</p>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-sm font-black text-primary">{item.points} pts</span>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          size="sm" 
                          variant={points >= item.points ? "default" : "outline"}
                          className="h-8 text-xs"
                          onClick={() => {
                            setSelectedReward(item);
                            setIsSuccess(false);
                          }}
                        >
                          Redeem
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        {!isSuccess ? (
                          <>
                            <DialogHeader>
                              <DialogTitle>Confirm Redemption</DialogTitle>
                              <DialogDescription>
                                Are you sure you want to redeem {item.points} points for "{item.title}"?
                              </DialogDescription>
                            </DialogHeader>
                            <div className="py-6 flex flex-col items-center gap-3">
                               <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                                 {getRewardIcon(item.icon, "h-10 w-10 text-primary")}
                               </div>
                               <p className="text-center text-sm font-medium">{item.description}</p>
                            </div>
                            <DialogFooter className="flex-row gap-2">
                              <Button variant="outline" className="flex-1" onClick={() => setSelectedReward(null)}>Cancel</Button>
                              <Button className="flex-1" onClick={() => handleRedeem(item)}>Confirm</Button>
                            </DialogFooter>
                          </>
                        ) : (
                          <div className="py-8 flex flex-col items-center text-center gap-4 animate-in zoom-in-95">
                            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                              <CheckCircle2 className="h-10 w-10 text-green-600" />
                            </div>
                            <div className="space-y-2">
                              <h3 className="text-xl font-bold">Redemption Successful!</h3>
                              <p className="text-sm text-muted-foreground">
                                Your voucher for {item.title} has been sent to your registered mobile number via SMS.
                              </p>
                            </div>
                            <Button className="w-full" asChild>
                               <Link href="/citizen/dashboard">Return to Dashboard</Link>
                            </Button>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}

function getRewardIcon(icon: string, className = "h-8 w-8 text-primary") {
  switch (icon) {
    case 'droplets': return <Droplets className={className} />;
    case 'bus': return <Bus className={className} />;
    case 'sprout': return <Sprout className={className} />;
    case 'sun': return <Sun className={className} />;
    default: return <Gift className={className} />;
  }
}
