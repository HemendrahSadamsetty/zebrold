import Image from 'next/image';
import { Button } from '@/components/ui/button';
import FeatureGenerator from '@/components/feature-generator';
import { Bot, Cpu, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="w-full">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4 py-12 md:py-24 lg:py-32">
              <div className="space-y-4">
                <span className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  Next-Generation OS
                </span>
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Zebrold OS: The Future is Intelligent
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Experience a revolutionary operating system where every application is infused with powerful, intuitive
                  AI. Zebrold OS anticipates your needs and streamlines your workflow like never before.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <a href="#features">
                  <Button size="lg">Explore Features</Button>
                </a>
                <a href="#generator">
                  <Button size="lg" variant="outline">
                    Try AI Generator
                  </Button>
                </a>
              </div>
            </div>
            <Image
              src="https://picsum.photos/600/600"
              data-ai-hint="abstract technology"
              alt="Abstract representation of Zebrold OS AI core"
              width={600}
              height={600}
              className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
            />
          </div>
        </div>
      </section>

      {/* Static Features Section */}
      <section id="features" className="w-full bg-card py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Core AI Capabilities</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Zebrold OS is built from the ground up with AI at its core, enabling a new class of intelligent
                applications.
              </p>
            </div>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none">
            <div className="grid gap-2 text-center">
              <div className="mb-4 flex items-center justify-center">
                <div className="rounded-full bg-primary/10 p-4">
                  <Bot className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold">Neural Sandbox</h3>
              <p className="text-sm text-muted-foreground">
                Safely run and test experimental AI models in an isolated environment with real-time performance
                feedback.
              </p>
            </div>
            <div className="grid gap-2 text-center">
              <div className="mb-4 flex items-center justify-center">
                <div className="rounded-full bg-primary/10 p-4">
                  <Cpu className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold">Predictive Resource Allocation</h3>
              <p className="text-sm text-muted-foreground">
                The OS intelligently allocates CPU, memory, and GPU resources based on anticipated workload, ensuring
                peak performance.
              </p>
            </div>
            <div className="grid gap-2 text-center">
              <div className="mb-4 flex items-center justify-center">
                <div className="rounded-full bg-primary/10 p-4">
                  <ShieldCheck className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold">Cognitive Security Shield</h3>
              <p className="text-sm text-muted-foreground">
                Proactive threat detection that learns and adapts to new security vectors, protecting your system before
                attacks happen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Generator Section */}
      <section id="generator" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="mb-12 flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                Power Your Features with AI
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Use our built-in generative AI to quickly create compelling descriptions for your own Zebrold OS
                features.
              </p>
            </div>
          </div>
          <FeatureGenerator />
        </div>
      </section>
    </>
  );
}
