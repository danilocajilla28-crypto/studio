import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

const Slide7 = () => {
  return (
    <Slide>
      <Card className="w-full max-w-3xl bg-card/50 backdrop-blur-sm border-primary/20 text-left shadow-2xl shadow-primary/10 overflow-hidden">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Star className="w-8 h-8 text-primary" />
            <CardTitle className="text-3xl text-accent font-bold">ADDIE: Evaluation</CardTitle>
          </div>
        </CardHeader>
        <ScrollArea className="h-[40vh]">
          <CardContent className="space-y-6 text-muted-foreground text-lg p-6">
            <div>
              <h3 className="font-bold text-primary-foreground">Formative Assessment (during learning):</h3>
              <p>Short, interactive quizzes embedded throughout the module via Google Forms to check for understanding.</p>
            </div>
            <div>
              <h3 className="font-bold text-primary-foreground">Summative Assessment (end of module):</h3>
              <p>A final, comprehensive quiz on Kahoot! covering all three laws, with a mix of multiple-choice and problem-solving questions, and the submission of their Book Creator project.</p>
            </div>
          </CardContent>
        </ScrollArea>
      </Card>
    </Slide>
  );
};

export default Slide7;
