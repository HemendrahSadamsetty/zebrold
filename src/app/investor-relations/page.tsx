
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function InvestorRelationsPage() {
  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      <section className="flex min-h-[calc(80vh-64px)] flex-1 flex-col items-center justify-center p-6 text-center md:p-10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-5xl font-extralight tracking-tight sm:text-6xl md:text-7xl/none">
              Investor Relations
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Information for our investors, including financial reports, stock information, and company news.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full border-t bg-muted/30 p-6 md:p-10">
        <div className="container mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">
                Partner with Zebrold
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground mx-auto">
                We are building the future of technology and are looking for partners who share our vision. If you are interested in investing in Zebrold and growing with us, we would love to hear from you.
            </p>
            <Button asChild className="mt-6" size="lg">
                <Link href="/contact">Contact Us</Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
