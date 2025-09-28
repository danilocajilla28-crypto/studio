import Slide from "@/components/motion-verse/slide";
import { RussetAppleIcon } from "@/components/motion-verse/icons";

const Slide1 = ({ isVisible }: { isVisible: boolean }) => {
  return (
    <Slide className="justify-center text-center">
      <div className="relative flex flex-col items-center">
        <div className="absolute -top-48 -right-48 w-96 h-96">
            <RussetAppleIcon className={`w-48 h-48 text-accent transform transition-transform duration-1000 ease-out ${isVisible ? 'translate-x-[-10rem] translate-y-[10rem] rotate-[-45deg]' : 'translate-x-0 translate-y-0 rotate-0'}`} />
        </div>
        
        <h1 className={`font-headline text-5xl md:text-7xl font-black mb-4 text-white animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
          Beyond the Apple
        </h1>
        <h2 className={`font-headline text-2xl md:text-4xl font-bold mb-8 text-thematic-red animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
          Mastering the Laws of Motion
        </h2>
        <div className={`mt-8 text-gray-300 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
          <p className="text-lg font-semibold">GRADE 9 FIRST QUARTER - Force, Motion, and Energy</p>
        </div>
        <div className={`mt-8 text-gray-400 text-sm animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
          <p>Student Author: Danilo L. Cajilla Jr.</p>
          <p>Date: October 3, 2025</p>
        </div>
      </div>
    </Slide>
  );
};

export default Slide1;
