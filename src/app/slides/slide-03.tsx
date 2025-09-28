import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic, Beaker } from "lucide-react";

const Slide3 = () => {
  return (
    <Slide>
      <div className="w-full max-w-5xl space-y-8">
        <h2 className="font-headline text-4xl font-bold text-primary text-glow">Learning Objectives</h2>
        <div className="grid md:grid-cols-2 gap-8">
            <Card className="w-full bg-card/50 backdrop-blur-sm border-primary/20 shadow-2xl shadow-primary/10 animate-subtle-float">
                <CardHeader className="items-center">
                    <div className="p-4 bg-primary/20 rounded-full border-2 border-primary mb-4">
                        <Mic className="w-12 h-12 text-primary" />
                    </div>
                <CardTitle className="text-2xl font-bold text-primary">Objective 1</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-lg text-muted-foreground">
                <p>Explain Newton's First and Third Laws of Motion by creating a simple podcast using Audacity.</p>
                </CardContent>
            </Card>
            <Card className="w-full bg-card/50 backdrop-blur-sm border-primary/20 shadow-2xl shadow-primary/10 animate-subtle-float [animation-delay:-0.2s]">
                <CardHeader className="items-center">
                    <div className="p-4 bg-primary/20 rounded-full border-2 border-primary mb-4">
                        <Beaker className="w-12 h-12 text-primary" />
                    </div>
                <CardTitle className="text-2xl font-bold text-primary">Objective 2</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-lg text-muted-foreground">
                <p>Perform a virtual experiment using a Phet simulation to apply Newton's Second Law and solve for force, mass, or acceleration.</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </Slide>
  );
};

export default Slide3;
