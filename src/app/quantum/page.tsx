'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const features = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10 text-muted-foreground"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 3.75H5.25a2.25 2.25 0 00-2.25 2.25v12a2.25 2.25 0 002.25 2.25h13.5a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25h-3m-3-3l-3 3m0 0l3 3m-3-3h6"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 8.25v3m0 3v3m-3-6v6m-3-6v6" />
      </svg>
    ),
    text: '#1 in on-premise quantum computer deliveries globally in the past year',
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10 text-muted-foreground"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 17.25v.001M9 13.5v.001M9 9.75v.001M12 21h4.5a2.25 2.25 0 002.25-2.25V5.25a2.25 2.25 0 00-2.25-2.25H7.5a2.25 2.25 0 00-2.25 2.25v6"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 13.5h.008v.008H15v-.008z" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 9.75h.008v.008H15v-.008zM15 6h.008v.008H15V6z"
        />
      </svg>
    ),
    text: 'Open hardware and software platform',
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10 text-muted-foreground"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21a9 9 0 100-18 9 9 0 000 18z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3.75c-3.14 0-5.9 3.38-5.9 7.5s2.76 7.5 5.9 7.5c3.14 0 5.9-3.38 5.9-7.5s-2.76-7.5-5.9-7.5z"
        />
      </svg>
    ),
    text: 'Most diverse product portfolio in the market',
  },
];

const partners = [
    { name: 'Partner 1', logo: 'https://picsum.photos/seed/p1/150/50' },
    { name: 'Partner 2', logo: 'https://picsum.photos/seed/p2/150/50' },
    { name: 'Partner 3', logo: 'https://picsum.photos/seed/p3/150/50' },
    { name: 'Partner 4', logo: 'https://picsum.photos/seed/p4/150/50' },
    { name: 'Partner 5', logo: 'https://picsum.photos/seed/p5/150/50' },
    { name: 'Partner 6', logo: 'https://picsum.photos/seed/p6/150/50' },
];

const applications = [
  {
    title: 'Simulation',
    description: "We are developing early solutions to genuine quantum applications like the simulation of molecules and materials, focusing on time evolution as well as ground state preparation tasks. By 2030 our system's breakthroughs in drug discovery, catalysts, and carbon capture are anticipated.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <circle cx="12" cy="12" r="3"></circle>
        <circle cx="6" cy="6" r="1.5"></circle>
        <circle cx="18" cy="18" r="1.5"></circle>
        <circle cx="6" cy="18" r="1.5"></circle>
        <circle cx="18" cy="6" r="1.5"></circle>
        <path d="M13.5 12 l 3.5 -3.5"></path>
        <path d="M10.5 12 l -3.5 3.5"></path>
        <path d="M13.5 12 l 3.5 3.5"></path>
        <path d="M10.5 12 l -3.5 -3.5"></path>
      </svg>
    ),
  },
  {
    title: 'Optimization',
    description: 'Quantum computing is also thought to be delivering advantage over classical computing in complex combinatorial optimization tasks. We develop quantum algorithms and investigate their potential for quantum optimization. Towards 2030 and beyond, we will tackle large-scale challenges in logistics, energy grid optimization, and telecom management.',
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <rect x="6" y="6" width="12" height="12" rx="2"></rect>
          <path d="M12 9v6m-3-3h6"></path>
          <circle cx="12" cy="12" r="4" stroke="none" fill="currentColor" className="text-neutral-900"></circle>
          <path d="M12 10.5v0a1.5 1.5 0 0 1 1.5 1.5v0a1.5 1.5 0 0 1-1.5 1.5h-0a1.5 1.5 0 0 1-1.5-1.5v0a1.5 1.5 0 0 1 1.5-1.5h0Z" fill="white" stroke="none"></path>
           <circle cx="7.5" cy="7.5" r="1" fill="currentColor"></circle>
           <circle cx="16.5" cy="7.5" r="1" fill="currentColor"></circle>
           <circle cx="7.5" cy="16.5" r="1" fill="currentColor"></circle>
           <circle cx="16.5" cy="16.5" r="1" fill="currentColor"></circle>
        </svg>
    ),
  },
  {
    title: 'AI & ML',
    description: 'We are building early proof of concepts complementing classical machine learning models while drawing inspiration from random circuit sampling. We plan to scale up these quantum generative machine learning models with increasing level of error resilience. Withing the next 5 or so years, our aim is to enable advancements in bio-data generation, personalized medicine, market dynamics and smart cities.',
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <rect x="4" y="4" width="16" height="12" rx="2" />
            <path d="M8 20l4-4 4 4" />
        </svg>
    ),
  },
];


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
        <div className="relative z-10 container px-4 md:px-6">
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

      <section className="bg-background text-foreground py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-tight">
                Why Zebrold{' '}
                <span className="text-teal-500">quantum computers?</span>
              </h2>
            </div>
            <div>
              <p className="text-lg text-muted-foreground leading-relaxed mt-2">
                We want to help you succeed. We foster quantum ecosystems and help industries gain competitive advantage through quantum computing.
              </p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`flex flex-col items-center gap-6 p-8 ${index < 2 ? 'md:border-r' : ''}`}
              >
                {feature.icon}
                <p className="max-w-[200px] mx-auto">{feature.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button asChild variant="outline" size="lg">
              <Link href="#">
                How we make it happen <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section className="bg-teal-50/50 text-foreground py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-light tracking-tight text-neutral-800">Applications &amp; Algorithms</h1>
            <p className="mt-2 text-lg text-neutral-600">Revolutionizing Problem Solving Through Quantum Computing</p>
        </div>
      </section>
      
      <section className="bg-white text-neutral-800 py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-neutral-800 mb-12">What are quantum algorithms &amp; applications?</h2>
            <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-x-8 gap-y-12">
                <h3 className="text-lg font-semibold text-teal-600">Algorithms</h3>
                <p className="text-neutral-600">A quantum algorithm is a set of instructions designed to be run on quantum computers. They harness fundamental principles of quantum mechanics, such as superposition- the ability of quantum bits (qubits) to exist in multiple states simultaneously- and entanglement, a phenomenon where qubits become interconnected so that the state of one instantly influences the state of another, even across distances. These properties enable quantum algorithms to outperform classical algorithms for specific problems, offering faster and more efficient solutions.</p>

                <h3 className="text-lg font-semibold text-teal-600">Applications</h3>
                <div className="space-y-4 text-neutral-600">
                    <p>Quantum applications are commercially relevant tasks that quantum computers could efficiently address, particularly problems that are currently challenging or infeasible for classical computers. These applications typically span problems in optimization, simulation, or quantum machine learning. Industries that may benefit significantly from quantum computing include finance, pharmaceuticals and life sciences, logistics and transportation, energy, and defense.</p>
                    <p>Quantum-enhanced optimization algorithms can dramatically improve resource allocation and decision-making processes. Quantum simulations promise breakthroughs in chemical and materials research, accelerating drug discovery and novel material development. Quantum machine learning offers potential for significant advancements in generative tasks, predictive analytics, and complex data modeling, enhancing capabilities across various sectors.</p>
                </div>
            </div>
        </div>
      </section>

      <section className="bg-neutral-900 text-white py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-16 text-center">
            Algorithms and applications at Zebrold
          </h2>
          <div className="space-y-16">
            {applications.map((app) => (
              <div key={app.title} className="grid grid-cols-1 md:grid-cols-[1fr_4fr] gap-8 items-start">
                <div className="flex flex-col items-start md:items-center gap-4">
                  {app.icon}
                  <h3 className="text-2xl font-semibold tracking-tight">{app.title}</h3>
                </div>
                <p className="text-neutral-300 leading-relaxed">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
