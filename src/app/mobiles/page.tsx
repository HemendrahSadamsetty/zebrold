import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Smartphone,
  ShieldCheck,
  BatteryCharging,
  Zap,
  Bot,
  Layers,
  Sparkles,
  Download,
} from 'lucide-react';

const features = [
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'Proactive AI Assistant',
    description:
      'ZebroldOS learns your habits to anticipate your needs, manage your schedule, and provide intelligent suggestions throughout your day.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Next-Gen Security',
    description:
      'With on-device AI, ZebroldOS provides real-time threat detection and advanced privacy controls, keeping your personal data secure.',
  },
  {
    icon: <BatteryCharging className="h-10 w-10 text-primary" />,
    title: 'Intelligent Power Management',
    description:
      'Our AI optimizes battery usage based on your behavior, extending your device’s life and ensuring you stay connected longer.',
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: 'Optimized Performance',
    description:
      'The OS dynamically allocates resources to ensure a smooth, responsive, and lag-free experience, no matter how you use your device.',
  },
  {
    icon: <Layers className="h-10 w-10 text-primary" />,
    title: 'Seamless Ecosystem Integration',
    description:
      'ZebroldOS connects effortlessly with your car, home, and other devices, creating a unified and intelligent ecosystem around you.',
  },
  {
    icon: <Smartphone className="h-10 w-10 text-primary" />,
    title: 'Adaptive Interface',
    description:
      'The user interface intelligently adapts to your context, showing you the right information and controls at the right time.',
  },
];

export default function MobilesPage() {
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
              Intelligence in Your Hand
            </span>
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
              ZebroldOS for Mobiles
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              Experience a mobile operating system that is more than just smart—it's intuitive, predictive, and designed to be an extension of you.
            </p>
            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Button size="lg">
                <Download className="mr-2 h-5 w-5" />
                Join the Beta
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="mobile-features"
        className="flex w-full flex-col items-center bg-background py-12 text-center md:py-24 lg:py-32"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Your Personal AI Companion
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              ZebroldOS for Mobiles puts a powerful AI in your pocket, making your device smarter, faster, and more secure.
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
