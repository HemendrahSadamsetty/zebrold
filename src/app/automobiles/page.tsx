
'use client';

import {
  Car,
  Shield,
  Navigation,
  GaugeCircle,
  Wind,
  Settings2,
  Building,
  Users,
  TrendingUp,
  Atom,
  FlaskConical,
  Factory,
  BrainCircuit,
  Lock,
} from 'lucide-react';

const features = [
  {
    icon: <Car className="h-8 w-8 text-muted-foreground" />,
    title: 'Proactive Driver Assistance',
    description:
      'Our AI analyzes real-time sensor data, including motion and lane detection, to provide collision warnings, lane-keep assist, and adaptive cruise control, ensuring a safer journey.',
  },
  {
    icon: <Navigation className="h-8 w-8 text-muted-foreground" />,
    title: 'Intelligent Infotainment',
    description:
      'ZebroldOS learns your preferences to deliver personalized media, climate settings, and smart navigation that predicts traffic and suggests faster routes.',
  },
  {
    icon: <Shield className="h-8 w-8 text-muted-foreground" />,
    title: 'Enhanced Security',
    description:
      'With biometric authentication and continuous monitoring, ZebroldOS protects your vehicle from unauthorized access and cyber threats.',
  },
  {
    icon: <GaugeCircle className="h-8 w-8 text-muted-foreground" />,
    title: 'Vehicle Health Monitoring',
    description:
      'The OS proactively monitors vehicle diagnostics, alerting you to potential issues before they become major problems and scheduling maintenance appointments.',
  },
  {
    icon: <Wind className="h-8 w-8 text-muted-foreground" />,
    title: 'Dynamic Climate Control',
    description:
      'AI-powered climate control adjusts to weather conditions and passenger preferences automatically, ensuring optimal comfort for everyone in the vehicle.',
  },
  {
    icon: <Settings2 className="h-8 w-8 text-muted-foreground" />,
    title: 'Seamless Connectivity',
    description:
      'Integrate your mobile devices, home automation systems, and more. Your car becomes a central hub for your digital life, always connected and in sync.',
  },
];

const articleSections = [
  {
    icon: <Users className="h-6 w-6 text-muted-foreground" />,
    title: 'What it Means for Drivers',
    description:
      'Experience a vehicle that is not just a mode of transport, but a proactive co-pilot. An AI-OS offers predictive maintenance, personalized infotainment, and unparalleled safety features, making every journey intuitive and secure.',
  },
  {
    icon: <Building className="h-6 w-6 text-muted-foreground" />,
    title: 'Opportunities for OEMs',
    description:
      "The shift to software-defined vehicles allows Original Equipment Manufacturers (OEMs) to create new revenue streams through over-the-air updates, subscription services, and a marketplace for in-car applications, fostering continuous customer engagement.",
  },
  {
    icon: <TrendingUp className="h-6 w-6 text-muted-foreground" />,
    title: 'The Startup Ecosystem',
    description:
      'For startups, this is a fertile field. The move from hardware-centric cars to software-defined vehicles opens opportunities in OS platforms, middleware, perception modules, connectivity, data analytics, and user-experience innovation.',
  },
];

const quantumImpacts = [
    {
        icon: <FlaskConical className="h-8 w-8 text-muted-foreground" />,
        title: 'Materials Science & Battery Chemistry',
        description: 'Quantum computers simulate molecular interactions to design next-gen batteries with higher energy density and discover new lightweight alloys for improved efficiency and safety.',
    },
    {
        icon: <Factory className="h-8 w-8 text-muted-foreground" />,
        title: 'Manufacturing & Supply Chain Optimization',
        description: 'Quantum algorithms solve complex logistical puzzles, optimizing factory robot paths, production schedules, and global supply chain routes to increase efficiency and reduce costs.',
    },
    {
        icon: <BrainCircuit className="h-8 w-8 text-muted-foreground" />,
        title: 'Autonomous Driving & AI',
        description: 'Quantum machine learning accelerates the training of AI models for autonomous systems, enhancing object detection, and enables large-scale traffic flow optimization to reduce congestion.',
    },
    {
        icon: <Lock className="h-8 w-8 text-muted-foreground" />,
        title: 'Quantum-Safe Cybersecurity',
        description: 'As vehicles become more connected, we are developing post-quantum cryptography (PQC) to secure vehicle-to-everything (V2X) communications against future threats.',
    },
];

export default function AutomobilesPage() {
  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      <section className="flex min-h-[calc(100vh-64px)] flex-1 flex-col items-center justify-center p-6 text-center md:p-10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-5xl font-extralight tracking-tight sm:text-6xl md:text-7xl/none">
              How the Next Generation of Vehicles Will Run on a processor
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              The shift from hardware-centric cars to software-defined vehicles is here. Discover what it means for drivers, OEMs, and mobility startups.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full border-t p-6 text-center md:p-10">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-3">
            {articleSections.map((section) => (
              <div key={section.title} className="flex flex-col items-center gap-4 text-center">
                {section.icon}
                <h3 className="text-xl font-medium">{section.title}</h3>
                <p className="max-w-2xl text-muted-foreground">{section.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="auto-features"
        className="flex w-full flex-col items-center border-t bg-muted/30 p-6 text-center md:p-10"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
              Core Zebrold processor Capabilities
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              ZebroldOS for Automobiles leverages cutting-edge AI to make every drive safer, smarter, and more enjoyable.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="text-left flex flex-col gap-4 rounded-lg">
                  {feature.icon}
                  <h3 className="text-xl font-medium">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="quantum-impact"
        className="flex w-full flex-col items-center border-t p-6 text-center md:p-10"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <div className='flex items-center gap-4 text-primary'>
                <Atom className="h-10 w-10" />
                <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
                Quantum Computing's Impact on the Automotive Industry
                </h2>
            </div>
            <p className="max-w-[900px] text-muted-foreground md:text-lg">
              Quantum computing impacts the industry by providing cloud-based solutions to complex computational challenges in research, optimization, and AI. It does not run in-car entertainment or basic control functions, but powers the future of backend innovation.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {quantumImpacts.map((item) => (
              <div key={item.title} className="text-left flex flex-col gap-4 rounded-lg">
                  {item.icon}
                  <h3 className="text-xl font-medium">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full border-t bg-muted/30 p-6 md:p-10">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">
              Meeting the Challenge
            </h2>
            <p className="text-muted-foreground">
              Success in this new automotive era demands excellence in software architecture, robust safety and regulatory compliance, and earning user trust through reliability.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
