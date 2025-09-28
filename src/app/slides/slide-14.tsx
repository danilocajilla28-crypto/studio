"use client"

import React, { useState } from 'react';
import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Rocket } from "lucide-react";

const quizQuestions = [
  "Which law explains why an astronaut continues to float when the spaceship's engine shuts off?",
  "When a swimmer pushes water backward, the water pushes the swimmer forward. This is an example of:",
  "The tendency of an object to resist changes in its state of motion is called:",
  "Which equation represents Newton's Second Law of Motion?",
  "A rocket moves upward because the gases pushed downward cause an equal and opposite force. This illustrates:",
];

interface Slide14Props {
  onQuizComplete: (performance: Record<string, string>) => void;
}

const Slide14: React.FC<Slide14Props> = ({ onQuizComplete }) => {
    const [answers, setAnswers] = useState<Record<string, string>>({});

    const handleAnswerChange = (questionIndex: number, value: string) => {
        setAnswers(prev => ({ ...prev, [`q${questionIndex}`]: value }));
    };
    
    const handleSubmit = () => {
        // In a real app, you'd have options and correct answers. Here, we just pass the selected value.
        // This is a simplified representation for the adaptive learning AI.
        const performance = quizQuestions.reduce((acc, _, index) => {
            acc[`q${index + 1}`] = answers[`q${index}`] || 'unanswered';
            return acc;
        }, {} as Record<string, string>);
        
        window.open('https://kahoot.it/', '_blank');
        onQuizComplete(performance);
    }

  return (
    <Slide>
      <div className="w-full max-w-5xl">
        <h2 className="font-headline text-4xl font-bold text-primary">Activity 3: Newton&apos;s Law Challenge</h2>
        <p className="text-muted-foreground mb-8">A formative check-in to test your knowledge.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {quizQuestions.map((question, index) => (
            <Card key={index} className="bg-card/50 backdrop-blur-sm border-primary/20 text-left">
              <CardHeader>
                <CardTitle className="text-base text-primary-foreground">Question {index + 1}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm">{question}</p>
                 <RadioGroup onValueChange={(value) => handleAnswerChange(index, value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="a" id={`q${index}a`} />
                    <Label htmlFor={`q${index}a`} className="text-sm text-muted-foreground">Option A</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="b" id={`q${index}b`} />
                    <Label htmlFor={`q${index}b`} className="text-sm text-muted-foreground">Option B</Label>
                  </div>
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

export default Slide14;
