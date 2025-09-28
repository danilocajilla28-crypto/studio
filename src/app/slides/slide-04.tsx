import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Beaker } from "lucide-react";

const Slide4 = () => {
  return (
    <Slide>
      <Card className="w-full max-w-2xl bg-card/50 backdrop-blur-sm border-primary/20 shadow-2xl shadow-primary/10 animate-subtle-float [animation-delay:-0.2s]">
        <CardHeader className="items-center">
            <div className="p-4 bg-forest-green/20 rounded-full border-2 border-forest-green mb-4">
                <Beaker className="w-12 h-12 text-forest-green" />
            </div>
          <CardTitle className="text-3xl font-bold text-primary">Learning Objective 2</CardTitle>
        </CardHeader>
        <CardContent className="text-center text-xl text-muted-foreground">
          <p>Perform a virtual experiment using a Phet simulation to apply Newton&apos;s Second Law and solve for force, mass, or acceleration.</p>
        </CardContent>
      </Card>
    </Slide>
  );
};

export default Slide4;
