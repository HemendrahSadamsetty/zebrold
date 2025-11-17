
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    image: {
        src: 'https://picsum.photos/seed/blog1/800/600',
        hint: 'abstract technology',
    },
    category: 'Artificial Intelligence',
    title: 'The Future is Conversational: How ZebroldOS is Redefining the User Interface',
    excerpt: 'Explore how natural language processing and AI are at the core of the ZebroldOS experience, making technology more accessible and intuitive than ever before.',
    author: 'Hemendrah Kumar',
    date: 'October 26, 2025',
    href: '#',
  },
  {
    image: {
        src: 'https://picsum.photos/seed/blog2/800/600',
        hint: 'automotive technology',
    },
    category: 'Automotive',
    title: 'Inside the Software-Defined Vehicle: A Revolution on Wheels',
    excerpt: 'The automotive industry is undergoing its biggest transformation in a century. We dive into how ZebroldOS for Automobiles is leading the charge.',
    author: 'Jane Doe',
    date: 'October 21, 2025',
    href: '#',
  },
  {
    image: {
        src: 'https://picsum.photos/seed/blog3/800/600',
        hint: 'mobile phone',
    },
    category: 'Security',
    title: 'On-Device AI: Your Data, Your Privacy, Your Control',
    excerpt: 'Learn how ZebroldOS leverages on-device processing to provide powerful AI features without compromising your personal data. Security is not an afterthought; it\'s the foundation.',
    author: 'John Smith',
    date: 'October 15, 2025',
    href: '#',
  },
   {
    image: {
        src: 'https://picsum.photos/seed/blog4/800/600',
        hint: 'server infrastructure',
    },
    category: 'Developer',
    title: 'Building on ZebroldOS: A New Era for Developers',
    excerpt: 'Discover the powerful APIs, SDKs, and tools that make developing for the Zebrold ecosystem a seamless and rewarding experience for creators.',
    author: 'Emily White',
    date: 'October 10, 2025',
    href: '#',
  },
   {
    image: {
        src: 'https://picsum.photos/seed/blog5/800/600',
        hint: 'global connection',
    },
    category: 'Company News',
    title: 'Zebrold\'s Global Expansion: New Offices, New Opportunities',
    excerpt: 'We are thrilled to announce the opening of our new branches in Frankfurt and Seoul, strengthening our commitment to global innovation.',
    author: 'Hemendrah Kumar',
    date: 'October 5, 2025',
    href: '#',
  },
   {
    image: {
        src: 'https://picsum.photos/seed/blog6/800/600',
        hint: 'sustainable technology',
    },
    category: 'Sustainability',
    title: 'Coding a Greener Future: Our Commitment to Sustainability',
    excerpt: 'Technology and sustainability can go hand-in-hand. Read about our latest initiatives to reduce our carbon footprint and build a more sustainable future.',
    author: 'Carlos Green',
    date: 'September 28, 2025',
    href: '#',
  },
];

export default function BlogPage() {
  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      <section className="flex flex-col items-center p-6 pt-24 text-center md:p-10 md:pt-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-5xl font-extralight tracking-tight sm:text-6xl md:text-7xl/none">
              ZebroldOS Blog
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              News, updates, and stories about the future of AI-integrated operating systems.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full p-6 md:p-10">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Card key={post.title} className="flex flex-col overflow-hidden rounded-lg shadow-lg transition-transform hover:scale-105">
                <div className="relative h-56 w-full">
                    <Image
                        src={post.image.src}
                        alt={post.title}
                        fill
                        className="object-cover"
                        data-ai-hint={post.image.hint}
                    />
                </div>
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">{post.category}</Badge>
                  <h2 className="mt-2 text-xl font-semibold leading-tight text-left">{post.title}</h2>
                </CardHeader>
                <CardContent className="flex-grow text-left">
                  <p className="text-muted-foreground">{post.excerpt}</p>
                </CardContent>
                <CardFooter className="flex flex-col items-start gap-4">
                    <div className="text-sm text-muted-foreground">
                        <span>By {post.author}</span> &bull; <span>{post.date}</span>
                    </div>
                    <Link href={post.href} className="flex items-center gap-2 font-semibold text-primary hover:underline">
                        Read More <ArrowRight className="h-4 w-4" />
                    </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
