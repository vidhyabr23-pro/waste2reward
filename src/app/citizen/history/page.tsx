"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Search, Filter, History, Leaf, Recycle, FileText, Wine, Cpu, Syringe } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { WASTE_TYPES } from '@/app/lib/constants';

const MOCK_TRANSACTIONS = [
  { id: '1', type: 'PLASTIC', label: 'Plastic Bottles', date: 'Oct 24, 2024', weight: '2.5kg', points: 25 },
  { id: '2', type: 'ORGANIC', label: 'Kitchen Waste', date: 'Oct 22, 2024', weight: '1.2kg', points: 6 },
  { id: '3', type: 'PAPER', label: 'Old Newspapers', date: 'Oct 20, 2024', weight: '5.0kg', points: 40 },
  { id: '4', type: 'E_WASTE', label: 'Dead Batteries', date: 'Oct 15, 2024', weight: '0.4kg', points: 8 },
  { id: '5', type: 'GLASS', label: 'Glass Jars', date: 'Oct 12, 2024', weight: '1.5kg', points: 18 },
  { id: '6', type: 'PLASTIC', label: 'Milk Packets', date: 'Oct 10, 2024', weight: '0.8kg', points: 8 },
  { id: '7', type: 'ORGANIC', label: 'Garden Waste', date: 'Oct 05, 2024', weight: '4.2kg', points: 21 },
];

export default function CitizenHistoryPage() {
  return (
    <div className="min-h-screen bg-secondary/5 pb-24">
      <header className="bg-white p-6 border-b flex items-center gap-4 sticky top-0 z-10">
        <Button variant="ghost" size="icon" asChild className="rounded-full">
          <Link href="/citizen/dashboard"><ArrowLeft className="h-5 w-5" /></Link>
        </Button>
        <h1 className="text-xl font-bold">Points History</h1>
      </header>

      <main className="p-6 space-y-6">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9 bg-white border-none shadow-sm" placeholder="Search transactions..." />
          </div>
          <Button variant="outline" size="icon" className="bg-white shadow-sm border-none">
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-muted-foreground text-sm uppercase tracking-wider">All Activities</h3>
            <Badge variant="outline" className="bg-white">Last 30 Days</Badge>
          </div>

          <div className="space-y-3">
            {MOCK_TRANSACTIONS.map(tx => (
              <Card key={tx.id} className="border-none shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${getIconBg(tx.type)}`}>
                    {getIcon(tx.type)}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm">{tx.label}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-muted-foreground">{tx.date}</span>
                      <span className="text-[10px] font-medium text-primary bg-primary/5 px-1.5 rounded-full">{tx.weight}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-primary">+{tx.points}</p>
                    <p className="text-[8px] uppercase font-bold text-muted-foreground">Points</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Button variant="ghost" className="w-full text-muted-foreground text-sm">
          Load older transactions
        </Button>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-4 shadow-2xl z-50">
        <Link href="/citizen/dashboard"><NavItem icon={<TrendingUp />} label="Stats" /></Link>
        <Link href="/citizen/history"><NavItem icon={<History />} label="History" active /></Link>
        <Link href="/citizen/dashboard"><NavItem icon={<MapPin />} label="Maps" /></Link>
      </nav>
    </div>
  );
}

function getIcon(type: string) {
  const props = { className: "h-6 w-6" };
  switch (type) {
    case 'ORGANIC': return <Leaf {...props} className="h-6 w-6 text-green-600" />;
    case 'PLASTIC': return <Recycle {...props} className="h-6 w-6 text-blue-600" />;
    case 'PAPER': return <FileText {...props} className="h-6 w-6 text-orange-600" />;
    case 'GLASS': return <Wine {...props} className="h-6 w-6 text-purple-600" />;
    case 'E_WASTE': return <Cpu {...props} className="h-6 w-6 text-red-600" />;
    case 'MEDICAL': return <Syringe {...props} className="h-6 w-6 text-pink-600" />;
    default: return <Recycle {...props} />;
  }
}

function getIconBg(type: string) {
  switch (type) {
    case 'ORGANIC': return 'bg-green-50';
    case 'PLASTIC': return 'bg-blue-50';
    case 'PAPER': return 'bg-orange-50';
    case 'GLASS': return 'bg-purple-50';
    case 'E_WASTE': return 'bg-red-50';
    case 'MEDICAL': return 'bg-pink-50';
    default: return 'bg-secondary';
  }
}

function TrendingUp() { return <History className="h-5 w-5" />; } // Dummy for icon check
function MapPinIcon() { return <MapPin className="h-5 w-5" />; }

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-1 ${active ? 'text-primary' : 'text-muted-foreground'}`}>
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </div>
  );
}
