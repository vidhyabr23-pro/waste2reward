
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { QrCode, TrendingUp, History, MapPin, LogOut, Sparkles, Camera, Gift, Leaf, Recycle, Wine, FileText, Cpu } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Pie, PieChart, Cell, ResponsiveContainer } from 'recharts';

const CHART_DATA = [
  { name: 'Organic', value: 45, color: 'hsl(var(--primary))' },
  { name: 'Plastic', value: 25, color: 'hsl(var(--accent))' },
  { name: 'Paper', value: 15, color: 'hsl(var(--chart-3))' },
  { name: 'Others', value: 15, color: 'hsl(var(--chart-4))' },
];

const CHART_CONFIG = {
  value: { label: 'Percentage' },
  Organic: { label: 'Organic', color: 'hsl(var(--primary))' },
  Plastic: { label: 'Plastic', color: 'hsl(var(--accent))' },
  Paper: { label: 'Paper', color: 'hsl(var(--chart-3))' },
  Others: { label: 'Others', color: 'hsl(var(--chart-4))' },
};

export default function CitizenDashboard() {
  const userAvatar = PlaceHolderImages.find(img => img.id === 'avatar-user');

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-primary p-6 text-white rounded-b-[2rem] shadow-lg">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-white/50 overflow-hidden relative bg-white">
              <Image 
                src={userAvatar?.imageUrl || ''} 
                alt="Profile" 
                fill 
                className="object-cover"
                data-ai-hint="person portrait"
              />
            </div>
            <div>
              <p className="text-sm opacity-80">Welcome back,</p>
              <h2 className="text-xl font-bold">Ramesh Kumar</h2>
            </div>
          </div>
          <Button variant="ghost" size="icon" asChild className="text-white hover:bg-white/20">
            <Link href="/"><LogOut className="h-5 w-5" /></Link>
          </Button>
        </div>
        
        <Card className="bg-white/10 border-none text-white backdrop-blur-sm">
          <CardContent className="p-4 flex justify-between items-center">
            <div>
              <p className="text-xs uppercase tracking-wider opacity-70">Total Reward Points</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-4xl font-black">1,250</h3>
                <span className="text-xs opacity-80">Available</span>
              </div>
            </div>
            <Button size="sm" variant="secondary" asChild className="rounded-full h-10 px-6 font-bold bg-white text-primary hover:bg-white/90">
              <Link href="/citizen/rewards">
                <Gift className="mr-2 h-4 w-4" /> Redeem
              </Link>
            </Button>
          </CardContent>
        </Card>
      </header>

      <main className="p-6 space-y-6 -mt-4">
        {/* AI Quick Action */}
        <Card className="bg-accent text-white border-none shadow-lg overflow-hidden relative">
          <CardContent className="p-5 flex items-center justify-between z-10 relative">
            <div className="space-y-1">
              <h4 className="font-black text-lg leading-tight">Smart Sort AI</h4>
              <p className="text-[10px] opacity-90 max-w-[180px]">Scan waste with camera to see category & rewards</p>
              <Button size="sm" variant="secondary" asChild className="mt-2 h-8 text-xs font-bold bg-white text-accent">
                <Link href="/citizen/smart-sort">
                  <Camera className="mr-1 h-3 w-3" /> Start Scanning
                </Link>
              </Button>
            </div>
            <div className="opacity-20">
               <Sparkles className="h-16 w-16" />
            </div>
          </CardContent>
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <Sparkles className="h-24 w-24" />
          </div>
        </Card>

        {/* Environmental Impact Chart */}
        <section className="space-y-3">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" /> Your Green Impact
          </h3>
          <Card className="border-none shadow-md overflow-hidden bg-white">
            <CardContent className="p-4">
              <div className="flex gap-4">
                <div className="w-1/2 aspect-square">
                  <ChartContainer config={CHART_CONFIG} className="h-full w-full">
                    <PieChart>
                      <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                      <Pie
                        data={CHART_DATA}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={40}
                        outerRadius={60}
                        paddingAngle={5}
                      >
                        {CHART_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ChartContainer>
                </div>
                <div className="w-1/2 flex flex-col justify-center gap-2">
                  <ImpactStat label="Plastic Diverted" value="12.5kg" icon={<Recycle className="h-3 w-3 text-accent" />} />
                  <ImpactStat label="Organic Composted" value="48.0kg" icon={<Leaf className="h-3 w-3 text-primary" />} />
                  <ImpactStat label="Paper Recycled" value="8.2kg" icon={<FileText className="h-3 w-3 text-orange-500" />} />
                </div>
              </div>
              <p className="text-[10px] text-center text-muted-foreground mt-4 italic">
                You've prevented approximately 42kg of CO2 emissions this month!
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-3">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <QrCode className="h-5 w-5 text-primary" /> Your QR Identity
          </h3>
          <Card className="border-none shadow-md overflow-hidden bg-white">
            <CardContent className="p-8 flex flex-col items-center gap-4">
              <div className="bg-secondary p-4 rounded-3xl border-4 border-primary/10">
                <div className="w-48 h-48 bg-white flex items-center justify-center relative">
                   <Image 
                     src="https://placehold.co/200x200/png?text=ECO-7762-QR" 
                     alt="User QR Code" 
                     width={200} 
                     height={200}
                     className="rounded-lg"
                   />
                </div>
              </div>
              <p className="text-sm text-center text-muted-foreground">
                Show this QR to the officer during waste collection to earn rewards.
              </p>
              <Badge variant="outline" className="px-4 py-1 border-primary/30 text-primary">ID: ECO-7762-RK</Badge>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-3 pb-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-lg">Recent Transactions</h3>
            <Link href="/citizen/history" className="text-primary text-sm font-medium">See all</Link>
          </div>
          <div className="space-y-2">
            <TransactionItem type="Plastic Waste" date="Today, 09:30 AM" points={+50} />
            <TransactionItem type="Organic Waste" date="Yesterday, 10:15 AM" points={+15} />
            <TransactionItem type="E-Waste" date="12 Oct, 2024" points={+200} />
          </div>
        </section>
      </main>

      {/* Mobile Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-4 shadow-2xl z-50">
        <Link href="/citizen/dashboard"><NavItem icon={<TrendingUp />} label="Stats" active /></Link>
        <Link href="/citizen/history"><NavItem icon={<History />} label="History" /></Link>
        <Link href="/citizen/rewards"><NavItem icon={<Gift />} label="Redeem" /></Link>
      </nav>
    </div>
  );
}

function ImpactStat({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <div className="p-1 rounded-md bg-secondary/30">{icon}</div>
      <div>
        <p className="text-[10px] text-muted-foreground leading-none">{label}</p>
        <p className="text-xs font-bold">{value}</p>
      </div>
    </div>
  );
}

function TransactionItem({ type, date, points }: { type: string, date: string, points: number }) {
  return (
    <div className="flex justify-between items-center p-4 bg-white rounded-2xl shadow-sm border border-secondary/50">
      <div>
        <p className="font-semibold">{type}</p>
        <p className="text-xs text-muted-foreground">{date}</p>
      </div>
      <p className="font-bold text-primary">{points > 0 ? `+${points}` : points} pts</p>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-1 ${active ? 'text-primary' : 'text-muted-foreground'}`}>
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </div>
  );
}
