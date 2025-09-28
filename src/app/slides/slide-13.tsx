import Slide from "@/components/motion-verse/slide";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Slide13 = ({ onPlayVideo, isVisible }: { onPlayVideo: (url:string) => void, isVisible: boolean }) => {
  const videoUrl = "https://www.youtube.com/watch?v=GHDFLQhFZi8";
  const actionReactionImage = PlaceHolderImages.find(img => img.id === 'rocket-launch-diagram');

  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className={`font-headline text-5xl font-black text-thematic-red text-glow animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>Newton's Third Law</h2>
         <p className={`text-2xl text-white -mt-4 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>(Action-Reaction)</p>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-left space-y-4">
            <Card className={`bg-card/80 backdrop-blur-sm border-primary/20 text-center animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
                <CardContent className="p-6 text-xl text-gray-300 leading-relaxed">
                    <p>For every action, there is an equal and opposite reaction. This means that in every interaction, there is a pair of forces acting on the two interacting objects.</p>
                </CardContent>
            </Card>
            <Card className={`bg-card/80 backdrop-blur-sm border-primary/20 text-left animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.6s'}}>
                <CardContent className="p-6 text-gray-300 leading-relaxed">
                  <p><span className="font-bold text-thematic-red">Example:</span> A rocket pushes hot gases down (Action - in <span className="text-thematic-red font-bold">Russet Red</span>), and the gases push the rocket up (Reaction - in <span className="text-thematic-green font-bold">Forest Green</span>).</p>
                </CardContent>
            </Card>
             <div className={`animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.8s'}}>
                <Button size="lg" className="bg-primary hover:bg-primary/80 text-primary-foreground w-full transition-transform hover:scale-105" onClick={() => onPlayVideo(videoUrl)}>
                    <PlayCircle className="mr-2 h-6 w-6" />
                    Watch Action-Reaction Examples
                </Button>
            </div>
          </div>
          {actionReactionImage && (
            <div className={`relative w-full aspect-video animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.5s'}}>
              <Image
                src={actionReactionImage.imageUrl}
                alt={actionReactionImage.description}
                data-ai-hint={actionReactionImage.imageHint}
                width={500}
                height={281}
                className="object-contain"
              />
            </div>
          )}
        </div>
      </div>
    </Slide>
  );
};

export default Slide13;
