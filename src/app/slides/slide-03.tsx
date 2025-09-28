import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic } from "lucide-react";

const Slide3 = () => {
  return (
    <Slide>
      <Card className="w-full max-w-2xl bg-card/50 backdrop-blur-sm border-primary/20 shadow-2xl shadow-primary/10 animate-subtle-float">
        <CardHeader className="items-center">
            <div className="p-4 bg-primary/20 rounded-full border-2 border-primary mb-4">
                <Mic className="w-12 h-12 text-primary" />
            </div>
          <CardTitle className="text-3xl font-bold text-accent">Learning Objective 1</CardTitle>
        </CardHeader>
        <CardContent className="text-center text-xl text-muted-foreground">
          <p>Explain Newton&apos;s First and Third Laws of Motion by creating a simple podcast using Audacity.</p>
        </CardContent>
      </Card>
    </Slide>
  );
};

export default Slide3;
