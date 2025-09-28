"use client";

import React, { useState, useMemo, useCallback, useEffect } from "react";
import pptxgen from "pptxgenjs";
import { slides as slideComponents } from "./slides";
import { slideData } from "./slides/slide-data";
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

const getTransitionEffect = (slideIndex: number, prevSlideIndex: number | null) => {
    const isForward = prevSlideIndex === null || slideIndex > prevSlideIndex;

    // First Law (Inertia) - Slides 8-9 (indices 7, 8)
    if (slideIndex >= 7 && slideIndex <= 8) {
      return isForward ? 'slide-inertia-in' : 'slide-inertia-out-reverse';
    }
    if (prevSlideIndex !== null && prevSlideIndex >= 7 && prevSlideIndex <= 8) {
        return isForward ? 'slide-inertia-out' : 'slide-inertia-in-reverse';
    }

    // Second Law (F=ma) - Slides 10-12 (indices 9, 10, 11)
    if (slideIndex >= 9 && slideIndex <= 11) {
        return isForward ? 'slide-acceleration-in' : 'slide-deceleration-out';
    }
    if (prevSlideIndex !== null && prevSlideIndex >= 9 && prevSlideIndex <= 11) {
        return isForward ? 'slide-acceleration-out' : 'slide-deceleration-in';
    }

    // Third Law (Action-Reaction) - Slide 13 (index 12)
    if (slideIndex === 12) {
        return isForward ? 'slide-reaction-in' : 'slide-action-out-reverse';
    }
     if (prevSlideIndex === 12) {
        return isForward ? 'slide-action-out' : 'slide-reaction-in-reverse';
    }
    
    // Default transition
    return isForward ? 'slide-fade-in' : 'slide-fade-out-reverse';
};


export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState<number | null>(null);
  const [showRecommendation, setShowRecommendation] = useState(false);
  const [recommendation, setRecommendation] = useState({ nextSlide: 0, reasoning: '' });
  const { toast } = useToast();
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [transition, setTransition] = useState<{in: string, out: string}>({ in: 'slide-fade-in', out: 'slide-fade-out' });
  
  const playTransitionSound = useSound("/sounds/swoosh.mp3");
  const playInteractionSound = useSound("/sounds/click.mp3");

  const totalSlides = useMemo(() => slideComponents.length, []);

  const changeSlide = useCallback((newSlideIndex: number) => {
    if (newSlideIndex === currentSlide) return;

    const effect = getTransitionEffect(newSlideIndex, currentSlide);
    const isForward = newSlideIndex > currentSlide;

    let inEffect = 'slide-fade-in';
    let outEffect = 'slide-fade-out';

    if (effect.includes('inertia')) {
        inEffect = isForward ? 'slide-inertia-in' : 'slide-inertia-in-reverse';
        outEffect = isForward ? 'slide-inertia-out' : 'slide-inertia-out-reverse';
    } else if (effect.includes('acceleration') || effect.includes('deceleration')) {
        inEffect = isForward ? 'slide-acceleration-in' : 'slide-deceleration-in';
        outEffect = isForward ? 'slide-acceleration-out' : 'slide-deceleration-out';
    } else if (effect.includes('action') || effect.includes('reaction')) {
        inEffect = isForward ? 'slide-reaction-in' : 'slide-action-in-reverse';
        outEffect = isForward ? 'slide-action-out' : 'slide-reaction-out-reverse';
    } else {
        inEffect = isForward ? 'slide-fade-in' : 'slide-fade-out-reverse';
        outEffect = isForward ? 'slide-fade-out' : 'slide-fade-in-reverse';
    }

    setTransition({ in: inEffect, out: outEffect });
    setPreviousSlide(currentSlide);
    playTransitionSound();
    setCurrentSlide(newSlideIndex);
  }, [currentSlide, playTransitionSound]);


  const goToNextSlide = useCallback(() => {
    const nextSlide = Math.min(currentSlide + 1, totalSlides - 1);
    changeSlide(nextSlide);
  }, [totalSlides, currentSlide, changeSlide]);

  const goToPrevSlide = useCallback(() => {
    const prevSlide = Math.max(currentSlide - 1, 0);
    changeSlide(prevSlide);
  }, [currentSlide, changeSlide]);

  const goToSlide = useCallback((slideIndex: number) => {
    if (slideIndex >= 0 && slideIndex < totalSlides) {
      changeSlide(slideIndex);
    }
  }, [totalSlides, changeSlide]);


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

  const handleDownload = useCallback(async () => {
    toast({
      title: 'Generating Presentation...',
      description: 'Please wait while we create your PowerPoint file.',
    });

    try {
      const pptx = new pptxgen();
      pptx.layout = 'LAYOUT_16x9';

      for (const data of slideData) {
        const slide = pptx.addSlide();
        slide.background = { color: '0A192F' }; // Midnight Blue

        if (data.title) {
          slide.addText(data.title, {
            x: 0.5,
            y: 0.25,
            w: '90%',
            h: 0.75,
            fontSize: 36,
            bold: true,
            color: 'FFFFFF',
            fontFace: 'Montserrat',
          });
        }

        if (data.subtitle) {
          slide.addText(data.subtitle, {
            x: 0.5,
            y: 1.0,
            w: '90%',
            h: 0.5,
            fontSize: 24,
            color: 'F87171', // Russet Red
            fontFace: 'Montserrat',
          });
        }
        
        let yPos = 1.5;
        if(data.content) {
            data.content.forEach(item => {
                if(item.text) {
                    slide.addText(item.text, {
                        x: 1, 
                        y: yPos, 
                        w: '80%', 
                        h: 1, 
                        fontSize: 18, 
                        color: 'E5E7EB',
                        fontFace: 'Inter',
                        ...item.options
                    });
                    yPos += item.options?.h || 1;
                }
            });
        }

        if(data.images) {
            data.images.forEach(img => {
                slide.addImage({
                    path: img.url,
                    x: img.options?.x || 1,
                    y: img.options?.y || yPos,
                    w: img.options?.w || 4,
                    h: img.options?.h || 2.25,
                });
            });
        }
      }

      await pptx.writeFile({ fileName: 'MotionVerse-Presentation.pptx' });

      toast({
        title: 'Download Complete',
        description: 'Your presentation has been downloaded.',
      });
    } catch (error) {
      console.error('Failed to generate presentation:', error);
      toast({
        variant: 'destructive',
        title: 'Download Failed',
        description: 'An error occurred while creating the PowerPoint file.',
      });
    }
  }, [toast]);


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
        <div className="relative w-full h-full max-w-[80vw] max-h-[80vh] aspect-[16/6] bg-card/50 backdrop-blur-lg rounded-2xl shadow-2xl shadow-black/50 border border-thematic-green/30 overflow-hidden">
          {slides.map((slide, index) => {
              let animationClass = 'inactive';
              if (index === currentSlide) {
                animationClass = `active ${transition.in}`;
              } else if (index === previousSlide) {
                animationClass = `exit ${transition.out}`;
              }

              return (
                  <div
                    key={index}
                    id={`slide-${index + 1}`}
                    className={`slide-view ${animationClass}`}
                  >
                    {slide}
                  </div>
              );
            })}
        </div>
      </main>

      <Navigation
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onNext={goToNextSlide}
        onPrev={goToPrevSlide}
        onDownload={handleDownload}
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
