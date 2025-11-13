import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BrainCircuit,
  Download,
  Eye,
  MessageSquare,
  Search,
  Shield,
  Zap,
  Sparkles,
  Mic,
  FileText,
  Image,
  Code,
  BarChart,
  Workflow,
  Lightbulb,
  Cpu,
  Bookmark,
  Linkedin,
  Mail,
  User,
  Monitor,
  Smartphone,
  Server,
  Star,
  CheckCircle,
} from 'lucide-react';

const features = [
  {
    icon: <BrainCircuit className="h-8 w-8 text-muted-foreground" />,
    title: 'AI-Powered Interface',
    description: 'Natural language commands and intelligent automation that learns from your behavior.',
  },
  {
    icon: <Eye className="h-8 w-8 text-muted-foreground" />,
    title: 'Computer Vision',
    description: 'Advanced visual recognition for content understanding and context-aware assistance.',
  },
  {
    icon: <MessageSquare className="h-8 w-8 text-muted-foreground" />,
    title: 'Conversational AI',
    description: 'Chat with your OS using natural language for any task or question.',
  },
  {
    icon: <Search className="h-8 w-8 text-muted-foreground" />,
    title: 'Intelligent Search',
    description: 'Find files, information, and even abstract concepts with our AI-powered search.',
  },
  {
    icon: <Shield className="h-8 w-8 text-muted-foreground" />,
    title: 'AI Security',
    description: 'Proactive threat detection and intelligent security protocols to keep your data safe.',
  },
  {
    icon: <Zap className="h-8 w-8 text-muted-foreground" />,
    title: 'Performance AI',
    description: 'Dynamic resource allocation and predictive performance optimization for a faster experience.',
  },
];

const detailedFeatures = [
  {
    icon: <Mic className="h-6 w-6 text-muted-foreground" />,
    title: 'Voice & Language',
    items: [
      'Natural voice commands in 50+ languages',
      'Real-time speech-to-text conversion',
      'AI-powered language translation',
      'Voice-controlled system operations',
    ],
  },
  {
    icon: <FileText className="h-6 w-6 text-muted-foreground" />,
    title: 'Document Intelligence',
    items: [
      'Automatic document summarization',
      'Content generation and editing',
      'Smart file organization',
      'Context-aware document search',
    ],
  },
  {
    icon: <Image className="h-6 w-6 text-muted-foreground" />,
    title: 'Visual AI',
    items: [
      'Image recognition and tagging',
      'Real-time object detection',
      'AI-powered photo editing',
      'Visual content generation',
    ],
  },
  {
    icon: <Code className="h-6 w-6 text-muted-foreground" />,
    title: 'Development Tools',
    items: [
      'AI code completion and suggestions',
      'Automated debugging assistance',
      'Intelligent refactoring tools',
      'Natural language to code conversion',
    ],
  },
  {
    icon: <BarChart className="h-6 w-6 text-muted-foreground" />,
    title: 'Analytics & Insights',
    items: [
      'Predictive system analytics',
      'Usage pattern recognition',
      'Performance optimization suggestions',
      'Intelligent resource management',
    ],
  },
  {
    icon: <Workflow className="h-6 w-6 text-muted-foreground" />,
    title: 'Smart Automation',
    items: [
      'Workflow automation creation',
      'Task scheduling and management',
      'Intelligent notifications',
      'Cross-application integration',
    ],
  },
];

const platforms = [
  {
    icon: <Monitor className="h-8 w-8 text-muted-foreground" />,
    name: 'ZebroldOS Desktop',
    version: 'v2.1.0',
    size: '4.2GB',
  },
  {
    icon: <Smartphone className="h-8 w-8 text-muted-foreground" />,
    name: 'ZebroldOS Mobile',
    version: 'v2.1.0',
    size: '1.8GB',
  },
  {
    icon: <Server className="h-8 w-8 text-muted-foreground" />,
    name: 'ZebroldOS Server',
    version: 'v2.1.0',
    size: '2.9GB',
  },
];

const systemRequirements = [
  '8GB RAM minimum (16GB recommended)',
  '50GB available storage',
  'Intel Core i5 or AMD Ryzen 5 processor',
  'DirectX 12 compatible graphics',
  'Internet connection for AI features',
];

const includedFeatures = ['Full AI Assistant', 'Smart Automation', 'Voice Control', 'Regular Updates'];

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <section className="flex min-h-[calc(100vh-64px)] flex-1 flex-col items-center justify-center py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-4xl font-light tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
              Welcome to ZebroldOS
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              ZebroldOS is a future-forward operating system that redefines human-computer interaction by leveraging
              advanced AI to analyze complex defense analytics and streamline user integration.
            </p>
            <Button size="lg" variant="link" className="text-primary">
              <a href="/#download">
                explore
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section
        id="ai-capabilities"
        className="flex w-full flex-col items-center py-12 text-center md:py-24 lg:py-32"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
              AI-First Operating System
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              ZebroldOS integrates artificial intelligence into every aspect of computing, making technology more
              intuitive and powerful than ever before.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col items-center text-center gap-4">
                {feature.icon}
                <h3 className="text-xl font-medium">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex w-full flex-col items-center py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
              Everything Powered by AI
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              ZebroldOS doesn't just use AI - it's built from the ground up to be an intelligent, learning, and
              adaptive operating system that grows with you.
            </p>
          </div>
        </div>
      </section>

      <section className="flex w-full flex-col items-center py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {detailedFeatures.map((feature) => (
              <div key={feature.title} className="text-left">
                <div className="flex items-center gap-4">
                  {feature.icon}
                  <h3 className="text-lg font-medium">{feature.title}</h3>
                </div>
                <ul className="mt-4 space-y-2 text-muted-foreground text-sm">
                  {feature.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                       - {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="w-full py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
              A Product by Hemendrah Kumar
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Developer and AI researcher dedicated to creating the future of computing.
            </p>
            <div className="max-w-2xl text-left mt-8">
              <div className="flex flex-col items-center gap-8 sm:flex-row">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border">
                  <User className="h-12 w-12 text-muted-foreground" />
                </div>
                <div className="flex-1 space-y-2">
                  <div>
                    <h3 className="text-xl font-medium">Hemendrah Kumar</h3>
                    <p className="text-primary">AI Operating System Architect & Developer</p>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    With years of experience in artificial intelligence and systems development, Hemendrah has created
                    ZebroldOS as a revolutionary platform that seamlessly integrates AI capabilities into every aspect
                    of the operating system experience.
                  </p>
                </div>
              </div>
              <div className="mt-8 flex justify-center gap-4">
                  <Button variant="link" size="icon" className="text-muted-foreground hover:text-primary">
                    <Bookmark className="h-5 w-5" />
                  </Button>
                  <Button variant="link" size="icon" className="text-muted-foreground hover:text-primary">
                    <Linkedin className="h-5 w-5" />
                  </Button>
                  <Button variant="link" size="icon" className="text-muted-foreground hover:text-primary">
                    <Mail className="h-5 w-5" />
                  </Button>
                </div>
            </div>
          </div>
        </div>
      </section>

      <section id="download" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container grid gap-12 px-4 md:px-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">Choose Your Platform</h2>
            <div className="flex flex-col gap-4">
              {platforms.map((platform) => (
                <div key={platform.name} className="border rounded-md">
                  <div className="flex items-center justify-between p-6">
                    <div className="flex items-center gap-4">
                      {platform.icon}
                      <div>
                        <p className="font-medium">{platform.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {platform.version} &bull; {platform.size}
                        </p>
                      </div>
                    </div>
                    <Button variant="link" className="text-muted-foreground hover:text-primary">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-8 rounded-md border p-8">
            <div>
              <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">System Requirements</h2>
              <ul className="mt-6 space-y-3 text-muted-foreground">
                {systemRequirements.map((req) => (
                  <li key={req} className="flex items-center gap-3">
                    - {req}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-light">What's Included:</h3>
              <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-muted-foreground">
                {includedFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    - {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-secondary/20 py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">
              Ready to Experience the Future?
            </h2>
            <p className="max-w-[600px] text-muted-foreground">
              Download ZebroldOS today and transform how you interact with technology.
            </p>
            <Button size="lg" variant="link" asChild className="text-primary">
              <a href="/#download">
                Download Now
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
