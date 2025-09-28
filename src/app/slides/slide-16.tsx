"use client";

import React from 'react';
import Slide from "@/components/motion-verse/slide";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

const kahootUrl = "https://kahoot.it/challenge/03674253?challenge-id=5f3b2251-fa1a-4425-b53c-bca0910ca911_1759071929442";

const Slide16 = () => {
  const kahootImage = PlaceHolderImages.find(img => img.id === 'kahoot-logo');

  return (
    <Slide>
      <div className="w-full max-w-5xl">
        <h2 className="font-headline text-4xl font-bold text-accent">Activity 3: Newton's Law Challenge</h2>
        <p className="text-muted-foreground mb-8">A formative check-in to test your knowledge.</p>
        
        <div className="grid md:grid-cols-2 gap-8 items-center w-full max-w-4xl mb-8">
            {kahootImage && (
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20 p-4">
                    <div className="relative w-full aspect-video">
                        <Image
                            src={kahootImage.imageUrl}
                            alt={kahootImage.description}
                            data-ai-hint={kahootImage.imageHint}
                            width={500}
                            height={281}
                            className="rounded-lg object-contain"
                        />
                    </div>
                </Card>
            )}
            <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardContent className="p-6 text-muted-foreground leading-relaxed text-left space-y-4">
                    <h3 className="font-bold text-lg text-primary-foreground">Instructions:</h3>
                    <ol className="list-decimal list-inside space-y-2">
                        <li>Click the "Launch Kahoot! Now" button to open the quiz in a new tab.</li>
                        <li>Enter a nickname to join the game.</li>
                        <li>Answer the questions to the best of your ability.</li>
                        <li>Once finished, you can close the Kahoot! tab and return here to continue.</li>
                    </ol>
                </CardContent>
            </Card>
        </div>

        <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground animate-pulse" asChild>
          <a href={kahootUrl} target="_blank" rel="noopener noreferrer">
            <Rocket className="mr-2 h-6 w-6"/>
            Launch Kahoot! Now
          </a>
        </Button>
      </div>
    </Slide>
  );
};

export default Slide16;
