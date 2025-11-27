import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Atom, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function QuantumPage() {
  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      <section className="flex min-h-[calc(100vh-64px)] flex-1 flex-col items-center justify-center p-6 text-center md:p-10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <div className="p-4 bg-muted rounded-full">
              <Atom className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-5xl font-extralight tracking-tight sm:text-6xl md:text-7xl/none">
              Zebrold Quantum
            </h1>
            <p className="max-w-[800px] text-muted-foreground md:text-xl">
              We are not just building faster computers; we are engineering a new reality. Zebrold Quantum is our commitment to pioneering the next leap in computation, developing world-changing features that will shape the future for generations to come.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full border-t p-6 md:p-10">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            <Card className="lg:col-span-2 flex flex-col justify-between bg-muted/30">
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
                        Accelerate algorithm and application development with Qiskit Functions, a catalog of IBM and third-party services.
                    </p>
                    <Button variant="outline" className="w-full bg-transparent border-primary/50 hover:bg-primary/10">
                        Explore the catalog <ArrowRight className="ml-2" />
                    </Button>
                </CardContent>
            </Card>
          </div>
        </div>
      </section>

       <section className="w-full border-t p-6 md:p-10">
        <div className="container mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">
                Shape the Future With Us
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground mx-auto">
                The quantum revolution is just beginning. We are seeking visionaries, scientists, and engineers to join us on this journey. If you are driven to solve the impossible, we invite you to connect with us.
            </p>
            <Button asChild className="mt-6" size="lg">
                <Link href="/apply">Join Our Team</Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
