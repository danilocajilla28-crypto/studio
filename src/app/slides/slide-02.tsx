import Slide from "@/components/motion-verse/slide";
import { EarthIcon } from "@/components/motion-verse/icons";
import { Card, CardContent } from "@/components/ui/card";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 2);

const Slide2 = ({ isVisible }: { isVisible: boolean }) => {
  if (!slideContent) return null;
  const { title, content = [] } = slideContent;
  
  return (
    <Slide className="lg:text-left">
      <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center w-full max-w-6xl">
        <div className={`flex justify-center items-center animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
           <EarthIcon className="w-48 h-48 md:w-64 md:h-64 text-thematic-cyan opacity-80 animate-subtle-float" />
        </div>
        <div className="space-y-4 flex flex-col justify-center">
          {title && <h2 className={`font-headline text-3xl md:text-4xl font-black text-white animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>{title}</h2>}
          <Card className={`bg-card/80 backdrop-blur-sm border-thematic-green/30 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
              <CardContent className="p-6 text-gray-300 leading-relaxed text-base">
                <p>
                  {content[0]?.text}
                </p>
              </CardContent>
          </Card>
        </div>
      </div>
    </Slide>
  );
};

export default Slide2;
