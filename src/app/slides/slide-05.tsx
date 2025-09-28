import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Workflow, Code } from "lucide-react";

const Slide5 = ({ isVisible }: { isVisible: boolean }) => {
  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className={`font-headline text-4xl font-black text-thematic-red animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>ADDIE Model Plan</h2>
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <Card className={`bg-card/80 backdrop-blur-sm border-primary/20 text-left flex flex-col animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Workflow className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl text-primary font-bold">Design</CardTitle>
              </div>
            </CardHeader>
              <CardContent className="space-y-4 text-gray-300 p-6">
                <div>
                  <h4 className="font-bold text-white">Instructional Strategies:</h4>
                  <p>Direct instruction through text and videos, interactive activities, and problem-based learning.</p>
                </div>
                <div>
                  <h4 className="font-bold text-white">Chosen ICT Tools:</h4>
                  <p>YouTube, Audacity, Phet Simulation, Book Creator, and Kahoot!.</p>
                </div>
                <div>
                  <h4 className="font-bold text-white">Learning Activities:</h4>
                  <p>Interactive quizzes, video demonstrations, and problem solving exercises.</p>
                </div>
              </CardContent>
          </Card>

          <Card className={`bg-card/80 backdrop-blur-sm border-primary/20 text-left flex flex-col animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Code className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl text-primary font-bold">Development</CardTitle>
              </div>
            </CardHeader>
              <CardContent className="space-y-4 text-gray-300 p-6">
                <div>
                  <h4 className="font-bold text-white">Materials to be Created:</h4>
                  <p>An interactive presentation using Canva; A set of practice problems and an assessment quiz on Google Forms and Kahoot; Short, animated videos created for each law of motion.</p>
                </div>
                <div>
                  <h4 className="font-bold text-white">Multimedia Elements:</h4>
                  <p>Text explanations, diagrams, animated videos demonstrating each law, and interactive elements.</p>
                </div>
              </CardContent>
          </Card>
        </div>
      </div>
    </Slide>
  );
};

export default Slide5;
