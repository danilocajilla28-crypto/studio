import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";

const Slide7 = ({ isVisible }: { isVisible: boolean }) => {
  return (
    <Slide>
      <Card className={`w-full max-w-3xl bg-card/80 backdrop-blur-sm border-thematic-red/30 text-left shadow-2xl shadow-thematic-red/10 flex flex-col animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Star className="w-8 h-8 text-primary" />
            <CardTitle className="text-3xl text-thematic-red font-black">ADDIE: Evaluation</CardTitle>
          </div>
        </CardHeader>
          <CardContent className="space-y-6 text-gray-300 text-lg p-6">
            <div className={`animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              <h3 className="font-bold text-white">Formative Assessment (during learning):</h3>
              <p>Short, interactive quizzes embedded throughout the module via Google Forms to check for understanding.</p>
            </div>
            <div className={`animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              <h3 className="font-bold text-white">Summative Assessment (end of module):</h3>
              <p>A final, comprehensive quiz on Kahoot! covering all three laws, with a mix of multiple-choice and problem-solving questions, and the submission of their Book Creator project.</p>
            </div>
          </CardContent>
      </Card>
    </Slide>
  );
};

export default Slide7;
