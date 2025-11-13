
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
    <header className="absolute left-0 top-0 z-50 w-full p-4 md:p-6">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="text-lg font-medium tracking-tight">
          ZebroldOS
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="secondary" className="gap-2 rounded-full px-4">
              Menu <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <div className="flex h-full flex-col p-6">
              <nav className="mt-12 flex flex-col items-center justify-center gap-4 text-center flex-1">
                {navLinks.map((link) => (
                  <SheetClose key={link.href} asChild>
                    <Link
                      href={link.href}
                      className="text-3xl font-light tracking-tight text-foreground transition-colors hover:text-primary"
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
    </header>
  );
}
