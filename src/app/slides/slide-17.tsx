"use client"

import React, { useState } from 'react';
import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Rocket } from "lucide-react";

const quizQuestions = [
  {
    question: "Which law explains why a book will stay on a table unless you push it?",
    options: ["First Law", "Second Law", "Third Law"],
    key: "q1"
  },
  {
    question: "It is harder to push a truck than a bicycle because the truck has more...",
    options: ["Inertia", "Force", "Acceleration"],
    key: "q2"
  },
  {
    question: "If you double the force on an object, its acceleration will...",
    options: ["Double", "Be half", "Stay the same"],
    key: "q3"
  },
  {
    question: "A rocket moves upward because hot gas is pushed downward. This is an example of the:",
    options: ["First Law", "Second Law", "Third Law"],
    key: "q4"
  },
  {
    question: "The equation F=ma relates to which of Newton's Laws?",
    options: ["First Law", "Second Law", "Third Law"],
    key: "q5"
  },
];

interface Slide17Props {
  onQuizComplete: (performance: Record<string, string>) => void;
}

const Slide17: React.FC<Slide17Props> = ({ onQuizComplete }) => {
    const [answers, setAnswers] = useState<Record<string, string>>({});

    const handleAnswerChange = (questionKey: string, value: string) => {
        setAnswers(prev => ({ ...prev, [questionKey]: value }));
    };
    
    const handleSubmit = () => {
        const performance = quizQuestions.reduce((acc, q) => {
            acc[q.key] = answers[q.key] || 'unanswered';
            return acc;
        }, {} as Record<string, string>);
        
        window.open('https://kahoot.it/', '_blank');
        onQuizComplete(performance);
    }

  return (
    <Slide>
      <div className="w-full max-w-5xl">
        <h2 className="font-headline text-4xl font-bold text-primary">Activity 3: Newton's Law Challenge</h2>
        <p className="text-muted-foreground mb-8">A formative check-in to test your knowledge.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {quizQuestions.map((q, index) => (
            <Card key={index} className="bg-card/50 backdrop-blur-sm border-primary/20 text-left">
              <CardHeader>
                <CardTitle className="text-base text-primary-foreground">Question {index + 1}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm">{q.question}</p>
                 <RadioGroup onValueChange={(value) => handleAnswerChange(q.key, value)}>
                  {q.options.map((option, optIndex) => (
                     <div key={optIndex} className="flex items-center space-x-2">
                       <RadioGroupItem value={option} id={`${q.key}_${optIndex}`} />
                       <Label htmlFor={`${q.key}_${optIndex}`} className="text-sm text-muted-foreground">{option}</Label>
                     </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          ))}
        </div>
        <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground animate-pulse" onClick={handleSubmit}>
          <Rocket className="mr-2 h-6 w-6"/>
          Launch Kahoot! & Submit
        </Button>
      </div>
    </Slide>
  );
};

export default Slide17;
