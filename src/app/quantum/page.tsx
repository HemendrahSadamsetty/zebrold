
'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';

const qpus = {
  'Zebrold Crystal 54': {
    description: 'Zebrold Crystal 54 is a 54-qubit QPU based on superconducting transmon qubits, designed for early-stage quantum advantage research and algorithm development.',
    features: [
      '54 qubits with tunable couplers for flexible entanglement',
      'Square lattice architecture ideal for surface-code error-correction',
      'Calibrated for arbitrary X/Y single-qubit rotations and CZ two-qubit gates',
      'High-connectivity layout to support complex circuit execution',
    ],
    benchmarks: [
      'Supports full entanglement across the QPU (25-qubit GHZ state fidelity > 0.5)',
      'Achieves a Quantum Volume of 64',
      'CLOPS (Circuit Layer Operations Per Second) rate of 2550',
      'Solves combinatorial optimization problems with a Q-score of 24',
      'Median two-qubit gate fidelity of 99.5%, with a maximum of 99.85%',
    ],
    diagram: () => {
      const qubitPositions = [
        { id: 54, x: 1, y: 0 }, { id: 53, x: 2, y: 0 }, { id: 46, x: 3, y: 0 }, { id: 45, x: 4, y: 0 }, { id: 38, x: 5, y: 0 }, { id: 39, x: 6, y: 0 },
        { id: 52, x: 0, y: 1 }, { id: 51, x: 1, y: 1 }, { id: 47, x: 2, y: 1 }, { id: 44, x: 3, y: 1 }, { id: 37, x: 4, y: 1 }, { id: 32, x: 5, y: 1 }, { id: 31, x: 6, y: 1 }, { id: 24, x: 7, y: 1 },
        { id: 49, x: 0, y: 2 }, { id: 50, x: 1, y: 2 }, { id: 48, x: 2, y: 2 }, { id: 43, x: 3, y: 2 }, { id: 40, x: 4, y: 2 }, { id: 33, x: 5, y: 2 }, { id: 28, x: 6, y: 2 }, { id: 23, x: 7, y: 2 },
        { id: 42, x: 0, y: 3 }, { id: 41, x: 1, y: 3 }, { id: 43, x: 2, y: 3 }, { id: 4, x: 3, y: 3 }, { id: 27, x: 4, y: 3 }, { id: 20, x: 5, y: 3 }, { id: 21, x: 6, y: 3 }, { id: 22, x: 7, y: 3 },
        { id: 35, x: 0, y: 4 }, { id: 34, x: 1, y: 4 }, { id: 25, x: 2, y: 4 }, { id: 26, x: 3, y: 4 }, { id: 19, x: 4, y: 4 }, { id: 14, x: 5, y: 4 }, { id: 15, x: 6, y: 4 }, { id: 16, x: 7, y: 4 },
        { id: 30, x: 0, y: 5 }, { id: 29, x: 1, y: 5 }, { id: 18, x: 2, y: 5 }, { id: 17, x: 3, y: 5 }, { id: 12, x: 4, y: 5 }, { id: 13, x: 6, y: 5 },
        { id: 22, x: 1, y: 6 }, { id: 11, x: 2, y: 6 }, { id: 10, x: 3, y: 6 }, { id: 9, x: 4, y: 6 }, { id: 8, x: 5, y: 6 },
      ];

      const scale = 40;
      const qubitRadius = 10;
      const offsetX = 30;
      const offsetY = 30;
      
      const findPos = (id: number) => qubitPositions.find(p => p.id === id);
      
      const connections = qubitPositions.flatMap(q1 => {
        const adjacent = qubitPositions.filter(q2 => 
          (q1.x === q2.x && Math.abs(q1.y - q2.y) === 1) || 
          (q1.y === q2.y && Math.abs(q1.x - q2.x) === 1)
        );
        return adjacent.map(q2 => [q1, q2]);
      });

      return (
        <div className="flex flex-col items-center">
            <svg width="350" height="320" viewBox="0 0 350 320">
              {/* Draw couplers */}
              {connections.map(([q1, q2], i) => (
                <line
                  key={`conn-${i}`}
                  x1={q1.x * scale + offsetX}
                  y1={q1.y * scale + offsetY}
                  x2={q2.x * scale + offsetX}
                  y2={q2.y * scale + offsetY}
                  stroke="#a3a3a3"
                  strokeWidth="1.5"
                  strokeDasharray="4 2"
                />
              ))}
              {/* Draw qubits */}
              {qubitPositions.map(({ id, x, y }) => (
                <g key={id}>
                  <circle
                    cx={x * scale + offsetX}
                    cy={y * scale + offsetY}
                    r={qubitRadius}
                    fill="#4f86f7"
                  />
                  <text
                    x={x * scale + offsetX}
                    y={y * scale + offsetY}
                    textAnchor="middle"
                    dy=".3em"
                    fill="white"
                    fontSize="8"
                    fontWeight="bold"
                  >
                    {id}
                  </text>
                </g>
              ))}
            </svg>
            <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-[#4f86f7]"></div>
                    <span className="text-sm">Qubit</span>
                </div>
                <div className="flex items-center gap-2">
                    <svg width="20" height="16" viewBox="0 0 20 16"><line x1="2" y1="8" x2="18" y2="8" stroke="#a3a3a3" strokeWidth="2" strokeDasharray="4 2"></line></svg>
                    <span className="text-sm">Coupler</span>
                </div>
            </div>
        </div>
      );
    }
  },
  'Zebrold Crystal 20': {
    description: 'The Zebrold Crystal 20 is a versatile, mid-scale QPU designed for algorithm testing and educational purposes. Further details will be released soon.',
    features: ['20-qubit architecture', 'Optimized for educational use-cases', 'Full software stack support'],
    benchmarks: ['Quantum Volume of 32', 'Expected CLOPS rate of ~1800'],
    diagram: () => <p className="text-muted-foreground p-8">Diagram for Zebrold Crystal 20 is not yet available.</p>,
  },
  'Zebrold Star 24': {
    description: 'The Zebrold Star 24 features a unique star-shaped topology for specialized connectivity, aimed at exploring novel quantum error correction codes. More information is forthcoming.',
    features: ['24-qubit star topology', 'Designed for error-correction research', 'High-fidelity gates'],
    benchmarks: ['Tuned for long coherence times', 'Advanced measurement capabilities'],
    diagram: () => <p className="text-muted-foreground p-8">Diagram for Zebrold Star 24 is not yet available.</p>,
  },
};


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
    text: 'Open hardware and software platform, fostering collaboration and innovation.',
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
    text: 'Most diverse product portfolio in the market, catering to various research needs.',
  },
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
      <section className="flex w-full flex-col items-center justify-center bg-white p-4 text-neutral-900 md:p-10 min-h-screen">
        <div className="relative z-10 container px-4 md:px-6 flex items-center justify-center">
          <div className="max-w-2xl text-center">
            <h1 className="text-4xl md:text-6xl font-light leading-tight tracking-tight text-neutral-800">
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-transparent bg-clip-text">
                Zebrold Pulsar: The Dawn of Quantum Advantage
              </span>
            </h1>
            <p className="mt-4 max-w-xl mx-auto text-lg text-neutral-600">
              Unveiled at the Zebrold Quantum Developer Conference, our Pulsar processor represents a monumental leap forward. With its higher-connectivity architecture and advanced software stack, we are paving the way for practical quantum advantage.
            </p>
            <div className="mt-8 relative w-full aspect-video max-w-lg mx-auto">
                <Image
                    src={placeholderImages.quantumChip.src}
                    alt="Zebrold Zcry54 Quantum Chip"
                    fill
                    className="object-contain"
                    data-ai-hint={placeholderImages.quantumChip.hint}
                />
            </div>
            <p className="mt-2 text-sm text-neutral-500">The Zebrold Crystal 54 (Zcry54) Quantum Processor</p>
            <Button asChild variant="ghost" className="mt-8 text-lg text-primary hover:bg-primary/10 p-0 h-auto hover:text-primary">
              <Link href="#">
                Explore the Pulsar Architecture <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white text-neutral-800 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-transparent bg-clip-text">
                  Bringing useful quantum computing to the world
                </span>
              </h2>
            </div>
            <div>
              <p className="text-lg text-neutral-600 leading-relaxed">
                Zebrold Quantum is committed to democratizing access to the world’s most advanced quantum computers. Our mission is not just to build powerful hardware, but to cultivate a global ecosystem of developers, researchers, and industries prepared for the quantum future. We deliver tangible, real-world quantum systems engineered to tackle problems that matter—from accelerating scientific discovery to creating novel business value and solving humanity's most complex challenges.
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
                <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-transparent bg-clip-text">
                  Why Zebrold quantum computers?
                </span>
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
      
      <section className="bg-white text-neutral-800 py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-light tracking-tight text-neutral-800">
                <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-transparent bg-clip-text">
                    Applications & Algorithms
                </span>
            </h1>
            <p className="mt-2 text-lg text-neutral-600">Revolutionizing Problem Solving Through Quantum Computing</p>
        </div>
      </section>
      
      <section className="bg-white text-neutral-800 py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-neutral-800 mb-12">
                <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-transparent bg-clip-text">
                    What are quantum algorithms & applications?
                </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-x-8 gap-y-12">
                <h3 className="text-lg font-semibold text-neutral-800">
                    Algorithms
                </h3>
                <p className="text-neutral-600">A quantum algorithm is a set of instructions designed to be run on quantum computers. They harness fundamental principles of quantum mechanics, such as superposition- the ability of quantum bits (qubits) to exist in multiple states simultaneously- and entanglement, a phenomenon where qubits become interconnected so that the state of one instantly influences the state of another, even across distances. These properties enable quantum algorithms to outperform classical algorithms for specific problems, offering faster and more efficient solutions.</p>

                <h3 className="text-lg font-semibold text-neutral-800">Applications</h3>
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
            <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-transparent bg-clip-text">
                Algorithms and applications at Zebrold
            </span>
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

      <section className="bg-white text-neutral-800 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
            <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-transparent bg-clip-text">
                Available QPUs
            </span>
          </h2>
          <p className="text-lg text-muted-foreground mb-12">(quantum processing units):</p>
          
          <Tabs defaultValue="Zebrold Crystal 54" className="w-full">
            <TabsList className="mb-8 border-b-0 p-0 gap-8 bg-transparent">
              {Object.keys(qpus).map(qpuName => (
                <TabsTrigger key={qpuName} value={qpuName} className="p-0 text-lg data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none bg-transparent text-muted-foreground">
                  {qpuName}
                </TabsTrigger>
              ))}
            </TabsList>
            {Object.entries(qpus).map(([qpuName, qpuData]) => (
              <TabsContent key={qpuName} value={qpuName}>
                <div className="rounded-lg border bg-card text-card-foreground p-8 shadow-sm">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="flex justify-center items-center">
                      {qpuData.diagram()}
                    </div>
                    <div className="space-y-6">
                      <p className="text-lg">{qpuData.description}</p>
                      
                      {qpuData.features.length > 0 && (
                        <div>
                          <h3 className="font-semibold mb-2">Features</h3>
                          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            {qpuData.features.map((feature, i) => <li key={i}>{feature}</li>)}
                          </ul>
                        </div>
                      )}

                      {qpuData.benchmarks.length > 0 && (
                        <div>
                          <h3 className="font-semibold mb-2">Benchmarking results</h3>
                          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            {qpuData.benchmarks.map((benchmark, i) => <li key={i}>{benchmark}</li>)}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </main>
  );
}
