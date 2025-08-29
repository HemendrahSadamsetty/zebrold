import { Button } from '@/components/ui/button';
import { Download, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div
      className="flex min-h-[calc(100vh-56px)] w-full flex-col"
      style={{
        background: 'radial-gradient(ellipse 80% 50% at 50% -20%,rgba(120,119,198,0.3),hsla(0,0%,100%,0))',
      }}
    >
      <section className="flex flex-1 flex-col items-center justify-center py-12 text-center md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <span className="inline-flex items-center gap-2 rounded-lg bg-secondary px-3 py-1 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              Revolutionary AI Operating System
            </span>
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
              Welcome to the Future <br />
              <span className="text-primary">ZebroldOS</span>
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              Experience the world's most advanced AI-integrated operating system. Built with cutting-edge technology
              to revolutionize how you interact with your computer.
            </p>
            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Button size="lg">
                <Download className="mr-2 h-5 w-5" />
                Download ZebroldOS
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full border-t border-border/50 py-12">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 justify-items-center gap-8 text-center md:grid-cols-4">
            <div className="flex flex-col items-center gap-1">
              <h3 className="text-4xl font-bold text-primary">100+</h3>
              <p className="text-sm font-medium text-muted-foreground">AI Features</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <h3 className="text-4xl font-bold text-primary">24/7</h3>
              <p className="text-sm font-medium text-muted-foreground">AI Assistant</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <h3 className="text-4xl font-bold text-primary">99.9%</h3>
              <p className="text-sm font-medium text-muted-foreground">Uptime</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <h3 className="text-4xl font-bold text-primary">50%</h3>
              <p className="text-sm font-medium text-muted-foreground">Faster</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
