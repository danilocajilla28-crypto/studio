import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpenCheck, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Slide18 = () => {
  return (
    <Slide>
      <Card className="w-full max-w-3xl bg-card/50 backdrop-blur-sm border-accent/30 shadow-2xl shadow-accent/10">
        <CardHeader className="items-center text-center">
            <div className="p-4 bg-accent/20 rounded-full border-2 border-accent mb-4">
                <BookOpenCheck className="w-16 h-16 text-accent" />
            </div>
          <CardTitle className="text-3xl font-bold text-accent">Project/Performance Task (Summative)</CardTitle>
          <CardDescription className="text-muted-foreground">Your chance to apply what you've learned!</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
            <div>
                <h4 className="font-bold text-lg text-primary-foreground">Task:</h4>
                <p className="text-muted-foreground mt-1 text-lg">Learners will use Book Creator to create a short, digital story that demonstrates a scenario where all three of Newton's laws are present.</p>
            </div>
            <div>
                <h4 className="font-bold text-lg text-primary-foreground">Deliverable:</h4>
                <p className="text-muted-foreground mt-1 text-lg">A link to their completed Book Creator project.</p>
            </div>
          <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground" asChild>
            <a href="https://bookcreator.com/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-5 w-5" />
              Open Book Creator
            </a>
          </Button>
        </CardContent>
      </Card>
    </Slide>
  );
};

export default Slide18;
