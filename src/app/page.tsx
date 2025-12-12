
import { Button } from '@/components/ui/button';
import {
  BrainCircuit,
  Eye,
  MessageSquare,
  Monitor,
  Smartphone,
  Server,
  Code,
  FileText,
  Image,
  Mic,
  BarChart,
  Workflow,
  MapPin,
  Briefcase,
  PenSquare,
  BookOpen,
  TrendingUp,
  Atom,
  Car,
  Cpu,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';


const features = [
  {
    icon: <Car className="h-8 w-8 text-muted-foreground" />,
    title: 'Advanced Driver-Assistance',
    description: 'Our chips power real-time sensor fusion for features like collision avoidance, lane-keeping, and adaptive cruise control.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-muted-foreground" />,
    title: 'In-Vehicle Security',
    description: 'Hardware-level security modules protect against cyber threats and ensure the integrity of the vehicle\'s systems.',
  },
  {
    icon: <Zap className="h-8 w-8 text-muted-foreground" />,
    title: 'Optimized Performance',
    description: 'Efficiently manages power and processing for a smooth and responsive in-car infotainment and digital cockpit experience.',
  },
];

const whatWeDoFeatures = [
    {
      icon: <Car className="h-8 w-8" />,
      title: 'Automotive Technology',
      description: "We are at the forefront of the software-defined vehicle revolution, providing the core operating system and AI capabilities that power next-generation driver assistance, intelligent infotainment, and enhanced vehicle security.",
      href: "/automobiles"
    },
    {
      icon: <Cpu className="h-8 w-8" />,
      title: 'Quantum Processors',
      description: "Our team designs and builds cutting-edge quantum processing units (QPUs). From materials science to complex optimization, our quantum computers are built to tackle problems previously thought unsolvable.",
      href: "/quantum"
    },
    {
      icon: <BrainCircuit className="h-8 w-8" />,
      title: 'Integrated AI',
      description: "Artificial intelligence is not just a feature; it's the foundation of everything we build. We integrate on-device AI to create intuitive, predictive, and secure experiences across all our platforms.",
      href: "/ai"
    },
  ];

  const locations = [
    {
      icon: <MapPin className="h-8 w-8 text-muted-foreground" />,
      title: 'Headquarters & regional office',
      address: 'Bangalore, India',
    },
    {
      icon: <MapPin className="h-8 w-8 text-muted-foreground" />,
      title: 'QPUs processing plant',
      address: 'Sydney, Australia',
    },
  ];
  
const qpus = [
  {
    name: 'Zebrold Crystal 54',
    description: 'A 54-qubit QPU based on superconducting transmon qubits, designed for early-stage quantum advantage research and algorithm development.',
    features: [
      '54 qubits with tunable couplers',
      'Square lattice for error-correction',
      'High-connectivity layout',
      'Quantum Volume of 64',
    ],
  },
  {
    name: 'Zebrold Crystal 20',
    description: 'A versatile, mid-scale QPU designed for algorithm testing and educational purposes, with full software stack support.',
    features: [
      '20-qubit architecture',
      'Optimized for educational use-cases',
      'Quantum Volume of 32',
      'Expected CLOPS rate of ~1800',
    ],
  },
  {
    name: 'Zebrold Star 24',
    description: 'Features a unique star-shaped topology for specialized connectivity, aimed at exploring novel quantum error correction codes.',
    features: [
      '24-qubit star topology',
      'Designed for error-correction research',
      'High-fidelity gates',
      'Tuned for long coherence times',
    ],
  },
];


export default function Home() {
  return (
    <div className="w-full">
      <section className="flex min-h-[calc(100vh-64px)] flex-1 flex-col items-center justify-center pt-24 text-center">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-5xl font-extralight tracking-tight sm:text-6xl md:text-7xl lg:text-8xl/none">
              Pioneering the Chips that Power Tomorrow’s Quantum World.
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Zebrold is setting a new global standard in technology with proprietary AI and quantum processing units, where innovation meets the future.
            </p>
            <div className="flex gap-4">
                <Button asChild variant="outline">
                    <Link href="/quantum">Quantum Processor</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/automobiles">Automobiles</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/mobiles">Mobiles</Link>
                </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full border-y bg-primary text-primary-foreground p-6 md:p-10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
            <Atom className="h-16 w-16 text-primary-foreground/80" />
            <div className="flex-1">
              <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">
                Zebrold Quantum
              </h2>
              <p className="max-w-[700px] text-primary-foreground/80 md:text-lg">
                We are pioneering the next leap in computation. Get ready to explore the future of quantum computing with Zebrold.
              </p>
            </div>
            <Button asChild variant="secondary" size="lg">
              <Link href="/quantum">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>


      <section className="w-full border-t p-6 text-center md:p-10">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col items-center gap-4 text-center">
                {feature.icon}
                <h3 className="text-xl font-medium">{feature.title}</h3>
                <p className="max-w-2xl text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="w-full border-t bg-background p-6 md:p-10">
        <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
                <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
                What We Do
                </h2>
                <p className="max-w-[700px] text-muted-foreground md:text-lg">
                We are a vertically integrated technology company, pioneering advancements in quantum computing, automotive systems, and artificial intelligence to build the platforms of tomorrow.
                </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {whatWeDoFeatures.map((feature) => (
                <Card key={feature.title} className="text-center flex flex-col">
                  <CardHeader className="items-center">
                    <div className="p-3 bg-muted rounded-full mb-2">
                      {feature.icon}
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                  <div className="p-6 pt-0">
                    <Button asChild variant="outline">
                      <Link href={feature.href}>Learn More</Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
        </div>
      </section>

      <section className="w-full border-t bg-muted/30 p-6 md:p-10">
        <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
                <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
                What We Think
                </h2>
                <p className="max-w-[700px] text-muted-foreground md:text-lg">
                Insights, stories, and news from the team building the future of computing.
                </p>
                 <Button asChild>
                  <Link href="/blog">Explore our Blog</Link>
                </Button>
            </div>
        </div>
      </section>
      
      <section className="w-full border-t bg-muted/30 p-6 md:p-10">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-6 text-center flex flex-col items-center justify-center rounded-lg border bg-background">
             <div className="flex flex-col items-center space-y-4 text-center">
                <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
                  <Briefcase className="h-8 w-8 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-light tracking-tighter">Shape the Future With Us</h2>
                <p className="max-w-md text-muted-foreground text-sm">
                  We are always looking for passionate and talented individuals to join our team. Explore our open roles.
                </p>
                <Button asChild variant="outline">
                  <Link href="/apply">View Careers</Link>
                </Button>
            </div>
          </div>
          <div className="p-6 text-center flex flex-col items-center justify-center rounded-lg border bg-background">
            <div className="flex flex-col items-center space-y-4 text-center">
                  <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
                      <PenSquare className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-light tracking-tighter">Help Us Innovate</h2>
                  <p className="max-w-md text-muted-foreground text-sm">
                      Your feedback is crucial. Share your experience and tell us what you want to see in the future.
                  </p>
                  <Button asChild variant="outline">
                      <Link href="/experience">Share Your Experience</Link>
                  </Button>
              </div>
          </div>
          <div className="p-6 text-center flex flex-col items-center justify-center rounded-lg border bg-background">
            <div className="flex flex-col items-center space-y-4 text-center">
                  <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
                      <BookOpen className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-light tracking-tighter">Explore Our Blog</h2>
                  <p className="max-w-md text-muted-foreground text-sm">
                      Read our latest insights, stories, and news from the team building the future of computing.
                  </p>
                  <Button asChild variant="outline">
                      <Link href="/blog">Read The Blog</Link>
                  </Button>
              </div>
          </div>
          <div className="p-6 text-center flex flex-col items-center justify-center rounded-lg border bg-background">
            <div className="flex flex-col items-center space-y-4 text-center">
                  <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
                      <MapPin className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-light tracking-tighter">Our Global Presence</h2>
                  <p className="max-w-md text-muted-foreground text-sm">
                    Innovating across borders. Our offices are centers of creativity and engineering excellence.
                  </p>
                  <Button asChild variant="outline">
                      <Link href="/locations">View Locations</Link>
                  </Button>
              </div>
          </div>
          <div className="p-6 text-center flex flex-col items-center justify-center rounded-lg border bg-background">
            <div className="flex flex-col items-center space-y-4 text-center">
                  <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
                      <Code className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-light tracking-tighter">For Developers</h2>
                  <p className="max-w-md text-muted-foreground text-sm">
                    Discover powerful APIs, SDKs, and tools for building on the Zebrold ecosystem.
                  </p>
                  <Button asChild variant="outline">
                      <Link href="#">Developer Resources</Link>
                  </Button>
              </div>
          </div>
          <div className="p-6 text-center flex flex-col items-center justify-center rounded-lg border bg-background">
            <div className="flex flex-col items-center space-y-4 text-center">
                  <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
                      <TrendingUp className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-light tracking-tighter">Investor Relations</h2>
                  <p className="max-w-md text-muted-foreground text-sm">
                    Information for our investors, including financial reports, stock information, and company news.
                  </p>
                  <Button asChild variant="outline">
                      <Link href="/investor-relations">View Investor Info</Link>
                  </Button>
              </div>
          </div>
        </div>
      </section>

      <div id="about" className="w-full border-t p-6 md:p-10">
       <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto space-y-12">
                <div className="text-center">
                    <h2 className="text-3xl font-light tracking-tight mb-4">
                        About Zebrold Corporation
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                        Founded in 2024 by visionary entrepreneur Hemendrah Kumar, Zebrold is an Indian multinational technology company on a mission to revolutionize how we interact with technology. What began as a small startup in Bangalore has quickly grown into a global force, driven by a belief that technology should be powerful, accessible, and transformative.
                    </p>
                </div>

                <div>
                    <h3 className="text-2xl font-semibold tracking-tight mb-4 text-center">From Startup to Global Player</h3>
                    <p className="text-muted-foreground leading-relaxed text-center">
                        Our first breakthrough came from innovative software platforms that set new standards for performance and user experience. As we matured, we expanded into the most challenging and promising fields in technology:
                    </p>
                    <ul className="mt-6 space-y-4 text-muted-foreground list-disc list-inside text-center max-w-2xl mx-auto">
                        <li><strong>Artificial Intelligence:</strong> We build ethical and scalable AI systems that power everything from predictive analytics to intelligent digital assistants.</li>
                        <li><strong>Quantum Computing:</strong> We're at the forefront of the quantum revolution, developing the hardware and software to solve tomorrow's most complex problems.</li>
                        <li><strong>Developer Tools:</strong> We empower the broader tech community with SDKs, APIs, and tools to build faster, safer, and smarter.</li>
                    </ul>
                </div>
                
                <div>
                    <h3 className="text-2xl font-semibold tracking-tight mb-4 text-center">Our Vision</h3>
                    <p className="text-muted-foreground leading-relaxed text-center">
                       Under the guidance of Founder and CEO Hemendrah Kumar, we nurture a culture of curiosity, collaboration, and excellence. We believe in innovation that not only disrupts but also delivers measurable impact. Our commitment to ethical practices ensures that our growth goes hand-in-hand with a positive impact on our communities and the world.
                    </p>
                </div>
            </div>
        </div>
      </div>

      <section className="w-full border-t p-6 text-center md:p-10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
              <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">Our Global Presence</h2>
              <p className="max-w-[700px] text-muted-foreground md:text-lg">
                Innovating across borders. Our offices are centers of creativity and engineering excellence.
              </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {locations.map((location) => (
              <div key={location.title} className="flex flex-col items-center gap-4 text-center">
                {location.icon}
                <h3 className="text-xl font-medium">{location.title}</h3>
                <p className="text-muted-foreground">{location.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <div id="download" className="w-full border-t bg-muted/30 p-6 md:p-10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">
              Our Quantum Processing Units
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Our quantum processors are at the bleeding edge of technology. Discover how we're building the computers that will solve tomorrow's most complex problems.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {qpus.map((qpu) => (
              <Card key={qpu.name} className="flex flex-col">
                <CardHeader>
                  <CardTitle>{qpu.name}</CardTitle>
                  <CardDescription>{qpu.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <h4 className="font-semibold mb-2 text-sm">Key Features:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    {qpu.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
           <div className="mt-12 text-center">
              <Button asChild>
                <Link href="/quantum">Learn More About Our QPUs</Link>
              </Button>
            </div>
        </div>
      </div>

    </div>
  );
}
