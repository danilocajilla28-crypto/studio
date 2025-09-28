"use client";

import { ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentSlide, totalSlides, onNext, onPrev }) => {
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
      <Button
        variant="outline"
        size="icon"
        onClick={onPrev}
        disabled={currentSlide === 0}
        className="bg-background/30 backdrop-blur-sm border-primary/50 text-primary hover:bg-primary/20 disabled:opacity-30"
        aria-label="Previous Slide"
      >
        <ChevronUp className="h-6 w-6" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        className="bg-background/30 backdrop-blur-sm border-primary/50 text-primary hover:bg-primary/20 disabled:opacity-30"
        aria-label="Next Slide"
      >
        <ChevronDown className="h-6 w-6" />
      </Button>
    </div>
  );
};

export default Navigation;
