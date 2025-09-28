import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, AlertTriangle, Computer } from "lucide-react";

const Slide4 = () => {
  return (
    <Slide>
        <Card className="w-full max-w-3xl bg-card/50 backdrop-blur-sm border-primary/20 text-left shadow-2xl shadow-primary/10">
            <CardHeader>
                <CardTitle className="text-3xl text-accent font-bold">ADDIE: Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-muted-foreground text-lg">
                <div className="flex items-start gap-4">
                    <Users className="w-8 h-8 text-primary mt-1 flex-shrink-0"/>
                    <div>
                        <h3 className="font-bold text-primary-foreground">Target Learners:</h3>
                        <p>Grade 9 students, aged 14-15.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <AlertTriangle className="w-8 h-8 text-primary mt-1 flex-shrink-0"/>
                    <div>
                        <h3 className="font-bold text-primary-foreground">Prior Knowledge/Gaps:</h3>
                        <p>Students are expected to have a basic understanding of force, mass, and acceleration, but may struggle with applying abstract concepts to concrete problems.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <Computer className="w-8 h-8 text-primary mt-1 flex-shrink-0"/>
                    <div>
                        <h3 className="font-bold text-primary-foreground">Learning Context/Delivery Mode:</h3>
                        <p>The e-module will be designed for self-paced, asynchronous learning, accessible via a digital platform.</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    </Slide>
  );
};

export default Slide4;
