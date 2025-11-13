
'use client';

import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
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
          <Link
            href="/"
            className="flex h-12 items-center border border-border bg-background/50 px-6 backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <span className="text-lg font-medium tracking-tight">ZebroldOS</span>
          </Link>
        </div>
        <div className="absolute right-0 top-8">
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="flex h-12 items-center gap-2 border border-border bg-background/50 px-6 backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Menu <Menu className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="w-full max-w-sm bg-background/80 backdrop-blur-sm">
                <nav className="flex flex-col items-center justify-center gap-4 text-center p-8">
                  {navLinks.map((link) => (
                    <DialogClose key={link.href} asChild>
                      <Link
                        href={link.href}
                        className="text-2xl font-light tracking-tight text-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </DialogClose>
                  ))}
                </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
