import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, AlertTriangle, Computer } from "lucide-react";

const Slide4 = () => {
  return (
    <Slide>
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-start">
        <Card className="w-full bg-card/50 backdrop-blur-sm border-primary/20 shadow-2xl shadow-primary/10 animate-subtle-float">
            <CardHeader className="items-center">
            <div className="p-4 bg-primary/20 rounded-full border-2 border-primary mb-4">
                <BookOpen className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold text-primary">Objective 3</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-lg text-muted-foreground">
            <p>Create a digital story using Book Creator that demonstrates a scenario where all three of Newton's laws are present.</p>
            </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left">
            <CardHeader>
                <CardTitle className="text-2xl text-primary font-bold">ADDIE: Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
                <div className="flex items-start gap-3">
                    <Users className="w-6 h-6 text-primary mt-1 flex-shrink-0"/>
                    <p><span className="font-bold text-primary-foreground">Target Learners:</span> Grade 9 students, aged 14-15.</p>
                </div>
                <div className="flex items-start gap-3">
                    <AlertTriangle className="w-6 h-6 text-primary mt-1 flex-shrink-0"/>
                    <p><span className="font-bold text-primary-foreground">Prior Knowledge/Gaps:</span> Students are expected to have a basic understanding of force, mass, and acceleration, but may struggle with applying abstract concepts to concrete problems.</p>
                </div>
                <div className="flex items-start gap-3">
                    <Computer className="w-6 h-6 text-primary mt-1 flex-shrink-0"/>
                    <p><span className="font-bold text-primary-foreground">Learning Context/Delivery Mode:</span> The e-module will be designed for self-paced, asynchronous learning, accessible via a digital platform.</p>
                </div>
            </CardContent>
        </Card>
      </div>
    </Slide>
  );
};

export default Slide4;
