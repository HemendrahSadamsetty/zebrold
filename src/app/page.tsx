import { Button } from '@/components/ui/button';
import {
  BrainCircuit,
  Download,
  Eye,
  MessageSquare,
  Search,
  Shield,
  Zap,
  User,
  Monitor,
  Smartphone,
  Server,
  Code,
  FileText,
  Image,
  Mic,
  BarChart,
  Workflow,
  Linkedin,
  Mail,
  Bookmark,
} from 'lucide-react';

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
];

const detailedFeatures = [
    {
      icon: <Mic className="h-6 w-6" />,
      title: 'Voice & Language',
      items: [
        'Natural voice commands in 50+ languages',
        'Real-time speech-to-text conversion',
        'AI-powered language translation',
      ],
    },
    {
      icon: <FileText className="h-6 w-6" />,
      title: 'Document Intelligence',
      items: [
        'Automatic document summarization',
        'Content generation and editing',
        'Smart file organization',
      ],
    },
    {
      icon: <Image className="h-6 w-6" />,
      title: 'Visual AI',
      items: [
        'Image recognition and tagging',
        'Real-time object detection',
        'AI-powered photo editing',
      ],
    },
    {
      icon: <Code className="h-6 w-6" />,
      title: 'Development Tools',
      items: [
        'AI code completion and suggestions',
        'Automated debugging assistance',
        'Intelligent refactoring tools',
      ],
    },
    {
      icon: <BarChart className="h-6 w-6" />,
      title: 'Analytics & Insights',
      items: [
        'Predictive system analytics',
        'Usage pattern recognition',
        'Performance optimization suggestions',
      ],
    },
    {
      icon: <Workflow className="h-6 w-6" />,
      title: 'Smart Automation',
      items: [
        'Workflow automation creation',
        'Task scheduling and management',
        'Intelligent notifications',
      ],
    },
  ];

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <div className="border-r border-b p-6 md:p-10 flex flex-col justify-between col-span-1 md:col-span-2 lg:col-span-2">
        <div>
            <h1 className="text-5xl font-light tracking-tight leading-tight md:text-7xl lg:text-8xl">
                We create <span className="text-primary">award</span> winning operating systems.
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl">
              ZebroldOS is a future-forward operating system that redefines human-computer interaction by leveraging
              advanced AI to analyze complex defense analytics and streamline user integration.
            </p>
        </div>
        <p className="text-xs text-muted-foreground self-end">ZebroldOS v2.1.0</p>
      </div>

      <div className="border-b p-6 md:p-10 bg-primary text-primary-foreground flex flex-col justify-between">
          <h2 className="text-3xl font-light">
            AI-First Operating System
          </h2>
          <p className="text-sm">
            ZebroldOS integrates artificial intelligence into every aspect of computing, making technology more
            intuitive and powerful than ever before.
          </p>
      </div>

      {features.map((feature) => (
        <div key={feature.title} className="border-r border-b p-6 md:p-10 flex flex-col gap-4">
            {feature.icon}
            <h3 className="text-xl font-medium">{feature.title}</h3>
            <p className="text-muted-foreground text-sm">{feature.description}</p>
        </div>
      ))}

      <div className="border-b p-6 md:p-10 bg-pink-500 text-white col-span-1 md:col-span-2 lg:col-span-1">
        <h2 className="text-2xl font-light tracking-tight">AI-POWERED</h2>
        <p className="text-7xl font-light tracking-tighter">Everything</p>
      </div>

      {detailedFeatures.slice(0, 2).map((feature) => (
        <div key={feature.title} className="border-r border-b p-6 md:p-10">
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

      <div id="about" className="border-b p-6 md:p-10 col-span-1 md:col-span-2 lg:col-span-3">
        <h2 className="text-3xl font-light tracking-tight mb-4">
            A Product by Hemendrah Kumar
        </h2>
        <div className="flex flex-col items-start gap-8 sm:flex-row">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border">
                <User className="h-12 w-12 text-muted-foreground" />
            </div>
            <div className="flex-1 space-y-2">
                <div>
                <h3 className="text-xl font-medium">Hemendrah Kumar</h3>
                <p className="text-primary">AI Operating System Architect & Developer</p>
                </div>
                <p className="text-muted-foreground text-sm max-w-lg">
                With years of experience in artificial intelligence and systems development, Hemendrah has created
                ZebroldOS as a revolutionary platform that seamlessly integrates AI capabilities into every aspect
                of the operating system experience.
                </p>
                <div className="flex gap-1">
                    <Button variant="ghost" size="icon" asChild>
                        <a href="#" aria-label="Bookmark">
                            <Bookmark className="h-5 w-5 text-muted-foreground" />
                        </a>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                        <a href="#" aria-label="LinkedIn">
                            <Linkedin className="h-5 w-5 text-muted-foreground" />
                        </a>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                        <a href="#" aria-label="Mail">
                            <Mail className="h-5 w-5 text-muted-foreground" />
                        </a>
                    </Button>
                </div>
            </div>
        </div>
      </div>
      
      {detailedFeatures.slice(2).map((feature) => (
        <div key={feature.title} className="border-r border-b p-6 md:p-10">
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
      
      <div id="download" className="border-r border-b p-6 md:p-10 col-span-1 md:col-span-2 lg:col-span-3">
        <h2 className="text-3xl font-light tracking-tighter sm:text-4xl mb-6">Choose Your Platform</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {platforms.map((platform) => (
                <div key={platform.name} className="border rounded-md p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {platform.icon}
                      <div>
                        <p className="font-medium">{platform.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {platform.version} &bull; {platform.size}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                </div>
              ))}
        </div>
      </div>

      <div className="p-6 md:p-10 col-span-1 md:col-span-3 flex flex-col justify-center items-center text-center">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">
              Ready to Experience the Future?
            </h2>
            <p className="max-w-[600px] text-muted-foreground mt-2">
              Download ZebroldOS today and transform how you interact with technology.
            </p>
            <Button size="lg" variant="link" asChild className="mt-4">
              <a href="/#download">
                Download Now
              </a>
            </Button>
      </div>

    </div>
  );
}
