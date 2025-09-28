import Slide from "@/components/motion-verse/slide";
import { RussetAppleIcon } from "@/components/motion-verse/icons";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 1);

const Slide1 = ({ isVisible }: { isVisible: boolean }) => {
  if (!slideContent) return null;
  const { title, subtitle, content = [] } = slideContent;
  
  return (
    <Slide className="justify-center text-center">
      <div className="relative flex flex-col items-center">
        <div className="absolute -top-48 -right-48 w-96 h-96">
            <RussetAppleIcon className={`w-48 h-48 text-accent transform transition-transform duration-1000 ease-out ${isVisible ? 'translate-x-[-10rem] translate-y-[10rem] rotate-[-45deg]' : 'translate-x-0 translate-y-0 rotate-0'}`} />
        </div>
        
        {title && <h1 className={`font-headline text-5xl md:text-7xl font-black mb-4 text-white animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
          {title}
        </h1>}
        {subtitle && <h2 className={`font-headline text-2xl md:text-4xl font-bold mb-8 text-thematic-red animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
          {subtitle}
        </h2>}
        <div className={`mt-8 text-gray-300 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
          <p className="text-lg font-semibold">{content[0]?.text}</p>
        </div>
        <div className={`mt-8 text-gray-400 text-sm animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
          <p>{content[1]?.text?.split('\n')[0]}</p>
          <p>{content[1]?.text?.split('\n')[1]}</p>
        </div>
      </div>
    </Slide>
  );
};

export default Slide1;
