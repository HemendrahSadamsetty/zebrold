
'use client';

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { href: '/automobiles', label: 'Automobiles' },
  { href: '/mobiles', label: 'Mobiles' },
  { href: '/#about', label: 'About' },
  { href: '/#download', label: 'Download' },
];

export default function Header() {
  return (
    <header className="absolute left-0 top-0 z-50 w-full p-4 md:p-10">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-lg font-medium">
          ZebroldOS
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="gap-2 rounded-full">
              Menu <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <div className="flex h-full flex-col p-6">
              <nav className="mt-12 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-2xl font-light tracking-tight text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
