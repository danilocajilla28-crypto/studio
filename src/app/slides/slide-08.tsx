import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Space, Car } from "lucide-react";

const examples = [
    {
        icon: <Space className="w-10 h-10 text-primary" />,
        title: "Static Inertia",
        description: "An object in space will stay in one place unless a force moves it. On Earth, a book on a table stays put until you push it.",
    },
    {
        icon: <Car className="w-10 h-10 text-primary" />,
        title: "Dynamic Inertia",
        description: "When a car stops suddenly, your body continues to move forward. Seatbelts provide the unbalanced force to stop your body's motion.",
    },
];

const Slide8 = () => {
  return (
    <Slide>
        <div className="w-full max-w-4xl space-y-6">
            <h2 className="font-headline text-4xl font-bold mb-8 text-primary">First Law: Key Concepts</h2>
            <Card className="bg-card/50 backdrop-blur-sm border-primary/20 w-full mb-6">
                <CardHeader>
                    <CardTitle className="text-accent">What is Inertia?</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground text-left">
                    <p>Inertia is the resistance of any physical object to any change in its state of motion; this includes changes to its speed, direction, or state of rest. It is a fundamental concept of physics. In simple terms, it's an object's tendency to keep doing what it's doing.</p>
                </CardContent>
            </Card>
            <div className="flex flex-col md:flex-row gap-6">
                {examples.map((ex, i) => (
                    <Card key={i} className="bg-card/50 backdrop-blur-sm border-primary/20 w-full flex-1">
                        <CardHeader className="items-center gap-4">
                            {ex.icon}
                            <CardTitle className="text-accent">{ex.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="text-muted-foreground text-center">
                            {ex.description}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </Slide>
  );
};

export default Slide8;
