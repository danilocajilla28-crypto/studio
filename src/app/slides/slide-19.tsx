"use client";

import Slide from "@/components/motion-verse/slide";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

const kahootUrl = "https://kahoot.it/challenge/06602168?challenge-id=5f3b2251-fa1a-4425-b53c-bca0910ca911_1759072707528";

const Slide19 = ({ isVisible }: { isVisible: boolean }) => {
    const kahootImage = PlaceHolderImages.find(img => img.id === 'kahoot-logo');
    
  return (
    <Slide>
      <div className="w-full max-w-5xl">
        <h2 className={`font-headline text-4xl font-black text-accent animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>Short Quiz (Summative Kahoot! Assessment)</h2>
        <p className={`text-muted-foreground mb-8 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>A final, comprehensive quiz covering all three laws.</p>
        
        <div className="grid md:grid-cols-2 gap-8 items-center w-full max-w-4xl mb-8">
            {kahootImage && (
                <Card className={`bg-card/80 backdrop-blur-sm border-primary/20 p-4 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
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
            <Card className={`bg-card/80 backdrop-blur-sm border-primary/20 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.6s'}}>
                <CardContent className="p-6 text-gray-300 leading-relaxed text-left space-y-4">
                    <h3 className="font-bold text-lg text-white">Instructions:</h3>
                    <ol className="list-decimal list-inside space-y-2">
                        <li>Click the "Take Final Kahoot!" button to open the quiz in a new tab.</li>
                        <li>This is your final assessment, so take your time and read each question carefully.</li>
                        <li>Enter your name to begin.</li>
                        <li>Good luck!</li>
                    </ol>
                </CardContent>
            </Card>
        </div>

        <Button size="lg" className={`bg-accent hover:bg-accent/90 text-accent-foreground animate-pulse animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.8s'}} asChild>
          <a href={kahootUrl} target="_blank" rel="noopener noreferrer">
            <Rocket className="mr-2 h-6 w-6"/>
            Take Final Kahoot!
          </a>
        </Button>
      </div>
    </Slide>
  );
};

export default Slide19;
