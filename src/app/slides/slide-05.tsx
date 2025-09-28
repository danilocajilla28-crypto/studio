import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Workflow, Code } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

const Slide5 = () => {
  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className="font-headline text-4xl font-bold text-accent">ADDIE Model Plan</h2>
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left flex flex-col overflow-hidden">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Workflow className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl text-primary font-bold">Design</CardTitle>
              </div>
            </CardHeader>
            <ScrollArea className="flex-grow">
              <CardContent className="space-y-4 text-muted-foreground p-6">
                <div>
                  <h4 className="font-bold text-primary-foreground">Instructional Strategies:</h4>
                  <p>Direct instruction through text and videos, interactive activities, and problem-based learning.</p>
                </div>
                <div>
                  <h4 className="font-bold text-primary-foreground">Chosen ICT Tools:</h4>
                  <p>YouTube, Audacity, Phet Simulation, Book Creator, and Kahoot!.</p>
                </div>
                <div>
                  <h4 className="font-bold text-primary-foreground">Learning Activities:</h4>
                  <p>Interactive quizzes, video demonstrations, and problem solving exercises.</p>
                </div>
              </CardContent>
            </ScrollArea>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left flex flex-col overflow-hidden">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Code className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl text-primary font-bold">Development</CardTitle>
              </div>
            </CardHeader>
            <ScrollArea className="flex-grow">
              <CardContent className="space-y-4 text-muted-foreground p-6">
                <div>
                  <h4 className="font-bold text-primary-foreground">Materials to be Created:</h4>
                  <p>An interactive presentation using Canva; A set of practice problems and an assessment quiz on Google Forms and Kahoot; Short, animated videos created for each law of motion.</p>
                </div>
                <div>
                  <h4 className="font-bold text-primary-foreground">Multimedia Elements:</h4>
                  <p>Text explanations, diagrams, animated videos demonstrating each law, and interactive elements.</p>
                </div>
              </CardContent>
            </ScrollArea>
          </Card>
        </div>
      </div>
    </Slide>
  );
};

export default Slide5;
