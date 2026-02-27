
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { MADURAI_AREAS } from '@/app/lib/constants';
import { Search, MapPin, Scan, AlertTriangle, CheckCircle2, RefreshCcw, BarChart2 } from 'lucide-react';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const MOCK_AREA_STATUS = [
  { name: 'Meenakshi Temple', status: 'Green', score: 92 },
  { name: 'Anna Nagar', status: 'Green', score: 88 },
  { name: 'Sellur', status: 'Red', score: 34 },
  { name: 'Tallakulam', status: 'Yellow', score: 65 },
  { name: 'Simmakkal', status: 'Red', score: 28 },
  { name: 'Teppakulam', status: 'Yellow', score: 58 },
];

export default function OfficerDashboard() {
  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Officer Dashboard</h1>
          <p className="text-muted-foreground text-sm">Zone 4: Central Madurai</p>
        </div>
        <Button variant="outline" size="icon" className="rounded-full">
          <RefreshCcw className="h-4 w-4" />
        </Button>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-primary text-white border-none shadow-lg">
          <CardContent className="p-4 flex flex-col gap-2">
            <Scan className="h-6 w-6" />
            <div>
              <p className="text-[10px] uppercase opacity-80">Quick Action</p>
              <Link href="/officer/collect" className="text-lg font-bold hover:underline">Collect Waste</Link>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-accent text-white border-none shadow-lg">
          <CardContent className="p-4 flex flex-col gap-2">
            <BarChart2 className="h-6 w-6" />
            <div>
              <p className="text-[10px] uppercase opacity-80">AI Insights</p>
              <Link href="/officer/predict" className="text-lg font-bold hover:underline">Predictions</Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="map" className="w-full">
        <TabsList className="grid grid-cols-2 w-full mb-4">
          <TabsTrigger value="map">Area Monitoring</TabsTrigger>
          <TabsTrigger value="stats">Zone Stats</TabsTrigger>
        </TabsList>
        
        <TabsContent value="map" className="space-y-4">
          <div className="relative rounded-2xl overflow-hidden h-64 bg-secondary flex items-center justify-center border-2 border-dashed border-muted-foreground/20">
            <p className="text-sm text-muted-foreground px-8 text-center">Interactive GIS Map of Madurai Cleanliness Zones</p>
            {/* Legend Overlay */}
            <div className="absolute bottom-4 left-4 bg-white/90 p-2 rounded-lg text-[10px] space-y-1 shadow-md">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500" /> Critical (Red)</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-yellow-500" /> Warning (Yellow)</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500" /> Optimal (Green)</div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold">Area Cleanliness Index</h3>
            {MOCK_AREA_STATUS.map(area => (
              <Card key={area.name} className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <StatusDot status={area.status} />
                    <div>
                      <p className="font-semibold text-sm">{area.name}</p>
                      <p className="text-xs text-muted-foreground">Updated 10m ago</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${getStatusColor(area.status)}`}>{area.score}%</p>
                    <Progress value={area.score} className="w-16 h-1 mt-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="stats">
           <Card className="border-none shadow-sm">
             <CardHeader>
               <CardTitle>Resource Allocation</CardTitle>
               <CardDescription>Daily manpower and vehicle distribution</CardDescription>
             </CardHeader>
             <CardContent className="space-y-6">
               <StatRow label="On-duty Vehicles" value="12/15" />
               <StatRow label="Collection Efficiency" value="84%" />
               <StatRow label="Avg Response Time" value="42 min" />
               <StatRow label="Green Community Bonus" value="Active" badge />
             </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StatusDot({ status }: { status: string }) {
  const colors = {
    Red: 'bg-red-500 shadow-red-200',
    Yellow: 'bg-yellow-500 shadow-yellow-200',
    Green: 'bg-green-500 shadow-green-200',
  };
  return <div className={`w-3 h-3 rounded-full shadow-lg ${colors[status as keyof typeof colors]}`} />;
}

function getStatusColor(status: string) {
  if (status === 'Red') return 'text-red-500';
  if (status === 'Yellow') return 'text-yellow-600';
  return 'text-green-600';
}

function StatRow({ label, value, badge = false }: { label: string, value: string, badge?: boolean }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-muted-foreground">{label}</span>
      {badge ? (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none">{value}</Badge>
      ) : (
        <span className="font-bold">{value}</span>
      )}
    </div>
  );
}
