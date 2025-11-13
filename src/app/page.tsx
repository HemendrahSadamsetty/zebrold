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

const detailedFeatures = [
  {
    icon: <Mic className="h-8 w-8 text-primary" />,
    title: 'Voice & Language',
    items: [
      'Natural voice commands in 50+ languages',
      'Real-time speech-to-text conversion',
      'AI-powered language translation',
      'Voice-controlled system operations',
    ],
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: 'Document Intelligence',
    items: [
      'Automatic document summarization',
      'Content generation and editing',
      'Smart file organization',
      'Context-aware document search',
    ],
  },
  {
    icon: <Image className="h-8 w-8 text-primary" />,
    title: 'Visual AI',
    items: [
      'Image recognition and tagging',
      'Real-time object detection',
      'AI-powered photo editing',
      'Visual content generation',
    ],
  },
  {
    icon: <Code className="h-8 w-8 text-primary" />,
    title: 'Development Tools',
    items: [
      'AI code completion and suggestions',
      'Automated debugging assistance',
      'Intelligent refactoring tools',
      'Natural language to code conversion',
    ],
  },
  {
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Analytics & Insights',
    items: [
      'Predictive system analytics',
      'Usage pattern recognition',
      'Performance optimization suggestions',
      'Intelligent resource management',
    ],
  },
  {
    icon: <Workflow className="h-8 w-8 text-primary" />,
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
    icon: <Monitor className="h-8 w-8 text-primary" />,
    name: 'ZebroldOS Desktop',
    version: 'v2.1.0',
    size: '4.2GB',
  },
  {
    icon: <Smartphone className="h-8 w-8 text-primary" />,
    name: 'ZebroldOS Mobile',
    version: 'v2.1.0',
    size: '1.8GB',
  },
  {
    icon: <Server className="h-8 w-8 text-primary" />,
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
    <div
      className="flex w-full flex-col"
    >
      <section className="flex min-h-[calc(100vh-64px)] flex-1 flex-col items-center justify-center py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              Revolutionary AI Operating System
            </span>
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
              Welcome to the Future <br />
              <span className="text-primary">ZebroldOS</span>
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              ZebroldOS is a future-forward operating system that redefines human-computer interaction by leveraging
              advanced AI to analyze complex defense analytics and streamline user integration.
            </p>
            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Button size="lg" asChild>
                <a href="/#download">
                  <Download className="mr-2 h-5 w-5" />
                  Download ZebroldOS
                </a>
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full border-t border-border/50 bg-background/50 py-12 backdrop-blur-sm">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 justify-items-center gap-8 text-center md:grid-cols-4">
            <div className="flex flex-col items-center gap-1">
              <h3 className="font-headline text-4xl font-bold text-primary">100+</h3>
              <p className="text-sm font-medium text-muted-foreground">AI Features</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <h3 className="font-headline text-4xl font-bold text-primary">24/7</h3>
              <p className="text-sm font-medium text-muted-foreground">AI Assistant</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <h3 className="font-headline text-4xl font-bold text-primary">99.9%</h3>
              <p className="text-sm font-medium text-muted-foreground">Uptime</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <h3 className="font-headline text-4xl font-bold text-primary">50%</h3>
              <p className="text-sm font-medium text-muted-foreground">Faster</p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="ai-capabilities"
        className="flex w-full flex-col items-center bg-transparent py-12 text-center md:py-24 lg:py-32"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              AI-First Operating System
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              ZebroldOS integrates artificial intelligence into every aspect of computing, making technology more
              intuitive and powerful than ever before.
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

      <section className="flex w-full flex-col items-center bg-transparent py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-primary">
              <BrainCircuit className="h-4 w-4" />
              Advanced AI Capabilities
            </span>
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Everything Powered by AI
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              ZebroldOS doesn't just use AI - it's built from the ground up to be an intelligent, learning, and
              adaptive operating system that grows with you.
            </p>
          </div>
        </div>
      </section>

      <section className="flex w-full flex-col items-center bg-transparent py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {detailedFeatures.map((feature) => (
              <Card key={feature.title} className="text-left border-border/80 bg-card/50 backdrop-blur-sm">
                <CardHeader className="flex-row items-center gap-4">
                  {feature.icon}
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    {feature.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="w-full bg-transparent py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              A Product by Hemendrah Kumar
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              Developer and AI researcher dedicated to creating the future of computing.
            </p>
            <Card className="max-w-2xl text-left border-border/80 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex flex-col items-center gap-8 sm:flex-row">
                  <div className="flex h-32 w-32 items-center justify-center rounded-full bg-primary/20">
                    <User className="h-20 w-20 text-primary" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="font-headline text-2xl font-bold">Hemendrah Kumar</h3>
                      <p className="text-primary">AI Operating System Architect & Developer</p>
                    </div>
                    <p className="text-muted-foreground">
                      With years of experience in artificial intelligence and systems development, Hemendrah has created
                      ZebroldOS as a revolutionary platform that seamlessly integrates AI capabilities into every aspect
                      of the operating system experience.
                    </p>
                  </div>
                </div>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div className="flex items-center gap-3">
                    <Cpu className="h-8 w-8 text-primary" />
                    <div>
                      <p className="font-bold">AI Expert</p>
                      <p className="text-sm text-muted-foreground">Machine Learning</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Code className="h-8 w-8 text-primary" />
                    <div>
                      <p className="font-bold">Systems Architect</p>
                      <p className="text-sm text-muted-foreground">OS Development</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Lightbulb className="h-8 w-8 text-primary" />
                    <div>
                      <p className="font-bold">Innovator</p>
                      <p className="text-sm text-muted-foreground">Future Tech</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 flex justify-center gap-4">
                  <Button variant="outline" size="icon">
                    <Bookmark className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Linkedin className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Mail className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="download" className="w-full bg-transparent py-12 md:py-24 lg:py-32">
        <div className="container grid gap-12 px-4 md:px-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Choose Your Platform</h2>
            <div className="flex flex-col gap-4">
              {platforms.map((platform) => (
                <Card key={platform.name} className="border-border/80 bg-card/50 backdrop-blur-sm">
                  <CardContent className="flex items-center justify-between p-6">
                    <div className="flex items-center gap-4">
                      {platform.icon}
                      <div>
                        <p className="font-bold">{platform.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {platform.version} &bull; {platform.size}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card className="bg-secondary/50 backdrop-blur-sm">
              <CardContent className="flex items-start gap-4 p-6">
                <Star className="h-6 w-6 text-yellow-400" />
                <div>
                  <h3 className="font-bold">Free Beta Access</h3>
                  <p className="text-sm text-muted-foreground">
                    Get early access to ZebroldOS during our beta period. No cost, full features, with regular updates
                    and direct feedback to our development team.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-col gap-8 rounded-lg border border-border/80 bg-card/50 p-8 backdrop-blur-sm">
            <div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">System Requirements</h2>
              <ul className="mt-6 space-y-3">
                {systemRequirements.map((req) => (
                  <li key={req} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4">
              <h3 className="font-headline text-2xl font-bold">What's Included:</h3>
              <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
                {includedFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-secondary/80 py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Ready to Experience the Future?
            </h2>
            <p className="max-w-[600px] text-muted-foreground">
              Download ZebroldOS today and transform how you interact with technology.
            </p>
            <Button size="lg" asChild>
              <a href="/#download">
                <Download className="mr-2 h-5 w-5" />
                Download Now
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
