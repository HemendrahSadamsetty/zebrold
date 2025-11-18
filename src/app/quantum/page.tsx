
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Atom, BrainCircuit, ShieldCheck, AreaChart } from 'lucide-react';

const features = [
    {
        icon: <BrainCircuit className="h-8 w-8 text-muted-foreground" />,
        title: 'Unprecedented Computational Power',
        description: 'Solving problems that are impossible for even the most powerful classical supercomputers, from drug discovery to materials science.',
    },
    {
        icon: <ShieldCheck className="h-8 w-8 text-muted-foreground" />,
        title: 'Quantum-Secured Communication',
        description: 'Developing unbreachable communication networks based on the fundamental principles of quantum mechanics.',
    },
    {
        icon: <AreaChart className="h-8 w-8 text-muted-foreground" />,
        title: 'Complex System Simulation',
        description: 'Accurately modeling complex financial markets, climate systems, and molecular interactions with unparalleled precision.',
    },
]

export default function QuantumPage() {
  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      <section className="flex min-h-[calc(100vh-64px)] flex-1 flex-col items-center justify-center p-6 text-center md:p-10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
             <div className="p-4 bg-muted rounded-full">
                <Atom className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-5xl font-extralight tracking-tight sm:text-6xl md:text-7xl/none">
              Zebrold Quantum
            </h1>
            <p className="max-w-[800px] text-muted-foreground md:text-xl">
              We are not just building faster computers; we are engineering a new reality. Zebrold Quantum is our commitment to pioneering the next leap in computation, developing world-changing features that will shape the future for generations to come.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full border-t bg-muted/30 p-6 md:p-10">
        <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">
                Redefining What's Possible
            </h2>
            <p className="mt-4 max-w-3xl text-muted-foreground mx-auto md:text-lg">
                The principles of quantum mechanics offer the potential to unlock solutions to humanity's most complex challenges. At Zebrold, we are moving beyond theoretical research and building the hardware and software that will power this new world. Our mission is to democratize quantum computing, making its power accessible to researchers, businesses, and innovators everywhere.
            </p>
        </div>
      </section>

      <section
        className="flex w-full flex-col items-center border-t p-6 text-center md:p-10"
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
              Core Technologies in Development
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Our research is focused on creating tangible, world-changing features.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="text-left flex flex-col gap-4 rounded-lg">
                  {feature.icon}
                  <h3 className="text-xl font-medium">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

       <section className="w-full border-t p-6 md:p-10">
        <div className="container mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">
                Shape the Future With Us
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground mx-auto">
                The quantum revolution is just beginning. We are seeking visionaries, scientists, and engineers to join us on this journey. If you are driven to solve the impossible, we invite you to connect with us.
            </p>
            <Button asChild className="mt-6" size="lg">
                <Link href="/apply">Join Our Team</Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
