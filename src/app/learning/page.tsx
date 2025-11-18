
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { GraduationCap, Award, Briefcase, ChevronRight } from 'lucide-react';

const benefits = [
    {
        icon: <GraduationCap className="h-10 w-10 text-primary" />,
        title: "Master In-Demand Skills",
        description: "Learn to build, customize, and innovate on an AI-native OS. Our curriculum is designed to put you at the forefront of technology."
    },
    {
        icon: <Award className="h-10 w-10 text-primary" />,
        title: "Earn a Professional Certificate",
        description: "Validate your expertise with a ZebroldOS certification, a credential recognized by our partners and the tech industry."
    },
    {
        icon: <Briefcase className="h-10 w-10 text-primary" />,
        title: "Accelerate Your Career",
        description: "Certified learners get priority access to job openings at Zebrold and our network of partner companies."
    }
];

const courses = [
    {
        level: "Beginner",
        title: "Introduction to ZebroldOS",
        description: "Understand the core concepts, architecture, and philosophy behind the world's most advanced AI-integrated operating system.",
        modules: 8,
        duration: "4 weeks",
        href: "/learning/beginner",
    },
    {
        level: "Intermediate",
        title: "Developing Applications for ZebroldOS Mobile",
        description: "A hands-on course on building responsive, AI-powered applications for the ZebroldOS mobile platform using our native SDK.",
        modules: 12,
        duration: "8 weeks",
        href: "/learning/intermediate",
    },
    {
        level: "Advanced",
        title: "Advanced AI: Customizing the Zebrold Core",
        description: "Dive deep into the Zebrold AI core. Learn to create custom conversational agents, computer vision models, and automated workflows.",
        modules: 16,
        duration: "12 weeks",
        href: "/learning/advanced",
    },
     {
        level: "Expert",
        title: "ZebroldOS for Automotive: System Integration",
        description: "A specialized course for engineers on integrating ZebroldOS into next-generation software-defined vehicles.",
        modules: 20,
        duration: "16 weeks",
        href: "/learning/expert",
    }
]

export default function LearningPage() {
  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      <section className="flex flex-col items-center justify-center p-6 text-center md:p-10 pt-24 md:pt-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4">
            <h1 className="text-5xl font-extralight tracking-tight sm:text-6xl md:text-7xl/none">
              Learn and Grow with Zebrold
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Master the technology of tomorrow. Our courses provide the skills you need to innovate, a certificate to prove it, and a direct path to a career with us.
            </p>
            <Button asChild size="lg">
                <Link href="#courses">Explore Courses</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full border-t p-6 md:p-10">
        <div className="container px-4 md:px-6">
            <div className="grid gap-12 md:grid-cols-3">
                {benefits.map((benefit) => (
                    <div key={benefit.title} className="flex flex-col items-center gap-4 text-center">
                        {benefit.icon}
                        <h3 className="text-xl font-medium">{benefit.title}</h3>
                        <p className="max-w-2xl text-muted-foreground">{benefit.description}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      <section id="courses" className="w-full border-t bg-muted/30 p-6 md:p-10">
        <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center mb-12">
                <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl">
                    Our Curriculum
                </h2>
                <p className="max-w-[700px] text-muted-foreground md:text-lg">
                    From foundational knowledge to expert-level integration, our learning paths are designed for every skill level.
                </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
                {courses.map((course) => (
                    <Link href={course.href} key={course.title} className="block group">
                        <Card className="flex flex-col h-full transition-all duration-300 group-hover:border-primary group-hover:shadow-lg">
                            <CardHeader>
                                <Badge variant="secondary" className="w-fit">{course.level}</Badge>
                                <CardTitle className="mt-2">{course.title}</CardTitle>
                                <CardDescription>{course.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow flex flex-col justify-end">
                                <div className="flex justify-between text-sm text-muted-foreground mt-4">
                                    <span>{course.modules} Modules</span>
                                    <span>{course.duration}</span>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
      </section>

      <section className="w-full border-t p-6 md:p-10">
        <div className="container mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl">
                Your Future Starts Here
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground mx-auto">
                Completing our advanced courses and earning a certificate doesn't just give you skills—it makes you a prime candidate for a career at Zebrold. We actively recruit from our pool of certified developers.
            </p>
            <Button asChild className="mt-6" size="lg">
                <Link href="/apply">Apply for a Job <ChevronRight className="h-4 w-4" /></Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
