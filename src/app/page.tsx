
import { Button } from '@/components/ui/button';
import {
  BrainCircuit,
  Download,
  Eye,
  MessageSquare,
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
  MapPin,
  Briefcase,
  PenSquare,
  BookOpen,
  TrendingUp,
  Atom,
} from 'lucide-react';
import Link from 'next/link';

const platforms = [
  {
    icon: <Monitor className="h-8 w-8 text-muted-foreground" />,
    name: 'ZebroldOS Desktop',
    version: 'v2.1.0',
    size: '4.2GB',
    href: '/download/desktop',
  },
  {
    icon: <Smartphone className="h-8 w-8 text-muted-foreground" />,
    name: 'ZebroldOS Mobile',
    version: 'v2.1.0',
    size: '1.8GB',
    href: '/download/mobile',
  },
  {
    icon: <Server className="h-8 w-8 text-muted-foreground" />,
    name: 'ZebroldOS Server',
    version: 'v2.1.0',
    size: '2.9GB',
    href: '/download/server',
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

  const locations = [
    {
      icon: <MapPin className="h-8 w-8 text-muted-foreground" />,
      title: 'Headquarters & regional office',
      address: 'Vishakapatnam, India',
    },
    {
      icon: <MapPin className="h-8 w-8 text-muted-foreground" />,
      title: 'Automotive Innovation Hub',
      address: 'Frankfurt, Germany',
    },
    {
      icon: <MapPin className="h-8 w-8 text-muted-foreground" />,
      title: 'Mobile Innovation Hub',
      address: 'Seoul, South Korea',
    },
  ];

export default function Home() {
  return (
    <div className="w-full">
      <section className="flex min-h-[calc(100vh-64px)] flex-1 flex-col items-center justify-center pt-24 text-center">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-5xl font-extralight tracking-tight sm:text-6xl md:text-7xl lg:text-8xl/none">
              The Future of Operating Systems is Here.
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Zebrold is setting a new global standard in technology with proprietary AI and quantum processing units, where innovation meets the future.
            </p>
            <div className="flex gap-4">
                <Button asChild variant="outline">
                    <Link href="/quantum">Quantum Processor</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/automobiles">Automobiles</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/mobiles">Mobiles</Link>
                </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full border-y bg-primary text-primary-foreground p-6 md:p-10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
            <Atom className="h-16 w-16 text-primary-foreground/80" />
            <div className="flex-1">
              <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">
                Coming Soon: Zebrold Quantum
              </h2>
              <p className="max-w-[700px] text-primary-foreground/80 md:text-lg">
                We are pioneering the next leap in computation. Get ready to explore the future of quantum computing with Zebrold.
              </p>
            </div>
            <Button asChild variant="secondary" size="lg">
              <Link href="/quantum">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>


      <section className="w-full border-t p-6 text-center md:p-10">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col items-center gap-4 text-center">
                {feature.icon}
                <h3 className="text-xl font-medium">{feature.title}</h3>
                <p className="max-w-2xl text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="w-full border-t bg-background p-6 md:p-10">
        <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
                <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
                What We Do
                </h2>
                <p className="max-w-[700px] text-muted-foreground md:text-lg">
                Explore the powerful AI capabilities built into the core of ZebroldOS.
                </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {detailedFeatures.map((feature) => (
                    <div key={feature.title} className="text-center flex flex-col items-center gap-4">
                        <div className="flex items-center gap-4">
                            {feature.icon}
                            <h3 className="text-lg font-medium">{feature.title}</h3>
                        </div>
                        <ul className="mt-2 space-y-2 text-muted-foreground text-sm">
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

      <section className="w-full border-t bg-muted/30 p-6 md:p-10">
        <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
                <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
                What We Think
                </h2>
                <p className="max-w-[700px] text-muted-foreground md:text-lg">
                Insights, stories, and news from the team building the future of computing.
                </p>
                 <Button asChild>
                  <Link href="/blog">Explore our Blog</Link>
                </Button>
            </div>
        </div>
      </section>
      
      <section className="w-full border-t bg-muted/30 p-6 md:p-10">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-6 text-center flex flex-col items-center justify-center rounded-lg border bg-background">
             <div className="flex flex-col items-center space-y-4 text-center">
                <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
                  <Briefcase className="h-8 w-8 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-light tracking-tighter">Shape the Future With Us</h2>
                <p className="max-w-md text-muted-foreground text-sm">
                  We are always looking for passionate and talented individuals to join our team. Explore our open roles.
                </p>
                <Button asChild variant="outline">
                  <Link href="/apply">View Careers</Link>
                </Button>
            </div>
          </div>
          <div className="p-6 text-center flex flex-col items-center justify-center rounded-lg border bg-background">
            <div className="flex flex-col items-center space-y-4 text-center">
                  <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
                      <PenSquare className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-light tracking-tighter">Help Us Innovate</h2>
                  <p className="max-w-md text-muted-foreground text-sm">
                      Your feedback is crucial. Share your experience and tell us what you want to see in the future.
                  </p>
                  <Button asChild variant="outline">
                      <Link href="/experience">Share Your Experience</Link>
                  </Button>
              </div>
          </div>
          <div className="p-6 text-center flex flex-col items-center justify-center rounded-lg border bg-background">
            <div className="flex flex-col items-center space-y-4 text-center">
                  <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
                      <BookOpen className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-light tracking-tighter">Explore Our Blog</h2>
                  <p className="max-w-md text-muted-foreground text-sm">
                      Read our latest insights, stories, and news from the team building the future of computing.
                  </p>
                  <Button asChild variant="outline">
                      <Link href="/blog">Read The Blog</Link>
                  </Button>
              </div>
          </div>
          <div className="p-6 text-center flex flex-col items-center justify-center rounded-lg border bg-background">
            <div className="flex flex-col items-center space-y-4 text-center">
                  <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
                      <MapPin className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-light tracking-tighter">Our Global Presence</h2>
                  <p className="max-w-md text-muted-foreground text-sm">
                    Innovating across borders. Our offices are centers of creativity and engineering excellence.
                  </p>
                  <Button asChild variant="outline">
                      <Link href="/locations">View Locations</Link>
                  </Button>
              </div>
          </div>
          <div className="p-6 text-center flex flex-col items-center justify-center rounded-lg border bg-background">
            <div className="flex flex-col items-center space-y-4 text-center">
                  <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
                      <Code className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-light tracking-tighter">For Developers</h2>
                  <p className="max-w-md text-muted-foreground text-sm">
                    Discover powerful APIs, SDKs, and tools for building on the Zebrold ecosystem.
                  </p>
                  <Button asChild variant="outline">
                      <Link href="#">Developer Resources</Link>
                  </Button>
              </div>
          </div>
          <div className="p-6 text-center flex flex-col items-center justify-center rounded-lg border bg-background">
            <div className="flex flex-col items-center space-y-4 text-center">
                  <div className="mx-auto bg-muted rounded-full p-3 w-fit mb-2">
                      <TrendingUp className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-light tracking-tighter">Investor Relations</h2>
                  <p className="max-w-md text-muted-foreground text-sm">
                    Information for our investors, including financial reports, stock information, and company news.
                  </p>
                  <Button asChild variant="outline">
                      <Link href="/investor-relations">View Investor Info</Link>
                  </Button>
              </div>
          </div>
        </div>
      </section>

      <div id="about" className="w-full border-t p-6 md:p-10">
       <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-light tracking-tight mb-8 text-center">
                About Zebrold
            </h2>
            <div className="max-w-3xl mx-auto">
                <div className="space-y-4 text-center">
                    <p className="text-muted-foreground leading-relaxed">
                        Zebrold Corporation is an Indian multinational technology conglomerate headquartered in Visakhapatnam, India. The company rose to prominence during the early era of personal computing through its software innovations, and has since expanded into artificial intelligence and a wide range of advanced technology domains. Under the leadership of founder and CEO Hemendrah Kumar, Zebrold continues to push the boundaries of innovation. Widely regarded as a major force in the global tech industry, Zebrold stands among the largest software developers and remains one of the most valuable and recognizable technology brands worldwide.
                    </p>
                </div>
            </div>
        </div>
      </div>

      <section className="w-full border-t p-6 text-center md:p-10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
              <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">Our Global Presence</h2>
              <p className="max-w-[700px] text-muted-foreground md:text-lg">
                Innovating across borders. Our offices are centers of creativity and engineering excellence.
              </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {locations.map((location) => (
              <div key={location.title} className="flex flex-col items-center gap-4 text-center">
                {location.icon}
                <h3 className="text-xl font-medium">{location.title}</h3>
                <p className="text-muted-foreground">{location.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div id="download" className="w-full border-t bg-muted/30 p-6 md:p-10">
        <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
                <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">Choose Your Platform</h2>
                <p className="max-w-[700px] text-muted-foreground md:text-lg">
                    Request a download link for ZebroldOS and transform how you interact with technology.
                </p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
                {platforms.map((platform) => (
                    <div key={platform.name} className="border rounded-lg p-4 flex flex-col items-center text-center gap-4">
                        {platform.icon}
                        <div>
                            <p className="font-medium">{platform.name}</p>
                            <p className="text-sm text-muted-foreground">
                            {platform.version} &bull; {platform.size}
                            </p>
                        </div>
                        <Button variant="outline" className="w-full" asChild>
                            <Link href={platform.href}>
                                <Download className="mr-2 h-4 w-4" />
                                Request Download
                            </Link>
                        </Button>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
