
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, BookOpen, FileText, Edit } from "lucide-react";

const modules = [
    { title: "Module 1: The Vision of ZebroldOS", description: "Understanding the why behind AI-integration." },
    { title: "Module 2: Core Architecture", description: "A high-level look at the components of the OS." },
    { title: "Module 3: The AI Engine", description: "How ZebroldOS learns and predicts." },
    { title: "Module 4: Setting Up Your Dev Environment", description: "Tools and setup for building on ZebroldOS." },
    { title: "Module 5: Your First 'Hello, World' App", description: "Basic application development." },
    { title: "Module 6: Understanding the UI Kit", description: "Introduction to the native component library." },
    { title: "Module 7: On-Device vs. Cloud AI", description: "Exploring the security and privacy model." },
    { title: "Module 8: Course Review and Next Steps", description: "Preparing for the next level." },
];

export default function BeginnerCoursePage() {
    return (
        <div className="container mx-auto max-w-5xl p-4 md:p-8 pt-24 md:pt-32">
            <div className="text-center mb-12">
                <h1 className="text-5xl font-extralight tracking-tight">Introduction to ZebroldOS</h1>
                <p className="max-w-[700px] text-muted-foreground md:text-lg mx-auto mt-4">
                    Understand the core concepts, architecture, and philosophy behind the world's most advanced AI-integrated operating system.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column - Modules */}
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Course Modules</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {modules.map((module, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                                        {index + 1}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">{module.title}</h3>
                                        <p className="text-sm text-muted-foreground">{module.description}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column - Materials, Exam, Enrollment */}
                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><BookOpen className="h-5 w-5"/> Learning Materials</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p className="text-muted-foreground">Access comprehensive notes, code samples, and supplemental resources for each module.</p>
                            <Button variant="outline" className="w-full">Download Notes</Button>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Edit className="h-5 w-5"/> Final Exam</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p className="text-muted-foreground">Test your knowledge with a final exam to earn your certificate.</p>
                             <Button variant="outline" className="w-full" disabled>Exam (Complete Modules First)</Button>
                        </CardContent>
                    </Card>
                     <Card className="bg-primary text-primary-foreground">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><CheckCircle className="h-5 w-5"/> Enroll Now</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="mb-4">Start your journey into the future of operating systems today.</p>
                             <Button variant="secondary" className="w-full">Enroll in Course</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
