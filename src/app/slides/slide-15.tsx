import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FlaskConical, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Slide15 = () => {
  const phetLink = "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html";

  return (
    <Slide>
        <Card className="w-full max-w-3xl bg-card/50 backdrop-blur-sm border-accent/30 shadow-2xl shadow-accent/10">
            <CardHeader className="items-center text-center">
                <div className="p-4 bg-accent/20 rounded-full border-2 border-accent mb-4">
                    <FlaskConical className="w-16 h-16 text-accent" />
                </div>
              <CardTitle className="text-3xl font-bold text-accent">Activity 2: Second Law Virtual Lab</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
                <div>
                    <h4 className="font-bold text-lg text-primary-foreground">Task:</h4>
                    <p className="text-muted-foreground mt-1 text-lg">Access a Phet simulation to apply Newton's Second Law, record your observations, and solve for acceleration.</p>
                </div>
                <div>
                    <h4 className="font-bold text-lg text-primary-foreground">Deliverable:</h4>
                    <p className="text-muted-foreground mt-1 text-lg">A screenshot or digital document with recorded data and calculations.</p>
                </div>
              <Button size="lg" className="bg-primary hover:bg-primary/80 text-primary-foreground" asChild>
                <a href={phetLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Open Virtual Lab
                </a>
              </Button>
            </CardContent>
        </Card>
    </Slide>
  );
};

export default Slide15;
