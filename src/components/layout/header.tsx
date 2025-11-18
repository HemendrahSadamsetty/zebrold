
'use client';

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu, MapPin } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { href: '/#about', label: 'About' },
  { href: '/#download', label: 'Download' },
  { href: '/locations', label: 'Locations' },
  { href: '/learning', label: 'Learning' },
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
            <span className="text-3xl font-medium tracking-tight">Zebrold</span>
          </Link>
        </div>
        <div className="absolute right-0 top-8 flex items-center gap-2">
            <Button
                asChild
                variant="outline"
                className="flex h-12 items-center gap-2 border border-border bg-background/50 px-6 backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground"
            >
                <Link href="/locations">
                    View Locations <MapPin className="h-4 w-4" />
                </Link>
            </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="flex h-12 items-center gap-2 border border-border bg-background/50 px-6 backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Menu <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm bg-background/90 backdrop-blur-sm p-8">
                <nav className="flex flex-col items-stretch justify-center gap-2 text-center h-full">
                  {navLinks.map((link) => (
                    <SheetClose key={link.href} asChild>
                      <Link
                        href={link.href}
                        className="rounded-md border p-4 text-xl font-light tracking-tight text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
