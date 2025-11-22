
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, BookOpen, Edit } from "lucide-react";
import Link from 'next/link';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { CheckoutForm } from '@/components/CheckoutForm';
import { useState } from 'react';

// This is your test publishable key.
const stripePromise = loadStripe('pk_test_51PbydDGP1sODfTtcYj6f3y4N4t5fH3c8d9e7f6a5b4c3d2e1f0g9h8i7j6k5l4m3n2o1');


const modules = [
    { 
        title: "Module 1: The Vision of ZebroldOS", 
        description: "Understanding the why behind AI-integration.",
        notes: "This module introduces the core philosophy of ZebroldOS. We explore how integrating AI at the operating system level creates a more intuitive, predictive, and efficient user experience. We'll cover the history of operating systems and the paradigm shift that on-device AI represents."
    },
    { 
        title: "Module 2: Core Architecture", 
        description: "A high-level look at the components of the OS.",
        notes: "Discover the building blocks of ZebroldOS. This includes the kernel, the AI sub-system, the application framework, and the security layers. You'll gain a high-level understanding of how these components interact to create a seamless experience."
    },
    { 
        title: "Module 3: The AI Engine", 
        description: "How ZebroldOS learns and predicts.",
        notes: "A deep dive into the heart of ZebroldOS. Learn about the neural networks, data models, and learning algorithms that power the AI engine. We discuss how the OS learns from user behavior in a privacy-preserving way to make predictions and suggestions."
    },
    { 
        title: "Module 4: Setting Up Your Dev Environment", 
        description: "Tools and setup for building on ZebroldOS.",
        notes: "Get ready to build! This module guides you through installing the ZebroldOS SDK, configuring your editor, and setting up the emulator. We'll ensure your development environment is optimized for a smooth workflow."
    },
    { 
        title: "Module 5: Your First 'Hello, World' App", 
        description: "Basic application development.",
        notes: "It's time to code. In this hands-on module, you will create your first simple application for ZebroldOS. We'll cover the basic project structure, the entry point of an application, and how to run it on the emulator."
    },
    { 
        title: "Module 6: Understanding the UI Kit", 
        description: "Introduction to the native component library.",
        notes: "Learn how to build beautiful and responsive user interfaces with the native ZebroldOS UI kit. We'll cover common components like buttons, lists, and navigation elements, and how to style them to match the OS aesthetic."
    },
    { 
        title: "Module 7: On-Device vs. Cloud AI", 
        description: "Exploring the security and privacy model.",
        notes: "Security is paramount. This module explains the hybrid AI model of ZebroldOS, detailing what processing happens on-device for privacy and speed, and what tasks are handled by the cloud. We'll discuss the benefits of this approach for user data protection."
    },
    { 
        title: "Module 8: Course Review and Next Steps", 
        description: "Preparing for the next level.",
        notes: "In this final module, we'll review the key concepts covered in the course. We'll also provide a roadmap for your continued learning journey, pointing you to resources and the intermediate-level course to further develop your skills."
    },
];

export default function BeginnerCoursePage() {
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const coursePrice = 2700; // Example price
    const courseTitle = "Introduction to ZebroldOS";

    const handlePaymentSuccess = () => {
        setIsEnrolled(true);
        setIsDialogOpen(false);
    };

    return (
        <div className="container mx-auto max-w-5xl p-4 md:p-8 pt-24 md:pt-32">
            <div className="text-center mb-12">
                <h1 className="text-5xl font-extralight tracking-tight">{courseTitle}</h1>
                <p className="max-w-[700px] text-muted-foreground md:text-lg mx-auto mt-4">
                    Understand the core concepts, architecture, and philosophy behind the world's most advanced AI-integrated operating system.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Course Modules</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <Accordion type="single" collapsible className="w-full">
                                {modules.map((module, index) => (
                                    <AccordionItem value={`item-${index}`} key={module.title}>
                                        <AccordionTrigger>
                                            <div className="flex items-start gap-4 text-left">
                                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                                                    {index + 1}
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold">{module.title}</h3>
                                                    <p className="text-sm text-muted-foreground">{module.description}</p>
                                                </div>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="pl-16">
                                            <p className="text-muted-foreground">{module.notes}</p>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><BookOpen className="h-5 w-5"/> Learning Materials</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p className="text-muted-foreground">Access comprehensive notes, code samples, and supplemental resources for each module.</p>
                            <Button variant="outline" className="w-full" asChild>
                                <Link href="/learning/beginner/notes">Access Course Notes</Link>
                            </Button>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Edit className="h-5 w-5"/> Final Exam</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p className="text-muted-foreground">Test your knowledge with a final exam to earn your certificate.</p>
                             <Button variant="outline" className="w-full" disabled={!isEnrolled}>Exam (Enroll First)</Button>
                        </CardContent>
                    </Card>
                     <Card className="bg-primary text-primary-foreground">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><CheckCircle className="h-5 w-5"/> Enroll Now</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="mb-4">Start your journey into artificial intelligence and machine learning for only ₹{coursePrice}.</p>
                            {isEnrolled ? (
                                <Button variant="secondary" className="w-full" disabled>Enrolled</Button>
                            ) : (
                                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                                    <DialogTrigger asChild>
                                        <Button variant="secondary" className="w-full">Enroll in Course</Button>
                                    </DialogTrigger>
                                    <DialogContent className="sm:max-w-[425px]">
                                        <Elements stripe={stripePromise}>
                                            <CheckoutForm 
                                                courseTitle={courseTitle}
                                                coursePrice={coursePrice}
                                                onPaymentSuccess={handlePaymentSuccess} 
                                            />
                                        </Elements>
                                    </DialogContent>
                                </Dialog>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
