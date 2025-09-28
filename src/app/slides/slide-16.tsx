"use client"

import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";

const quizQuestions = [
  {
    question: "A car is moving at a constant velocity. Which law states it will continue this motion unless a force acts on it?",
    options: ["First Law", "Second Law", "Third Law"],
  },
  {
    question: "If you push a 10 kg box with a force of 50 N, what is its acceleration?",
    options: ["5 m/s²", "0.2 m/s²", "500 m/s²"],
  },
  {
    question: "When you jump, you push down on the Earth. What is the reaction force?",
    options: ["The Earth pulling you down", "The Earth pushing you up", "Air resistance"],
  },
  {
    question: "Which of the following has the most inertia?",
    options: ["A feather", "A bowling ball", "A stationary bus"],
  },
  {
    question: "If you are in a boat and throw a package forward, the boat will move...",
    options: ["Forward", "Backward", "Nowhere"],
  },
];

const Slide16 = () => {
    
  return (
    <Slide>
      <div className="w-full max-w-5xl">
        <h2 className="font-headline text-4xl font-bold text-primary">Short Quiz (Summative Kahoot! Assessment)</h2>
        <p className="text-muted-foreground mb-8">Final, comprehensive quiz.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {quizQuestions.map((q, index) => (
            <Card key={index} className="bg-card/50 backdrop-blur-sm border-accent/20 text-left">
              <CardHeader>
                <CardTitle className="text-base text-primary-foreground">Question {index + 1}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm">{q.question}</p>
                 <div className="flex flex-col space-y-2">
                  {q.options.map((option, optIndex) => (
                     <div key={optIndex} className="text-sm p-2 rounded-md bg-secondary/50 text-muted-foreground">{option}</div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground animate-pulse" asChild>
          <a href="https://kahoot.it/" target="_blank" rel="noopener noreferrer">
            <Rocket className="mr-2 h-6 w-6"/>
            Take Final Kahoot!
          </a>
        </Button>
      </div>
    </Slide>
  );
};

export default Slide16;
