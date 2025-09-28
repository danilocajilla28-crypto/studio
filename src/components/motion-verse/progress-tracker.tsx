"use client";

interface ProgressTrackerProps {
  currentSlide: number;
  totalSlides: number;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ currentSlide, totalSlides }) => {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-background/30 backdrop-blur-sm text-primary-foreground px-4 py-2 rounded-full text-sm font-mono shadow-lg border border-thematic-green/50">
      <span className="text-primary">{String(currentSlide + 1).padStart(2, '0')}</span> / {totalSlides}
    </div>
  );
};

export default ProgressTracker;
