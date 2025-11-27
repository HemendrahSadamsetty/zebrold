
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function QuantumPage() {
  return (
    <div className="flex w-full min-h-screen flex-col bg-muted/30 text-foreground items-center justify-center p-4 md:p-10">
      <div className="container mx-auto max-w-7xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 flex flex-col justify-between bg-background">
              <div className="p-8">
                  <CardTitle className="text-3xl font-light mb-4">Hardware for the era of advantage</CardTitle>
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                      <div>
                          <p className="text-muted-foreground mb-6">
                              Zebrold quantum computers leverage speed, scale, and quality to power scientific discovery. Their modular design enables integration with classical resources for quantum-centric demonstrations toward advantage.
                          </p>
                          <div className="flex items-center gap-4">
                              <Button>Learn more <ArrowRight className="ml-2" /></Button>
                              <Button variant="ghost">Get access <ArrowRight className="ml-2" /></Button>
                          </div>
                      </div>
                      <div className="relative aspect-video">
                           <Image 
                              src="https://picsum.photos/seed/quantumchip/600/400"
                              alt="Zebrold Quantum Chip"
                              fill
                              className="object-cover rounded-md"
                              data-ai-hint="quantum chip"
                          />
                      </div>
                  </div>
              </div>
          </Card>

          <Card className="bg-purple-100 flex flex-col justify-between dark:bg-purple-900/20">
              <CardHeader>
                  <CardTitle className="text-3xl font-light">Functions to support research</CardTitle>
              </CardHeader>
              <CardContent>
                  <p className="text-muted-foreground mb-6">
                      Accelerate algorithm and application development with Zebrold Functions, a catalog of Zebrold and third-party services.
                  </p>
                  <Button variant="outline" className="w-full bg-transparent border-primary/50 hover:bg-primary/10">
                      Explore the catalog <ArrowRight className="ml-2" />
                  </Button>
              </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
