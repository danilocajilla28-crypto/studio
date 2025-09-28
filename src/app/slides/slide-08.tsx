import Slide from "@/components/motion-verse/slide";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 8);

const Slide8 = ({ isVisible }: { isVisible: boolean }) => {
  const inertiaImage = PlaceHolderImages.find(img => img.id === 'inertia-diagram');
  if (!slideContent) return null;
  const { title, subtitle, content = [] } = slideContent;

  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className={`font-headline text-5xl font-black text-thematic-red text-glow animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>{title}</h2>
        <p className={`text-2xl text-white -mt-4 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>{subtitle}</p>
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className={`space-y-4 text-left animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
                <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
                    <CardContent className="p-6 text-gray-300 leading-relaxed text-xl">
                        {content[0]?.text}
                    </CardContent>
                </Card>
            </div>
            {inertiaImage && (
              <div className={`relative w-full aspect-video flex items-center justify-center animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.6s'}}>
                  <Image
                    src={inertiaImage.imageUrl}
                    alt={inertiaImage.description}
                    data-ai-hint={inertiaImage.imageHint}
                    width={500}
                    height={281}
                    className="object-cover rounded-lg"
                  />
              </div>
            )}
        </div>
      </div>
    </Slide>
  );
};

export default Slide8;
