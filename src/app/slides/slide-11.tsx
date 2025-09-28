import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Weight } from "lucide-react";

const concepts = [
    {
        icon: <TrendingUp className="w-10 h-10 text-primary" />,
        title: "Direct Proportionality",
        description: "If you double the force (F) applied to an object, you double its acceleration (a), assuming the mass (m) stays constant. More force equals more acceleration.",
    },
    {
        icon: <Weight className="w-10 h-10 text-primary" />,
        title: "Inverse Proportionality",
        description: "If you double the mass (m) of an object, you halve its acceleration (a), assuming the force (F) stays constant. More mass means less acceleration for the same force.",
    },
];

const Slide11 = () => {
  return (
    <Slide>
        <div className="w-full max-w-4xl space-y-6">
            <h2 className="font-headline text-4xl font-bold mb-8 text-primary">Second Law: Key Concepts</h2>
            <div className="flex flex-col md:flex-row gap-6">
                {concepts.map((concept, i) => (
                    <Card key={i} className="bg-card/50 backdrop-blur-sm border-primary/20 w-full flex-1">
                        <CardHeader className="items-center gap-4">
                            {concept.icon}
                            <CardTitle className="text-accent text-2xl">{concept.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="text-muted-foreground text-center text-lg">
                            {concept.description}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </Slide>
  );
};

export default Slide11;
