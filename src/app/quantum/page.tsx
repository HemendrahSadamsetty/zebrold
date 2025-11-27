
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const partners = [
    { name: 'Bradesco', hint: 'Bradesco logo' },
    { name: 'Cleveland Clinic', hint: 'Cleveland Clinic logo' },
    { name: 'Crédit Mutuel', hint: 'Crédit Mutuel logo' },
    { name: 'E.ON', hint: 'EON logo' },
    { name: 'FreeYaMind CAMPUS', hint: 'FreeYaMind CAMPUS logo' },
    { name: 'NERSC', hint: 'NERSC logo' },
    { name: 'OAK RIDGE National Laboratory', hint: 'Oak Ridge National Laboratory logo' },
];

export default function QuantumPage() {
  return (
    <div className="w-full">
      <div className="flex w-full min-h-screen flex-col bg-gradient-to-b from-neutral-900 to-neutral-700 text-white items-start justify-center p-4 md:p-10 relative overflow-hidden">
        
        <div className="absolute inset-0 h-full w-full">
            <Image 
                src="https://picsum.photos/seed/quantumAI/1920/1080"
                alt="Zebrold Quantum Processor"
                fill
                className="object-cover opacity-30"
                data-ai-hint="quantum AI"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/80 via-neutral-900/50 to-neutral-700/80"></div>
        </div>

        <div className="container w-full z-10 flex flex-col justify-center min-h-screen text-left px-4">
          <div className="max-w-2xl">
              <h1 className="text-5xl md:text-7xl font-extralight tracking-tight text-white/90 mb-6">
                  Zebrold Nighthawk: Now in flight for advantage
              </h1>
              <p className="text-lg md:text-xl text-white/70 mb-8 leading-relaxed">
                  At the Zebrold Quantum Developer Conference, we unveiled Zebrold Quantum Nighthawk, a higher-connectivity quantum processor powering more complex algorithms, along with expanded software capabilities to accelerate the path to advantage.
              </p>
              <Button asChild variant="secondary" size="lg" className="bg-white/90 text-black hover:bg-white">
                  <Link href="/blog">
                      View all announcements <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
              </Button>
          </div>
        </div>
      </div>

      <section className="w-full bg-background text-foreground py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight">
                Bringing <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">useful quantum computing</span> to the world
              </h2>
            </div>
            <div className="text-muted-foreground">
              <p className="text-lg">
                Zebrold Quantum® is a full-stack quantum computing provider. Access the world's largest fleet of 100+ qubit quantum computers and performant Zebrold software tools with the Zebrold Quantum Platform.
              </p>
            </div>
          </div>
          <div className="mt-20">
            <p className="text-center text-muted-foreground mb-8">Trusted by 300+ clients and partners</p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
              {partners.map((partner) => (
                <div key={partner.name} className="relative h-12 w-36">
                    <Image
                        src={`https://picsum.photos/seed/${partner.name.replace(/\s+/g, '-')}/200/50`}
                        alt={partner.name}
                        fill
                        className="object-contain"
                        data-ai-hint={partner.hint}
                    />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
