"use client";

interface ProgressTrackerProps {
  currentSlide: number;
  totalSlides: number;
  goToSlide: (index: number) => void;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ currentSlide, totalSlides, goToSlide }) => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex gap-2 items-center bg-background/30 backdrop-blur-sm p-2 rounded-full border border-thematic-green/50">
      {Array.from({ length: totalSlides }).map((_, index) => (
        <button
          key={index}
          onClick={() => goToSlide(index)}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            currentSlide === index 
              ? 'bg-primary scale-125 shadow-[0_0_12px_hsl(var(--primary))]' 
              : 'bg-thematic-green hover:bg-primary/80'
          }`}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </div>
  );
};

export default ProgressTracker;
