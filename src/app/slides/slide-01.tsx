import Slide from "@/components/motion-verse/slide";
import { AppleIcon } from "@/components/motion-verse/icons";

const Slide1 = () => {
  return (
    <Slide className="justify-center text-center">
      <div className="relative flex flex-col items-center">
        <div className="absolute -top-12 -translate-y-full">
           <AppleIcon className="w-16 h-16 text-accent animate-fall" />
        </div>
        <h1 className="font-headline text-5xl md:text-7xl font-black mb-4 text-glow animate-subtle-float">
          Beyond the Apple
        </h1>
        <h1 className="font-headline text-4xl md:text-6xl font-bold mb-8 text-primary-foreground animate-subtle-float [animation-delay:-0.2s]">
          Mastering the Laws of Motion
        </h1>
        <div className="mt-8 text-muted-foreground animate-subtle-float [animation-delay:-0.4s]">
          <h2 className="text-lg font-semibold text-primary">GRADE 9 FIRST QUARTER - Force, Motion, and Energy</h2>
          <p className="mt-2">Student Author: Danilo L. Cajilla Jr.</p>
          <p>September 26, 2025</p>
        </div>
      </div>
    </Slide>
  );
};

export default Slide1;
