"use client";

import React from 'react';
import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";

const quizQuestions = [
  "Which law explains why an astronaut continues to float when the spaceship's engine shuts off?",
  "When a swimmer pushes water backward, the water pushes the swimmer forward. This is an example of:",
  "The tendency of an object to resist changes in its state of motion is called:",
  "Which equation represents Newton's Second Law of Motion?",
  "A rocket moves upward because the gases pushed downward cause an equal and opposite force. This illustrates:"
];

const kahootUrl = "https://kahoot.it/challenge/03674253?challenge-id=5f3b2251-fa1a-4425-b53c-bca0910ca911_1759071929442";

const Slide14 = () => {
  return (
    <Slide>
      <div className="w-full max-w-5xl">
        <h2 className="font-headline text-4xl font-bold text-primary">Activity 3: Newton's Law Challenge</h2>
        <p className="text-muted-foreground mb-8">A formative check-in to test your knowledge.</p>
        <div className="w-full max-w-4xl p-4 bg-card/50 rounded-lg mb-8">
          <div className="aspect-w-16 aspect-h-9">
            <iframe
              src="https://play.kahoot.it/v2/lobby?quizId=5f3b2251-fa1a-4425-b53c-bca0910ca911"
              title="Kahoot! Quiz"
              frameBorder="0"
              allow="fullscreen"
              className="w-full h-full rounded-md"
              style={{ minHeight: '400px' }}
            ></iframe>
          </div>
        </div>
        <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground animate-pulse" asChild>
          <a href={kahootUrl} target="_blank" rel="noopener noreferrer">
            <Rocket className="mr-2 h-6 w-6"/>
            Launch Kahoot! Now
          </a>
        </Button>
      </div>
    </Slide>
  );
};

export default Slide14;
