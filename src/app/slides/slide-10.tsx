import Slide from "@/components/motion-verse/slide";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";

const Slide10 = ({ onPlayVideo, isVisible }: { onPlayVideo: (url: string) => void, isVisible: boolean }) => {
  const videoUrl = "https://www.youtube.com/watch?v=xzA6IBWUEDE";
  return (
    <Slide>
        <div className="w-full max-w-6xl text-center">
            <h2 className={`font-headline text-5xl font-black text-thematic-red text-glow mb-8 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>Newton's Second Law</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className={`flex flex-col items-center justify-center p-8 rounded-lg relative animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
                    <p className="font-mono text-7xl md:text-9xl font-black text-white tracking-widest text-glow animate-subtle-float">
                        <span className="relative">
                            F
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-primary text-5xl font-sans">&rarr;</span>
                        </span>
                        =m
                        <span className="relative">
                            a
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-primary text-5xl font-sans">&rarr;</span>
                        </span>
                    </p>
                </div>
                <Card className={`bg-card/80 backdrop-blur-sm border-primary/20 text-left animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
                    <CardContent className="p-6 text-gray-300 leading-relaxed text-lg space-y-4">
                       <p>The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass. The direction of the acceleration is in the direction of the net force.</p>
                       <Button size="lg" className="bg-primary hover:bg-primary/80 text-primary-foreground w-full transition-transform hover:scale-105" onClick={() => onPlayVideo(videoUrl)}>
                            <PlayCircle className="mr-2 h-6 w-6" />
                            Watch F=ma Explained
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    </Slide>
  );
};

export default Slide10;
