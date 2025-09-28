import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, AlertTriangle, Computer } from "lucide-react";

const Slide4 = ({ isVisible }: { isVisible: boolean }) => {
  return (
    <Slide>
      <Card className={`w-full max-w-3xl bg-card/80 backdrop-blur-sm border-thematic-red/30 text-left shadow-2xl shadow-thematic-red/10 flex flex-col animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <CardHeader>
          <CardTitle className="text-3xl text-thematic-red font-black">ADDIE: Analysis</CardTitle>
        </CardHeader>
          <CardContent className="space-y-6 text-gray-300 text-lg p-6">
            <div className={`flex items-start gap-4 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              <Users className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-white">Target Learners:</h3>
                <p>Grade 9 students, aged 14-15.</p>
              </div>
            </div>
            <div className={`flex items-start gap-4 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              <AlertTriangle className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-white">Prior Knowledge/Gaps:</h3>
                <p>Students are expected to have a basic understanding of force, mass, and acceleration, but may struggle with applying abstract concepts to concrete problems.</p>
              </div>
            </div>
            <div className={`flex items-start gap-4 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
              <Computer className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-white">Learning Context/Delivery Mode:</h3>
                <p>The e-module will be designed for self-paced, asynchronous learning, accessible via a digital platform.</p>
              </div>
            </div>
          </CardContent>
      </Card>
    </Slide>
  );
};

export default Slide4;
