
'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function QuantumPage() {
  return (
    <main className="flex flex-col">
      <section className="flex w-full min-h-screen flex-col bg-gradient-to-b from-neutral-900 to-neutral-700 text-white justify-center p-4 md:p-10 relative overflow-hidden">
        <div className="absolute inset-0 h-full w-full">
          <Image
            src="https://picsum.photos/seed/quantumAI/1800/1200"
            alt="AI Quantum"
            fill
            className="object-cover"
            data-ai-hint="abstract ai quantum"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/50 to-transparent"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-light leading-tight tracking-tight text-neutral-100">
              Zebrold Nighthawk: Now in flight for advantage
            </h1>
            <p className="mt-4 max-w-xl text-lg text-neutral-300">
              At the Zebrold Quantum Developer Conference, we unveiled Zebrold Quantum Nighthawk, a
              higher-connectivity quantum processor powering more complex algorithms, along with
              expanded software capabilities to accelerate the path to advantage.
            </p>
            <Button variant="ghost" className="mt-8 text-lg text-white hover:bg-white/10 p-0 h-auto hover:text-white">
              View all announcements <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white text-neutral-800 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-tight">
                Bringing{' '}
                <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-transparent bg-clip-text">
                  useful quantum computing
                </span>{' '}
                to the world
              </h2>
            </div>
            <div>
              <p className="text-lg text-neutral-600 leading-relaxed">
                Zebrold Quantum is making the world’s most powerful quantum computers available
                to all. Our mission is to help the world get quantum ready. We deliver real
                quantum computers to do work that matters, advancing science and driving business
                value.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
