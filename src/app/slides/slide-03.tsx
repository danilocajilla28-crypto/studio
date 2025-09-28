import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic, Beaker, BookOpen } from "lucide-react";
import { AppleIcon } from "@/components/motion-verse/icons";

const objectives = [
    {
        icon: <Mic className="w-10 h-10 text-primary" />,
        title: "Objective 1",
        text: "Explain Newton's First and Third Laws of Motion by creating a simple podcast using Audacity."
    },
    {
        icon: <Beaker className="w-10 h-10 text-primary" />,
        title: "Objective 2",
        text: "Perform a virtual experiment using a Phet simulation to apply Newton's Second Law and solve for force, mass, or acceleration."
    },
    {
        icon: <BookOpen className="w-10 h-10 text-primary" />,
        title: "Objective 3",
        text: "Create a digital story using Book Creator that demonstrates a scenario where all three of Newton's laws are present."
    }
];

const Slide3 = () => {
  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className="font-headline text-4xl font-bold text-primary text-glow">Learning Objectives</h2>
        <div className="grid md:grid-cols-3 gap-8">
            {objectives.map((obj, i) => (
                <Card key={i} className="w-full bg-card/50 backdrop-blur-sm border-primary/20 shadow-2xl shadow-primary/10 animate-subtle-float" style={{ animationDelay: `${i * -0.1}s`}}>
                    <CardHeader className="items-center">
                        <div className="relative p-4 bg-primary/20 rounded-full border-2 border-primary mb-4">
                            {obj.icon}
                            <AppleIcon className="w-5 h-5 text-thematic-green absolute -bottom-1 -right-1" />
                        </div>
                        <CardTitle className="text-2xl font-bold text-primary">{obj.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center text-lg text-muted-foreground">
                        <p>{obj.text}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </Slide>
  );
};

export default Slide3;
