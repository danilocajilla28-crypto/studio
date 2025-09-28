import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

const Slide5 = () => {
  return (
    <Slide>
      <Card className="w-full max-w-2xl bg-card/50 backdrop-blur-sm border-primary/20 shadow-2xl shadow-primary/10 animate-subtle-float [animation-delay:-0.4s]">
        <CardHeader className="items-center">
          <div className="p-4 bg-primary/20 rounded-full border-2 border-primary mb-4">
            <BookOpen className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold text-primary">Learning Objective 3</CardTitle>
        </CardHeader>
        <CardContent className="text-center text-xl text-muted-foreground">
          <p>Create a digital story using Book Creator that demonstrates a scenario where all three of Newton&apos;s laws are present.</p>
        </CardContent>
      </Card>
    </Slide>
  );
};

export default Slide5;
