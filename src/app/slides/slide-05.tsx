import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Workflow, Code } from "lucide-react";

const Slide5 = () => {
  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className="font-headline text-4xl font-bold text-primary text-glow">ADDIE Model Plan</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Workflow className="w-8 h-8 text-primary"/>
                    <CardTitle className="text-2xl text-primary font-bold">Design</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              <p><span className="font-bold text-primary-foreground">Instructional Strategies:</span> Direct instruction, interactive activities, problem-based learning.</p>
              <p><span className="font-bold text-primary-foreground">Chosen ICT Tools:</span> Canva, Google Forms, YouTube, Audacity, Phet Simulation, Book Creator, and Kahoot!.</p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Code className="w-8 h-8 text-primary"/>
                    <CardTitle className="text-2xl text-primary font-bold">Development</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              <p><span className="font-bold text-primary-foreground">Materials to be Created:</span> An interactive presentation (Canva); practice problems/assessment quiz (Google Forms/Kahoot); Short, animated videos for each law.</p>
              <p><span className="font-bold text-primary-foreground">Multimedia Elements:</span> Text, diagrams, animated videos, interactive elements.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Slide>
  );
};

export default Slide5;
