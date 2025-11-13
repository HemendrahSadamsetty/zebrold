
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Car,
  Shield,
  Navigation,
  GaugeCircle,
  Wind,
  Settings2,
  Sparkles,
  Download,
  Building,
  Users,
  TrendingUp,
} from 'lucide-react';
import { useEffect, useRef } from 'react';

const features = [
  {
    icon: <Car className="h-10 w-10 text-primary" />,
    title: 'Proactive Driver Assistance',
    description:
      'Our AI analyzes real-time sensor data, including motion and lane detection, to provide collision warnings, lane-keep assist, and adaptive cruise control, ensuring a safer journey.',
  },
  {
    icon: <Navigation className="h-10 w-10 text-primary" />,
    title: 'Intelligent Infotainment',
    description:
      'ZebroldOS learns your preferences to deliver personalized media, climate settings, and smart navigation that predicts traffic and suggests faster routes.',
  },
  {
    icon: <Shield className="h-10 w-10 text-primary" />,
    title: 'Enhanced Security',
    description:
      'With biometric authentication and continuous monitoring, ZebroldOS protects your vehicle from unauthorized access and cyber threats.',
  },
  {
    icon: <GaugeCircle className="h-10 w-10 text-primary" />,
    title: 'Vehicle Health Monitoring',
    description:
      'The OS proactively monitors vehicle diagnostics, alerting you to potential issues before they become major problems and scheduling maintenance appointments.',
  },
  {
    icon: <Wind className="h-10 w-10 text-primary" />,
    title: 'Dynamic Climate Control',
    description:
      'AI-powered climate control adjusts to weather conditions and passenger preferences automatically, ensuring optimal comfort for everyone in the vehicle.',
  },
  {
    icon: <Settings2 className="h-10 w-10 text-primary" />,
    title: 'Seamless Connectivity',
    description:
      'Integrate your mobile devices, home automation systems, and more. Your car becomes a central hub for your digital life, always connected and in sync.',
  },
];

const articleSections = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'What it Means for Drivers',
    description:
      'Experience a vehicle that is not just a mode of transport, but a proactive co-pilot. An AI-OS offers predictive maintenance, personalized infotainment, and unparalleled safety features, making every journey intuitive and secure.',
  },
  {
    icon: <Building className="h-8 w-8 text-primary" />,
    title: 'Opportunities for OEMs',
    description:
      "The shift to software-defined vehicles allows Original Equipment Manufacturers (OEMs) to create new revenue streams through over-the-air updates, subscription services, and a marketplace for in-car applications, fostering continuous customer engagement.",
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    title: 'The Startup Ecosystem',
    description:
      'For startups, this is a fertile field. The move from hardware-centric cars to software-defined vehicles opens opportunities in OS platforms, middleware, perception modules, connectivity, data analytics, and user-experience innovation.',
  },
];

export default function AutomobilesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const { clientX, clientY } = event;
      if (blobRef.current) {
        blobRef.current.animate(
          {
            left: `${clientX}px`,
            top: `${clientY}px`,
          },
          { duration: 3000, fill: 'forwards' }
        );
      }
    };

    window.addEventListener('pointermove', handlePointerMove);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div ref={containerRef} className="flex w-full flex-col overflow-hidden">
      <div
        ref={blobRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(224,36,132,0.15)_0%,_rgba(224,36,132,0)_50%)]"
      ></div>
      <section className="relative flex min-h-[calc(100vh-64px)] flex-1 flex-col items-center justify-center py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              The Future of Driving
            </span>
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
              How the Next Generation of Vehicles Will Run on an AI-OS
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              The shift from hardware-centric cars to software-defined vehicles is here. Discover what it means for drivers, OEMs, and mobility startups.
            </p>
            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Button size="lg">
                <Download className="mr-2 h-5 w-5" />
                Request a Demo
              </Button>
              <Button size="lg" variant="outline">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-transparent py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12">
            {articleSections.map((section) => (
              <div key={section.title} className="flex flex-col items-center gap-4">
                {section.icon}
                <h3 className="font-headline text-2xl font-bold">{section.title}</h3>
                <p className="max-w-2xl text-muted-foreground">{section.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="auto-features"
        className="flex w-full flex-col items-center bg-transparent py-12 text-center md:py-24 lg:py-32"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Core AI-OS Capabilities
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              ZebroldOS for Automobiles leverages cutting-edge AI to make every drive safer, smarter, and more enjoyable, forming the backbone of the software-defined vehicle.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="text-left border-border/80 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  {feature.icon}
                  <CardTitle className="pt-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-secondary/80 py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl space-y-6">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Meeting the Challenge
            </h2>
            <p className="text-muted-foreground">
              Success in this new automotive era demands excellence in software architecture, robust safety and regulatory compliance, seamless localization, and, most importantly, earning user trust through reliability and transparency.
            </p>
            <Button size="lg">Join the Revolution</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
