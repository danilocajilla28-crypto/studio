import Slide from "@/components/motion-verse/slide";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";

const Slide9 = ({ onPlayVideo, isVisible }: { onPlayVideo: (url: string) => void, isVisible: boolean }) => {
    const videoUrl = "https://www.youtube.com/watch?v=x4AL25llVcU";

  return (
    <Slide>
        <div className="w-full max-w-4xl space-y-6">
            <h2 className={`font-headline text-4xl font-black mb-8 text-primary animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>First Law Application</h2>
            <Card className={`bg-card/80 backdrop-blur-sm border-primary/20 w-full mb-6 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
                <CardContent className="p-6 text-gray-300 text-left text-lg">
                    <p>Inertia is the resistance of any physical object to any change in its state of motion. This slide demonstrates this principle. The items on the table have inertia and resist the change in motion when the tablecloth is pulled quickly, so they remain in place.</p>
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
