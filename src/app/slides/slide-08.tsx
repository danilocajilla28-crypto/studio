import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Workflow, ClipboardList, Code, Rocket, Star } from "lucide-react";

const addieSteps = [
    {
        icon: <ClipboardList className="w-8 h-8 text-primary" />,
        title: "Analysis",
        description: "Identified Grade 9 students as learners, pinpointed knowledge gaps in applying physics concepts, and chose a self-paced e-module format.",
    },
    {
        icon: <Workflow className="w-8 h-8 text-primary" />,
        title: "Design",
        description: "Set clear learning objectives, structured content logically, and planned interactive activities like simulations and quizzes.",
    },
    {
        icon: <Code className="w-8 h-8 text-primary" />,
        title: "Development",
        description: "Created slides, graphics, and text. Integrated Phet simulations and prepared for AI-driven personalization.",
    },
    {
        icon: <Rocket className="w-8 h-8 text-primary" />,
        title: "Implementation",
        description: "The e-module is delivered through this web-based platform, making it accessible for self-paced learning.",
    },
    {
        icon: <Star className="w-8 h-8 text-primary" />,
        title: "Evaluation",
        description: "Formative quizzes and a summative project will assess understanding, with AI providing adaptive feedback.",
    },
];

const Slide8 = () => {
  return (
    <Slide>
        <div className="w-full max-w-6xl">
            <h2 className="font-headline text-4xl font-bold mb-8">ADDIE Model Plan</h2>
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
                {addieSteps.map((step, index) => (
                    <Card key={index} className="bg-card/50 backdrop-blur-sm border-primary/20 text-left h-full">
                        <CardHeader className="flex-row items-center gap-4 space-y-0">
                            {step.icon}
                            <CardTitle className="text-lg text-primary">{step.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{step.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </Slide>
  );
};

export default Slide8;
