import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";

const steps = [
    { 
        title: "Solving for Force (F)",
        problem: "A 10 kg object accelerates at 2 m/s². What is the force?",
        solution: "F = m × a → F = 10 kg × 2 m/s² = 20 N"
    },
    { 
        title: "Solving for Mass (m)",
        problem: "A force of 50 N causes an object to accelerate at 5 m/s². What is its mass?",
        solution: "m = F / a → m = 50 N / 5 m/s² = 10 kg"
    },
    { 
        title: "Solving for Acceleration (a)",
        problem: "A 25 kg object is pushed with a force of 100 N. What is its acceleration?",
        solution: "a = F / m → a = 100 N / 25 kg = 4 m/s²"
    },
];

const Slide10 = () => {
  return (
    <Slide>
        <div className="w-full max-w-6xl">
            <h2 className="font-headline text-4xl font-bold mb-4 text-primary">Solving F=ma</h2>
            <p className="text-muted-foreground mb-8">Step-by-step examples of how to solve for each variable.</p>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
                {steps.map((step, index) => (
                    <Card key={index} className="bg-card/50 backdrop-blur-sm border-primary/20 text-left h-full">
                        <CardHeader>
                            <CardTitle className="text-xl text-primary flex items-center gap-2">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">{index + 1}</span>
                                {step.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-muted-foreground"><span className="font-bold text-primary-foreground">Problem:</span> {step.problem}</p>
                            <p className="text-primary font-bold bg-secondary p-3 rounded-md font-mono">{step.solution}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
             <Button size="lg" className="bg-accent hover:bg-accent/80 text-accent-foreground" asChild>
                <a href="https://phet.colorado.edu/en/simulations/forces-and-motion-basics" target="_blank" rel="noopener noreferrer">
                    <PlayCircle className="mr-2 h-6 w-6" />
                    Launch Phet Simulation
                </a>
            </Button>
        </div>
    </Slide>
  );
};

export default Slide10;
