import Link from 'next/link';
import { BrainCircuit, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-border/40 bg-background/95 px-4 backdrop-blur-sm lg:px-6">
      <div className="container mx-auto flex h-full items-center">
        <Link href="/" className="flex items-center justify-center gap-2" prefetch={false}>
          <BrainCircuit className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg font-bold text-foreground">ZebroldOS</span>
        </Link>
        <nav className="ml-10 hidden items-center gap-6 md:flex">
          <Link
            href="/#ai-capabilities"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            prefetch={false}
          >
            AI Capabilities
          </Link>
          <Link
            href="/automobiles"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            prefetch={false}
          >
            Automobiles
          </Link>
          <Link
            href="/mobiles"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            prefetch={false}
          >
            Mobiles
          </Link>
          <Link
            href="/#about"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            prefetch={false}
          >
            About
          </Link>
        </nav>
        <div className="ml-auto">
          <Button asChild>
            <Link href="/#download">
              <Download className="mr-2 h-4 w-4" />
              Download
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
