
'use client';

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { href: '/automobiles', label: 'Automobiles' },
  { href: '/mobiles', label: 'Mobiles' },
  { href: '/#about', label: 'About' },
  { href: '/#download', label: 'Download' },
  { href: '/login', label: 'Login' },
  { href: '/signup', label: 'Sign Up' },
];

export default function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full p-4 md:p-6">
      <div className="relative h-16 w-full">
        <div className="absolute left-0 top-0">
            <Link href="/" className="flex h-12 items-center border border-border bg-background/50 px-6 backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground">
              <span className="text-lg font-medium tracking-tight">ZebroldOS</span>
            </Link>
        </div>
        <div className="absolute right-0 top-8">
            <Sheet>
            <SheetTrigger asChild>
                <Button
                variant="outline"
                className="flex h-12 items-center gap-2 border border-border bg-background/50 px-6 backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                Menu <Menu className="h-4 w-4" />
                </Button>
            </SheetTrigger>
            <SheetContent
                side="left"
                className="w-full border-none bg-background/80 p-0 backdrop-blur-sm"
            >
                <div className="flex h-full flex-col">
                <div className="flex items-center justify-between p-4 md:p-6">
                    <Link
                    href="/"
                    className="text-lg font-medium tracking-tight"
                    >
                    ZebroldOS
                    </Link>
                    <SheetClose asChild>
                    <Button variant="ghost" size="icon">
                        <X className="h-5 w-5" />
                        <span className="sr-only">Close menu</span>
                    </Button>
                    </SheetClose>
                </div>
                <nav className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
                    {navLinks.map((link) => (
                    <SheetClose key={link.href} asChild>
                        <Link
                        href={link.href}
                        className="text-4xl font-light tracking-tight text-foreground transition-colors hover:text-primary"
                        >
                        {link.label}
                        </Link>
                    </SheetClose>
                    ))}
                </nav>
                </div>
            </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
