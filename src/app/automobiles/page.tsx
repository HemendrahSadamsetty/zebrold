
'use client';

import { Button } from '@/components/ui/button';
import {
  Car,
  Shield,
  Navigation,
  GaugeCircle,
  Wind,
  Settings2,
  Download,
  Building,
  Users,
  TrendingUp,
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

export default function AutomobilesPage() {
  return (
    <div className="flex w-full flex-col">
      <section className="relative flex min-h-[calc(100vh-64px)] flex-1 flex-col items-center justify-center py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-4xl font-light tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
              How the Next Generation of Vehicles Will Run on an AI-OS
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              The shift from hardware-centric cars to software-defined vehicles is here. Discover what it means for drivers, OEMs, and mobility startups.
            </p>
            <Button size="lg" variant="link" className="text-primary">
                <a href="#auto-features">
                    explore
                </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-3">
            {articleSections.map((section) => (
              <div key={section.title} className="flex flex-col items-center gap-4">
                {section.icon}
                <h3 className="text-xl font-medium">{section.title}</h3>
                <p className="max-w-2xl text-muted-foreground text-sm">{section.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="auto-features"
        className="flex w-full flex-col items-center py-12 text-center md:py-24 lg:py-32"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
              Core AI-OS Capabilities
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              ZebroldOS for Automobiles leverages cutting-edge AI to make every drive safer, smarter, and more enjoyable, forming the backbone of the software-defined vehicle.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="text-left flex flex-col gap-4">
                  {feature.icon}
                  <h3 className="text-xl font-medium">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-secondary/20 py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl space-y-4">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">
              Meeting the Challenge
            </h2>
            <p className="text-muted-foreground">
              Success in this new automotive era demands excellence in software architecture, robust safety and regulatory compliance, seamless localization, and, most importantly, earning user trust through reliability and transparency.
            </p>
            <Button size="lg" variant='link' className='text-primary'>Join the Revolution</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
