
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, BookOpen, FileText, Edit, Zap } from "lucide-react";

const modules = [
    "The Philosophy of AI Integration",
    "Neural Network Basics in ZebroldOS",
    "Training Custom Vision Models",
    "Natural Language Processing (NLP) Engine",
    "Building Custom Conversational Agents",
    "Automated Workflow Creation with AI",
    "Predictive Analytics and User Behavior",
    "Ethical AI and Bias Mitigation",
    "Optimizing AI Models for On-Device Performance",
    "Advanced Debugging for AI Systems",
    "Inter-App AI Communication",
    "Real-time Data Processing with AI",
    "Security for AI-Powered Applications",
    "Capstone Project: An Intelligent System",
    "Preparing for the Expert Level",
    "Final Examination",
];

export default function AdvancedCoursePage() {
    return (
        <div className="container mx-auto max-w-5xl p-4 md:p-8 pt-24 md:pt-32">
            <div className="text-center mb-12">
                <h1 className="text-5xl font-extralight tracking-tight">Advanced AI: Customizing the Zebrold Core</h1>
                <p className="max-w-[700px] text-muted-foreground md:text-lg mx-auto mt-4">
                    Dive deep into the Zebrold AI core. Learn to create custom conversational agents, computer vision models, and automated workflows.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Course Modules</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <ul className="grid grid-cols-2 gap-x-4 gap-y-2 list-disc list-inside">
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
                            <p className="text-muted-foreground">Download advanced research papers, technical docs, and project starters.</p>
                            <Button variant="outline" className="w-full">Access Resources</Button>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Edit className="h-5 w-5"/> Capstone & Exam</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p className="text-muted-foreground">Demonstrate your mastery by building an intelligent system from the ground up.</p>
                             <Button variant="outline" className="w-full" disabled>Submit Capstone</Button>
                        </CardContent>
                    </Card>
                     <Card className="bg-primary text-primary-foreground">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Zap className="h-5 w-5"/> Become an AI Expert</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="mb-4">Master the Zebrold AI core and build the next generation of intelligent applications.</p>
                             <Button variant="secondary" className="w-full">Enroll in Course</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
