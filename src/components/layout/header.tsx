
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
  { href: '/#about', label: 'About' },
  { href: '/#download', label: 'Download' },
  { href: '/locations', label: 'Locations' },
  { href: '/experience', label: 'Share Experience' },
  { href: '/apply', label: 'Apply for Jobs' },
  { href: '/login', label: 'Login' },
  { href: '/signup', label: 'Sign Up' },
];

export default function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full p-4 md:p-6">
      <div className="relative h-16 w-full">
        <div className="absolute left-0 top-0 flex h-12 items-center px-6">
          <Link
            href="/"
            className="transition-colors hover:text-primary"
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
            <DialogContent className="w-full max-w-xs bg-background/90 backdrop-blur-sm">
                <nav className="flex flex-col items-stretch justify-center gap-2 text-center p-4">
                  {navLinks.map((link) => (
                    <DialogClose key={link.href} asChild>
                      <Link
                        href={link.href}
                        className="rounded-md border p-4 text-xl font-light tracking-tight text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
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
