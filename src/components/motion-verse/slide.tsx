import { cn } from "@/lib/utils";

interface SlideProps {
  children: React.ReactNode;
  className?: string;
}

const Slide: React.FC<SlideProps> = ({ children, className }) => {
  return (
    <div
      className={cn(
        "w-full h-full p-8 sm:p-16 flex flex-col items-center justify-center text-center relative overflow-hidden",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Slide;
