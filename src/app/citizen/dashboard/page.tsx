
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { QrCode, TrendingUp, History, MapPin, LogOut } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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
              <h3 className="text-4xl font-black">1,250</h3>
            </div>
            <div className="bg-white text-primary p-3 rounded-2xl shadow-xl">
              <TrendingUp className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>
      </header>

      <main className="p-6 space-y-6 -mt-4">
        <section className="space-y-3">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <QrCode className="h-5 w-5 text-primary" /> Your QR Identity
          </h3>
          <Card className="border-none shadow-md overflow-hidden bg-white">
            <CardContent className="p-8 flex flex-col items-center gap-4">
              <div className="bg-secondary p-4 rounded-3xl border-4 border-primary/10">
                <div className="w-48 h-48 bg-white flex items-center justify-center relative">
                   {/* In a real app, generate a dynamic QR code component */}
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

        <section className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-lg">Your Area Status</h3>
            <Badge className="bg-green-500 hover:bg-green-600">Green City</Badge>
          </div>
          <Card className="border-none shadow-md">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <MapPin className="text-green-600 h-5 w-5" />
              </div>
              <div>
                <p className="font-bold">Anna Nagar, Madurai</p>
                <p className="text-xs text-muted-foreground">Maintained Cleanliness Score: 94/100</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-lg">Recent Transactions</h3>
            <Link href="#" className="text-primary text-sm font-medium">See all</Link>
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
        <NavItem icon={<TrendingUp />} label="Stats" active />
        <NavItem icon={<History />} label="History" />
        <NavItem icon={<MapPin />} label="Maps" />
      </nav>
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
