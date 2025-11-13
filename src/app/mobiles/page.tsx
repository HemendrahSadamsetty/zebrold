
import { Button } from '@/components/ui/button';
import {
  Smartphone,
  ShieldCheck,
  BatteryCharging,
  Zap,
  Bot,
  Layers,
} from 'lucide-react';

const features = [
  {
    icon: <Bot className="h-8 w-8 text-muted-foreground" />,
    title: 'Proactive AI Assistant',
    description:
      'ZebroldOS learns your habits to anticipate your needs, manage your schedule, and provide intelligent suggestions throughout your day.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-muted-foreground" />,
    title: 'Next-Gen Security',
    description:
      'With on-device AI, ZebroldOS provides real-time threat detection and advanced privacy controls, keeping your personal data secure.',
  },
  {
    icon: <BatteryCharging className="h-8 w-8 text-muted-foreground" />,
    title: 'Intelligent Power Management',
    description:
      'Our AI optimizes battery usage based on your behavior, extending your device’s life and ensuring you stay connected longer.',
  },
  {
    icon: <Zap className="h-8 w-8 text-muted-foreground" />,
    title: 'Optimized Performance',
    description:
      'The OS dynamically allocates resources to ensure a smooth, responsive, and lag-free experience, no matter how you use your device.',
  },
  {
    icon: <Layers className="h-8 w-8 text-muted-foreground" />,
    title: 'Seamless Ecosystem Integration',
    description:
      'ZebroldOS connects effortlessly with your car, home, and other devices, creating a unified and intelligent ecosystem around you.',
  },
  {
    icon: <Smartphone className="h-8 w-8 text-muted-foreground" />,
    title: 'Context-Aware UI',
    description:
      'The user interface adapts to your context, showing you the most relevant apps and information when you need them.',
  }
];

export default function MobilesPage() {
  return (
    <div
      className="flex w-full flex-col bg-background text-foreground"
    >
      <section className="flex min-h-[calc(100vh-64px)] flex-1 flex-col items-center justify-center p-6 text-center md:p-10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-5xl font-extralight tracking-tight sm:text-6xl md:text-7xl/none">
              ZebroldOS for Mobiles
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Experience a mobile operating system that is more than just smart—it's intuitive, predictive, and designed to be an extension of you.
            </p>
          </div>
        </div>
      </section>

      <section
        id="mobile-features"
        className="flex w-full flex-col items-center border-t bg-muted/30 p-6 text-center md:p-10"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
              Your Personal AI Companion
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              ZebroldOS for Mobiles puts a powerful AI in your pocket, making your device smarter, faster, and more secure.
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
    </div>
  );
}
