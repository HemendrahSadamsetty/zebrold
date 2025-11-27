
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';

const sidebarNavLinks = [
  { href: '#', label: 'Technology home' },
  { href: '/quantum', label: 'Quantum computing' },
  { href: '#', label: 'Cloud devices' },
  { href: '#', label: 'Reservoir computing' },
  { href: '#', label: 'Remote sensing' },
  { href: '#', label: 'Imaging' },
  { href: '#', label: 'Quantum cybersecurity' },
];

export default function QuantumPage() {
  return (
    <div className="flex min-h-screen bg-white text-gray-900">
      <aside className="w-64 flex-shrink-0 bg-white p-8 pt-24 border-r">
        <h2 className="text-lg font-bold text-purple-800 mb-8">Technology</h2>
        <nav>
          <ul>
            {sidebarNavLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`block py-2 text-sm ${
                    link.href === '/quantum'
                      ? 'bg-gray-100 font-semibold text-gray-900 rounded-md px-3'
                      : 'text-gray-600 hover:text-gray-900 px-3'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="flex-1 p-8 md:p-16 pt-24">
        <div className="max-w-4xl">
          <h1 className="text-4xl font-bold mb-8">Technology</h1>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold">One technology, many applications</h2>
              <p className="text-gray-600 leading-relaxed">
                Using quantum optics and nanophotonics to solve real world problems is a new and
                emerging field with new applications constantly being discovered. We are exploring{' '}
                <strong className="font-semibold text-gray-800">high performance computing</strong>,{' '}
                <strong className="font-semibold text-gray-800">cybersecurity</strong>,{' '}
                <strong className="font-semibold text-gray-800">imaging</strong>, and{' '}
                <strong className="font-semibold text-gray-800">sensing</strong> all from this same
                starting point.
              </p>
              <Button variant="outline" className="bg-gray-200 hover:bg-gray-300 text-gray-800 border-gray-300">
                See the applications <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center justify-center">
              <svg
                width="250"
                height="250"
                viewBox="0 0 200 200"
                className="text-gray-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                {/* Simplified server rack illustration */}
                {[0, 1, 2].map((i) => (
                    <g key={i} transform={`translate(${i * 20}, ${i * 10})`}>
                        <rect x="30" y="20" width="100" height="150" rx="5" className="opacity-50" />
                        {[...Array(6)].map((_, j) => (
                            <g key={j}>
                                <rect x="40" y={35 + j * 20} width="80" height="10" rx="2" />
                                <circle cx="50" cy={40 + j * 20} r="2" fill="currentColor" className="text-gray-400" />
                                <line x1="65" x2="110" y1={40 + j*20} y2={40+j*20} strokeWidth="2" className="stroke-current text-gray-400/50" />
                            </g>
                        ))}
                    </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
