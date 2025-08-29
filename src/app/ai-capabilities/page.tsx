import { BrainCircuit, Eye, MessageSquare, Search, Shield, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'AI-Powered Interface',
    description: 'Natural language commands and intelligent automation that learns from your behavior.',
  },
  {
    icon: <Eye className="h-10 w-10 text-primary" />,
    title: 'Computer Vision',
    description: 'Advanced visual recognition for content understanding and context-aware assistance.',
  },
  {
    icon: <MessageSquare className="h-10 w-10 text-primary" />,
    title: 'Conversational AI',
    description: 'Chat with your OS using natural language for any task or question.',
  },
  {
    icon: <Search className="h-10 w-10 text-primary" />,
    title: 'Intelligent Search',
    description: 'Find files, information, and even abstract concepts with our AI-powered search.',
  },
  {
    icon: <Shield className="h-10 w-10 text-primary" />,
    title: 'AI Security',
    description: 'Proactive threat detection and intelligent security protocols to keep your data safe.',
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: 'Performance AI',
    description: 'Dynamic resource allocation and predictive performance optimization for a faster experience.',
  },
];

export default function AiCapabilitiesPage() {
  return (
    <div
      className="flex min-h-[calc(100vh-56px)] w-full flex-col"
      style={{
        background:
          'radial-gradient(ellipse 80% 50% at 50% -20%,rgba(120,119,198,0.3),hsla(0,0%,100%,0))',
      }}
    >
      <section className="flex flex-1 flex-col items-center py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
              AI-First Operating System
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              ZebroldOS integrates artificial intelligence into every aspect of computing, making technology more
              intuitive and powerful than ever before.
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
