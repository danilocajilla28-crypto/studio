import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Weight } from "lucide-react";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 11);

const concepts = [
    {
        icon: <TrendingUp className="w-10 h-10 text-primary" />,
        title: "Direct Proportionality",
        description: slideContent?.content?.[1]?.text
    },
    {
        icon: <Weight className="w-10 h-10 text-primary" />,
        title: "Inverse Proportionality",
        description: slideContent?.content?.[3]?.text
    },
];

const Slide11 = () => {
  if (!slideContent) return null;
  const { title } = slideContent;
  
  return (
    <Slide>
        <div className="w-full max-w-4xl space-y-6">
            <h2 className="font-headline text-4xl font-bold mb-8 text-primary">{title}</h2>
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
