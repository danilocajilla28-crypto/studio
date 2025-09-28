import Slide from "@/components/motion-verse/slide";
import { RussetAppleIcon } from "@/components/motion-verse/icons";

const Slide1 = ({ isVisible }: { isVisible: boolean }) => {
  return (
    <Slide className="justify-center text-center">
      <div className="relative flex flex-col items-center">
        <div className="absolute -top-48 -right-48 w-96 h-96">
            <RussetAppleIcon className={`w-48 h-48 text-accent transform transition-transform duration-1000 ease-out ${isVisible ? 'translate-x-[-10rem] translate-y-[10rem] rotate-[-45deg]' : 'translate-x-0 translate-y-0 rotate-0'}`} />
            <svg viewBox="0 0 100 100" className={`absolute top-0 left-0 w-full h-full transform -scale-y-100`}>
                <path d="M 60 40 C 40 70, 20 80, 10 90" stroke="hsl(var(--thematic-cyan))" strokeWidth="1" fill="none" className={isVisible ? 'animate-draw-trail' : ''} />
            </svg>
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
      </div>
    </Slide>
  );
};

export default Slide1;
