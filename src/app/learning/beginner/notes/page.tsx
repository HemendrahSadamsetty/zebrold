
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const notes = [
    {
        module: "Module 1: The Vision of ZebroldOS",
        content: [
            "**Core Philosophy:** ZebroldOS integrates AI at the fundamental level of the operating system, shifting the paradigm from reactive tools to a proactive, predictive computing environment.",
            "**User Experience Goals:** The primary goal is to make technology feel more natural and intuitive. The OS should anticipate user needs, automate repetitive tasks, and provide context-aware assistance without explicit commands.",
            "**Historical Context:** Traditional operating systems (like UNIX, Windows, macOS) were designed for a different era of computing. They act as resource managers. ZebroldOS is designed as an intelligent partner.",
        ],
    },
    {
        module: "Module 2: Core Architecture",
        content: [
            "**The Kernel:** Based on a modern microkernel design for security and stability. Key services run in isolated processes.",
            "**AI Sub-system (The 'Zebrold Core'):** This is the brain. It's a collection of services responsible for machine learning, data processing, and prediction. It operates in a sandboxed environment.",
            "**Application Framework:** Provides APIs for developers to interact with the AI Core, enabling apps to become 'intelligent'.",
            "**Security Layers:** Multi-layered security, from hardware-level encryption to privacy-preserving data handling in the AI Core.",
        ],
    },
    {
        module: "Module 3: The AI Engine",
        content: [
            "**Data Models:** The AI engine uses a combination of on-device data and federated learning to build its models without sending raw personal data to the cloud.",
            "**Neural Networks:** Utilizes specialized, low-power neural network models (e.g., MobileNets, LSTMs) optimized for on-device execution.",
            "**Learning Algorithms:** Employs reinforcement learning and supervised learning to adapt to user behavior over time. The OS learns your app usage patterns, your communication habits, and your daily routines.",
        ],
    },
    {
        module: "Module 4: Setting Up Your Dev Environment",
        content: [
            "**SDK Installation:** The ZebroldOS SDK includes the compiler, debugger, emulator, and necessary libraries. It can be installed via a package manager.",
            "**IDE Integration:** We provide plugins for popular IDEs like VS Code and IntelliJ to enable features like code completion, debugging, and project templates.",
            "**Emulator vs. Physical Device:** The emulator is great for rapid development and testing, but testing on a physical ZebroldOS-powered device is crucial for performance and sensor-related features.",
        ],
    },
    {
        module: "Module 5: Your First 'Hello, World' App",
        content: [
            "**Project Structure:** A typical ZebroldOS app contains a manifest file (app metadata), source code files, and resource files (images, layouts).",
            "**The Manifest File:** `Zebrold.manifest.json` defines the app's name, permissions, and required OS features.",
            "**Entry Point:** The main application logic starts in the `main.zs` (ZebroldScript) file. The `onLaunch()` function is called when the user starts the app.",
            "**Building and Running:** The SDK provides command-line tools (`zebrold build`, `zebrold run`) to compile your app and deploy it to the emulator or a device.",
        ],
    },
    {
        module: "Module 6: Understanding the UI Kit",
        content: [
            "**Declarative UI:** The UI is built using a declarative syntax, similar to SwiftUI or Jetpack Compose. You describe what the UI should look like, and the OS handles the rendering.",
            "**Core Components:** The UI kit includes a rich set of pre-built components like `VStack`, `HStack`, `Text`, `Button`, `List`, and `Image`.",
            "**Styling:** Components can be styled using modifiers. For example, `.padding(16)` or `.backgroundColor('primary')`. The styling system is designed to be consistent with the OS look and feel.",
        ],
    },
    {
        module: "Module 7: On-Device vs. Cloud AI",
        content: [
            "**On-Device AI:** The default for most operations. Personal data (e.g., your contacts, your messages) is processed directly on your device. This is faster, more private, and works offline.",
            "**Cloud AI:** Used for tasks that require massive computational power or access to a global dataset (e.g., training a new global language model). All data sent to the cloud is anonymized and aggregated.",
            "**The Hybrid Approach:** ZebroldOS seamlessly switches between on-device and cloud AI based on the task, ensuring both privacy and power.",
        ],
    },
    {
        module: "Module 8: Course Review and Next Steps",
        content: [
            "**Key Concepts Recap:** Revisit the core philosophy, architecture, and the hybrid AI model. Ensure you understand the developer workflow.",
            "**Learning Roadmap:** After this course, you are ready for the Intermediate level, 'Developing Applications for ZebroldOS Mobile', where you will build a complete, feature-rich application.",
            "**Community:** Join the Zebrold developer forums to ask questions, share your projects, and connect with other developers.",
        ],
    },
];

export default function BeginnerNotesPage() {
    return (
        <div className="container mx-auto max-w-4xl p-4 md:p-8 pt-24 md:pt-32">
            <div className="mb-12">
                <h1 className="text-4xl font-extralight tracking-tight">Course Notes: Introduction to ZebroldOS</h1>
                <p className="max-w-[700px] text-muted-foreground md:text-lg mt-2">
                    A detailed summary of the key concepts and topics covered in each module. Use this as a reference guide.
                </p>
            </div>

            <Card>
                <CardContent className="p-6 md:p-8 space-y-8">
                    {notes.map((note, index) => (
                        <div key={note.module}>
                            <h2 className="text-2xl font-semibold tracking-tight mb-4">{note.module}</h2>
                            <ul className="space-y-3 list-disc pl-5 text-muted-foreground">
                                {note.content.map((point) => (
                                    <li key={point} dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong class=\"text-foreground\">$1</strong>') }} />
                                ))}
                            </ul>
                            {index < notes.length - 1 && <Separator className="mt-8" />}
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
