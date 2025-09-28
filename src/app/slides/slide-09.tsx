import Slide from "@/components/motion-verse/slide";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 9);

const Slide9 = ({ onPlayVideo, isVisible }: { onPlayVideo: (url: string) => void, isVisible: boolean }) => {
    if (!slideContent) return null;
    const { title, content = [] } = slideContent;
    const videoUrl = content[1]?.text?.replace('Video Link: ', '') || '';

  return (
    <Slide>
        <div className="w-full max-w-4xl space-y-6">
            <h2 className={`font-headline text-4xl font-black mb-8 text-primary animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>{title}</h2>
            <Card className={`bg-card/80 backdrop-blur-sm border-primary/20 w-full mb-6 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
                <CardContent className="p-6 text-gray-300 text-left text-lg">
                    <p>{content[0]?.text}</p>
                </CardContent>
            </Card>
            <div className={`animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
              <Button size="lg" className="bg-primary hover:bg-primary/80 text-primary-foreground w-full transition-transform hover:scale-105" onClick={() => onPlayVideo(videoUrl)}>
                  <PlayCircle className="mr-2 h-6 w-6" />
                  Watch the Tablecloth Trick
              </Button>
            </div>
        </div>
    </Slide>
  );
};

export default Slide9;
