
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, BookOpen, FileText, Edit, Award } from "lucide-react";

const modules = [
    "The Future of Software-Defined Vehicles",
    "ZebroldOS Automotive Architecture",
    "CAN Bus Integration and Vehicle Data",
    "Real-Time Operating System (RTOS) Principles",
    "Advanced Driver-Assistance Systems (ADAS) Integration",
    "Building In-Vehicle Infotainment (IVI) Systems",
    "Customizing the Digital Cockpit",
    "Vehicle-to-Everything (V2X) Communication",
    "Cybersecurity in Automotive Systems",
    "Functional Safety (ISO 26262) Compliance",
    "Over-the-Air (OTA) Updates and Fleet Management",
    "Simulation and Virtual Testing Environments",
    "Hardware Abstraction Layer (HAL) Customization",
    "AI for Predictive Maintenance and Driver Monitoring",
    "Certification and Homologation Processes",
    "Final Project: Full System Integration",
];

export default function ExpertCoursePage() {
    return (
        <div className="container mx-auto max-w-5xl p-4 md:p-8 pt-24 md:pt-32">
            <div className="text-center mb-12">
                <h1 className="text-5xl font-extralight tracking-tight">ZebroldOS for Automotive: System Integration</h1>
                <p className="max-w-[700px] text-muted-foreground md:text-lg mx-auto mt-4">
                   A specialized course for engineers on integrating ZebroldOS into next-generation software-defined vehicles.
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
                            <CardTitle className="flex items-center gap-2"><BookOpen className="h-5 w-5"/> Engineering Docs</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p className="text-muted-foreground">Access detailed schematics, integration guides, and compliance documentation.</p>
                            <Button variant="outline" className="w-full">Access Documentation</Button>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Edit className="h-5 w-5"/> Certification Project</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p className="text-muted-foreground">Complete a full system integration project to earn your expert certification.</p>
                             <Button variant="outline" className="w-full" disabled>Submit Project</Button>
                        </CardContent>
                    </Card>
                     <Card className="bg-primary text-primary-foreground">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Award className="h-5 w-5"/> Apply for Certification</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="mb-4">Become one of the few certified ZebroldOS automotive integration experts.</p>
                             <Button variant="secondary" className="w-full">Apply (Approval Required)</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
