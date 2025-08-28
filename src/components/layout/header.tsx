import Link from 'next/link';
import { Bot } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 h-14 w-full border-b bg-card/80 px-4 backdrop-blur-sm lg:px-6">
      <div className="flex h-full items-center">
        <Link href="/" className="flex items-center justify-center gap-2" prefetch={false}>
          <Bot className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg text-foreground">Zebrold OS</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            href="#features"
            className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
            prefetch={false}
          >
            Features
          </Link>
          <Link
            href="#generator"
            className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
            prefetch={false}
          >
            AI Generator
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
            prefetch={false}
          >
            Documentation
          </Link>
        </nav>
      </div>
    </header>
  );
}
