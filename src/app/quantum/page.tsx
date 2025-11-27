
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function QuantumPage() {
  return (
    <div className="flex w-full min-h-screen flex-col bg-gradient-to-b from-neutral-900 to-neutral-700 text-white items-center justify-center p-4 md:p-10 relative overflow-hidden">
      
      <div className="absolute top-0 left-0 right-0 h-2/3">
          <Image 
              src="https://picsum.photos/seed/quantumprocessor/1920/1080"
              alt="Zebrold Quantum Processor"
              fill
              className="object-cover opacity-30"
              data-ai-hint="quantum processor dark"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-neutral-900"></div>
      </div>

      <div className="container mx-auto max-w-4xl w-full z-10 flex flex-col justify-center min-h-screen text-left px-4">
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
  );
}
