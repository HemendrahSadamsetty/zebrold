
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, BookOpen, FileText, Edit } from "lucide-react";

const modules = [
    "Recap of ZebroldOS Fundamentals",
    "Deep Dive into the Mobile SDK",
    "State Management and Data Flow",
    "Building Responsive Layouts for All Devices",
    "Integrating with Native Device APIs (Camera, GPS)",
    "Using the On-Device AI for Personalization",
    "Networking and API Communication",
    "Debugging and Performance Profiling",
    "Publishing Your App to the Zebrold Store",
    "Advanced UI/UX Principles",
    "Working with Background Tasks",
    "Final Project: Build a Complete Application",
];

export default function IntermediateCoursePage() {
    return (
        <div className="container mx-auto max-w-5xl p-4 md:p-8 pt-24 md:pt-32">
            <div className="text-center mb-12">
                <h1 className="text-5xl font-extralight tracking-tight">Developing Applications for ZebroldOS Mobile</h1>
                <p className="max-w-[700px] text-muted-foreground md:text-lg mx-auto mt-4">
                    A hands-on course on building responsive, AI-powered applications for the ZebroldOS mobile platform using our native SDK.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Course Modules</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <ul className="list-disc list-inside space-y-2">
                                {modules.map((module, index) => (
                                    <li key={index}>{module}</li>
                                ))}
                            </ul>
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
                            <Button variant="outline" className="w-full">Download Notes</Button>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Edit className="h-5 w-5"/> Final Exam & Project</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p className="text-muted-foreground">Submit your final project and pass the exam to earn your certificate.</p>
                             <Button variant="outline" className="w-full" disabled>Submit (Complete Modules First)</Button>
                        </CardContent>
                    </Card>
                     <Card className="bg-primary text-primary-foreground">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><CheckCircle className="h-5 w-5"/> Enroll Now</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="mb-4">Take the next step in becoming a certified ZebroldOS developer.</p>
                             <Button variant="secondary" className="w-full">Enroll in Course</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
