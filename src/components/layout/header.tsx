
'use client';

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Menu, MapPin, X } from 'lucide-react';
import Link from 'next/link';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

const navSections = [
  {
    title: 'About',
    links: [
      { href: '/#about', label: 'About Zebrold' },
      { href: '/locations', label: 'Locations' },
      { href: '/blog', label: 'Blog' },
      { href: '/investor-relations', label: 'Investor Relations' },
      { href: '/press', label: 'Press' },
    ],
  },
  {
    title: 'Careers',
    links: [
      { href: '/apply', label: 'Apply for a Job' },
      { href: '/experience', label: 'Share Your Experience' },
    ],
  },
  {
    title: 'Products',
    links: [
      { href: '/automobiles', label: 'Automobiles' },
      { href: '/mobiles', label: 'Mobiles' },
      { href: '/quantum', label: 'Quantum' },
      { href: '/#download', label: 'Download' },
    ],
  },
  {
    title: 'Learning',
    links: [
      { href: '/learning', label: 'Learning Center' },
      { href: '/learning/beginner', label: 'Beginner Course' },
      { href: '/learning/intermediate', label: 'Intermediate Course' },
    ],
  },
  {
      title: 'Account',
      links: [
        { href: '/login', label: 'Login' },
        { href: '/signup', label: 'Sign Up' },
        { href: '/dashboard', label: 'Dashboard' },
      ]
  }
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
            <SheetContent side="right" className="h-full w-full bg-background/95 backdrop-blur-sm p-8 md:p-12 overflow-y-auto">
              <VisuallyHidden>
                <SheetTitle>Main Navigation Menu</SheetTitle>
                <SheetDescription>
                  Navigate through the main sections of the Zebrold website.
                </SheetDescription>
              </VisuallyHidden>
                <div className="flex justify-between items-start mb-16">
                     <Link
                        href="/"
                        className="transition-colors hover:text-primary"
                    >
                        <span className="text-3xl font-medium tracking-tight">Zebrold</span>
                    </Link>
                    <SheetClose asChild>
                        <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full">
                            <X className="h-6 w-6" />
                        </Button>
                    </SheetClose>
                </div>
                <nav className="flex flex-col gap-8 max-w-2xl mx-auto">
                  {navSections.map((section) => (
                    <div key={section.title} className="flex flex-col gap-4">
                      <h3 className="text-sm font-semibold uppercase text-muted-foreground tracking-wider">{section.title}</h3>
                      <div className="flex flex-col items-stretch gap-2">
                          {section.links.map((link) => (
                              <SheetClose key={link.href} asChild>
                              <Link
                                  href={link.href}
                                  className="flex items-center justify-between rounded-lg border p-4 text-xl font-light text-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground focus:outline-none"
                              >
                                  <span>{link.label}</span>
                                  <span>→</span>
                              </Link>
                              </SheetClose>
                          ))}
                      </div>
                      <Separator className="last-of-type:hidden" />
                    </div>
                  ))}
                </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
