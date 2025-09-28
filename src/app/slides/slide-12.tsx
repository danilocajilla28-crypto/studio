import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 12);

const Slide12 = () => {
  if (!slideContent) return null;
  const { title, content = [] } = slideContent;

  const steps = [
      { 
          title: content[0]?.text?.split('\n')[0],
          problem: content[0]?.text?.split('\n')[1],
          solution: content[0]?.text?.split('\n')[2]
      },
      { 
          title: content[1]?.text?.split('\n')[0],
          problem: content[1]?.text?.split('\n')[1],
          solution: content[1]?.text?.split('\n')[2]
      },
      { 
          title: content[2]?.text?.split('\n')[0],
          problem: content[2]?.text?.split('\n')[1],
          solution: content[2]?.text?.split('\n')[2]
      },
  ];

  const phetLink = content[3]?.text?.replace('Phet Simulation: ', '') || '';

  return (
    <Slide>
        <div className="w-full max-w-6xl">
            <h2 className="font-headline text-4xl font-bold mb-4 text-primary">{title}</h2>
            <p className="text-muted-foreground mb-8">Step-by-step examples of how to solve for each variable.</p>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
                {steps.map((step, index) => (
                    <Card key={index} className="bg-card/50 backdrop-blur-sm border-primary/20 text-left h-full">
                        <CardHeader>
                            <CardTitle className="text-xl text-primary flex items-center gap-2">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">{index + 1}</span>
                                {step.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-muted-foreground"><span className="font-bold text-primary-foreground">{step.problem?.split(': ')[0]}:</span> {step.problem?.split(': ')[1]}</p>
                            <p className="text-primary font-bold bg-secondary p-3 rounded-md font-mono">{step.solution?.replace('Solution: ', '')}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
             <Button size="lg" className="bg-accent hover:bg-accent/80 text-accent-foreground" asChild>
                <a href={phetLink} target="_blank" rel="noopener noreferrer">
                    <PlayCircle className="mr-2 h-6 w-6" />
                    Launch Phet Simulation
                </a>
            </Button>
        </div>
    </Slide>
  );
};

export default Slide12;
