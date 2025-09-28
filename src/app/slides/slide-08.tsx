import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket, Car } from "lucide-react";

const examples = [
    {
        icon: <Rocket className="w-10 h-10 text-primary" />,
        title: "Static Inertia",
        description: "A magician pulls a tablecloth from under a set of dishes. If done quickly, the dishes' inertia keeps them in place.",
    },
    {
        icon: <Car className="w-10 h-10 text-primary" />,
        title: "Dynamic Inertia",
        description: "When a car stops suddenly, your body continues to move forward. Seatbelts provide the unbalanced force to stop you.",
    },
];

const Slide8 = () => {
  return (
    <Slide>
        <div className="w-full max-w-4xl space-y-6">
            <h2 className="font-headline text-4xl font-bold mb-8 text-primary">First Law: Key Concepts</h2>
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
