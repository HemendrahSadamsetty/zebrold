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
} from 'lucide-react';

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

export default function AutomobilesPage() {
  return (
    <div
      className="flex w-full flex-col"
      style={{
        background: 'radial-gradient(ellipse 80% 50% at 50% -20%,rgba(120,119,198,0.3),hsla(0,0%,100%,0))',
      }}
    >
      <section className="flex min-h-[calc(100vh-56px)] flex-1 flex-col items-center justify-center py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <span className="inline-flex items-center gap-2 rounded-lg bg-secondary px-3 py-1 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              The Future of Driving
            </span>
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
              ZebroldOS for Automobiles
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              An intelligent, AI-powered infotainment OS that transforms your vehicle into a safe, intuitive, and connected co-pilot for the road ahead.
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

      <section
        id="auto-features"
        className="flex w-full flex-col items-center bg-background py-12 text-center md:py-24 lg:py-32"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              An OS That Understands the Road
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              ZebroldOS for Automobiles leverages cutting-edge AI to make every drive safer, smarter, and more enjoyable.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="text-left">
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
    </div>
  );
}
