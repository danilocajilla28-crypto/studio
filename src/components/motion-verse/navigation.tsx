"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentSlide, totalSlides, onNext, onPrev }) => {
  return (
    <>
      <Button
        variant="outline"
        size="icon"
        onClick={onPrev}
        disabled={currentSlide === 0}
        className="fixed left-4 top-1/2 -translate-y-1/2 z-50 bg-background/30 backdrop-blur-sm border-primary/50 text-primary hover:bg-primary/20 disabled:opacity-30 rounded-full w-12 h-12 transition-all hover:scale-110 hover:shadow-[0_0_15px_hsl(var(--primary))]"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-8 w-8" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-50 bg-background/30 backdrop-blur-sm border-primary/50 text-primary hover:bg-primary/20 disabled:opacity-30 rounded-full w-12 h-12 transition-all hover:scale-110 hover:shadow-[0_0_15px_hsl(var(--primary))]"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-8 w-8" />
      </Button>
    </>
  );
};

export default Navigation;
