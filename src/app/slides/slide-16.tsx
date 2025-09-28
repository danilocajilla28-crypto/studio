import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target } from "lucide-react";

const quizQuestions = [
  "A force of 20 N is applied to a 5 kg object. What is the acceleration of the object?",
  "Which of Newton's laws explains why a passenger in a car lurches forward when the car suddenly stops?",
  "To accelerate a less massive object with the same force as a more massive object, the less massive object will have a:",
  "The force exerted by a baseball bat on a ball is the action force. What is the reaction force?",
  "If you push a cart with a constant force, and the mass of the cart is doubled, the acceleration will:",
];

const Slide16 = () => {
  return (
    <Slide>
      <div className="w-full max-w-6xl">
        <h2 className="font-headline text-4xl font-bold text-accent">Short Quiz (Summative Kahoot! Assessment)</h2>
        <p className="text-muted-foreground mb-8">A final, comprehensive quiz covering all three laws.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {quizQuestions.map((question, index) => (
            <Card key={index} className="bg-card/50 backdrop-blur-sm border-accent/20 text-left">
              <CardHeader>
                <CardTitle className="text-base text-accent flex items-center gap-2">
                    <span className="font-bold">Question {index + 1}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{question}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground animate-pulse" asChild>
          <a href="https://kahoot.it/" target="_blank" rel="noopener noreferrer">
            <Target className="mr-2 h-6 w-6"/>
            Take Final Kahoot!
          </a>
        </Button>
      </div>
    </Slide>
  );
};

export default Slide16;
