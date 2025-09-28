"use client";

import React, { useState, useMemo, useCallback, useEffect } from "react";
import { slides as slideComponents } from "./slides";
import Background from "@/components/motion-verse/background";
import Navigation from "@/components/motion-verse/navigation";
import ProgressTracker from "@/components/motion-verse/progress-tracker";
import { useToast } from "@/hooks/use-toast";
import { useSound } from "@/hooks/use-sound";
import { adaptiveLearningPath } from "@/ai/flows/adaptive-learning-path";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState<number | null>(null);
  const [showRecommendation, setShowRecommendation] = useState(false);
  const [recommendation, setRecommendation] = useState({ nextSlide: 0, reasoning: '' });
  const { toast } = useToast();
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  
  const playTransitionSound = useSound("/sounds/swoosh.mp3");
  const playInteractionSound = useSound("/sounds/click.mp3");

  const totalSlides = useMemo(() => slideComponents.length, []);

  const goToNextSlide = useCallback(() => {
    setPreviousSlide(currentSlide);
    setCurrentSlide((prev) => {
      const nextSlide = Math.min(prev + 1, totalSlides - 1);
      if (nextSlide !== prev) playTransitionSound();
      return nextSlide;
    });
  }, [totalSlides, playTransitionSound, currentSlide]);

  const goToPrevSlide = useCallback(() => {
    setPreviousSlide(currentSlide);
    setCurrentSlide((prev) => {
      const prevSlide = Math.max(prev - 1, 0);
      if (prevSlide !== prev) playTransitionSound();
      return prevSlide;
    });
  }, [playTransitionSound, currentSlide]);

  const goToSlide = useCallback((slideIndex: number) => {
    if (slideIndex >= 0 && slideIndex < totalSlides) {
      if (slideIndex !== currentSlide) {
        setPreviousSlide(currentSlide);
        playTransitionSound();
        setCurrentSlide(slideIndex);
      }
    }
  }, [totalSlides, currentSlide, playTransitionSound]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        goToNextSlide();
      } else if (event.key === 'ArrowLeft') {
        goToPrevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToNextSlide, goToPrevSlide]);

    const handleQuizCompletion = useCallback(async (performance: Record<string, any>) => {
    try {
      const performanceString = JSON.stringify(performance);
      const performanceB64 = Buffer.from(performanceString).toString('base64');
      const dataUri = `data:application/json;base64,${performanceB64}`;

      toast({
        title: "Analyzing your results...",
        description: "Generating personalized learning path.",
      });

      const result = await adaptiveLearningPath({
        studentId: 'student123',
        currentSlide: 15, // Slide 16 is index 15
        performanceData: dataUri,
      });
      
      if (result && result.nextSlideRecommendation !== currentSlide + 1) {
        setRecommendation({ nextSlide: result.nextSlideRecommendation - 1, reasoning: result.reasoning });
        setShowRecommendation(true);
      } else {
        goToNextSlide();
      }
    } catch (error) {
      console.error("Error with adaptive learning path:", error);
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "Could not generate learning path. Continuing sequentially.",
      });
      goToNextSlide();
    }
  }, [currentSlide, goToNextSlide, toast]);

  const openVideo = (url: string) => {
    playInteractionSound();
    setVideoUrl(url);
  };

  const closeVideo = () => {
    setVideoUrl(null);
  };

  const slides = useMemo(() =>
    slideComponents.map((SlideComponent, index) => {
      const props: any = { onPlayVideo: openVideo, isVisible: index === currentSlide };
      // Pass onQuizComplete to Slide 16 (index 15)
      if (index === 15) { 
        props.onQuizComplete = handleQuizCompletion;
      }
      return <SlideComponent key={index} {...props} />;
    }), [currentSlide, handleQuizCompletion, playInteractionSound, openVideo]
  );
  
  return (
    <div className="relative w-full h-screen font-body overflow-hidden">
      <Background currentSlide={currentSlide} />
      <main className="relative z-10 flex items-center justify-center w-full h-full p-4 md:p-8">
        <div className="relative w-full h-full max-w-[80vw] max-h-[80vh] aspect-[16/9] bg-card/50 backdrop-blur-lg rounded-2xl shadow-2xl shadow-black/50 border border-thematic-green/30 overflow-hidden">
          {slides.map((slide, index) => (
              <div
                key={index}
                id={`slide-${index + 1}`}
                className={`slide-view ${
                  index === currentSlide
                    ? 'active'
                    : index === previousSlide
                    ? 'exit'
                    : 'inactive'
                }`}
              >
                {slide}
              </div>
            ))}
        </div>
      </main>

      <Navigation
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onNext={goToNextSlide}
        onPrev={goToPrevSlide}
      />
      <ProgressTracker currentSlide={currentSlide} totalSlides={totalSlides} goToSlide={goToSlide} />

      <AlertDialog open={showRecommendation} onOpenChange={setShowRecommendation}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Personalized Learning Path Suggestion</AlertDialogTitle>
            <AlertDialogDescription>
              {recommendation.reasoning} We suggest you move to Slide {recommendation.nextSlide + 1}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => {
              setShowRecommendation(false);
              goToNextSlide();
            }}>
              Continue Sequentially
            </AlertDialogCancel>
            <AlertDialogAction onClick={() => {
              goToSlide(recommendation.nextSlide);
              setShowRecommendation(false);
            }}>
              Go to Suggested Slide
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={!!videoUrl} onOpenChange={(open) => !open && closeVideo()}>
        <DialogContent className="max-w-4xl w-full bg-background border-primary/20">
          <DialogHeader>
            <DialogTitle className="text-primary">Video Demonstration</DialogTitle>
          </DialogHeader>
          {videoUrl && (
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={videoUrl.replace("watch?v=", "embed/")}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
