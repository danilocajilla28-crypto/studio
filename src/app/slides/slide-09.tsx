import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookCopy } from "lucide-react";

const Slide9 = () => {
  return (
    <Slide>
      <Card className="w-full max-w-2xl bg-card/50 backdrop-blur-sm border-primary/20 shadow-2xl shadow-primary/10 animate-subtle-float">
        <CardHeader className="items-center">
            <div className="p-4 bg-primary/20 rounded-full border-2 border-primary mb-4">
                <BookCopy className="w-12 h-12 text-primary" />
            </div>
          <CardTitle className="text-4xl font-bold text-accent">Lesson Content</CardTitle>
        </CardHeader>
        <CardContent className="text-center text-xl text-muted-foreground">
          <p>We will now dive into the core concepts of Newton's Laws of Motion. Prepare for an interactive journey!</p>
        </CardContent>
      </Card>
    </Slide>
  );
};

export default Slide9;
