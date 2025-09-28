import Slide from "@/components/motion-verse/slide";
import { Leaf } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

const Slide2 = () => {
  return (
    <Slide className="lg:text-left">
      <div className="grid lg:grid-cols-2 gap-16 items-center w-full max-w-6xl h-full">
        <div className="flex justify-center items-center animate-subtle-float">
          <Leaf className="w-64 h-64 text-thematic-green opacity-80" />
        </div>
        <div className="space-y-4 flex flex-col h-full overflow-hidden">
          <h2 className="font-headline text-4xl font-bold text-primary">Introduction</h2>
          <Card className="bg-card/50 backdrop-blur-sm border-thematic-green/30 flex-grow overflow-hidden">
            <ScrollArea className="h-full">
              <CardContent className="p-6 text-muted-foreground leading-relaxed">
                <p>
                  Newton's Laws of Motion are foundational principles in physics that describe the relationship between an object and the forces acting upon it, as well as the object's motion in response to those forces. Understanding these laws is crucial for comprehending the physical world and is a core component of the Grade 9 Science curriculum. This e-module aims to simplify these complex concepts using multimedia and interactive elements to provide a more engaging and effective learning experience. By exploring the laws through relatable examples and hands-on activities, learners will develop a strong conceptual understanding that can be applied to real-life situations, from playing sports to driving a car.
                </p>
              </CardContent>
            </ScrollArea>
          </Card>
        </div>
      </div>
    </Slide>
  );
};

export default Slide2;
