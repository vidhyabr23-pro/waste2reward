
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Leaf, Award, BarChart3, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-waste');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 py-4 flex items-center justify-between border-b bg-white">
        <div className="flex items-center gap-2">
          <Leaf className="text-primary h-6 w-6" />
          <span className="text-xl font-bold tracking-tight text-primary">EcoReward Hub</span>
        </div>
        <div className="flex gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Register</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="px-6 py-12 md:py-24 bg-secondary/30 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight">
              Transform Waste into <span className="text-primary">Rewards</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Madurai's smart solution for a cleaner tomorrow. Earn points for responsible waste disposal and help your community go green.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="h-12 px-8" asChild>
                <Link href="/register">Join the Movement</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8" asChild>
                <Link href="/officer/dashboard">Officer Access</Link>
              </Button>
            </div>
            
            <div className="relative mt-12 rounded-2xl overflow-hidden shadow-2xl aspect-video max-w-3xl mx-auto">
              <Image 
                src={heroImg?.imageUrl || ''} 
                alt="Madurai City Cleanliness" 
                fill
                className="object-cover"
                data-ai-hint="clean city"
              />
            </div>
          </div>
        </section>

        <section className="px-6 py-16 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Core Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Award className="h-8 w-8 text-primary" />}
              title="Reward Points"
              description="Get rewarded for segregating your waste. Organic, Plastic, E-waste - every bit counts!"
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-8 w-8 text-accent" />}
              title="Secure Tracking"
              description="Unique QR codes for every household to ensure transparent and secure waste collection."
            />
            <FeatureCard 
              icon={<BarChart3 className="h-8 w-8 text-primary" />}
              title="Real-time Monitoring"
              description="Live cleanliness dashboards for municipal officers to manage city sanitation efficiently."
            />
          </div>
        </section>
      </main>

      <footer className="py-8 px-6 border-t bg-white text-center text-sm text-muted-foreground">
        © 2025 EcoReward Hub Madurai. Empowering Citizens for a Greener Future.
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="border-none shadow-md bg-white hover:shadow-lg transition-shadow">
      <CardContent className="pt-6 text-center space-y-4">
        <div className="mx-auto w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
          {icon}
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
