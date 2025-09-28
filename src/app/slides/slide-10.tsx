import Slide from "@/components/motion-verse/slide";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";

const Slide10 = ({ onPlayVideo }: { onPlayVideo: (url: string) => void }) => {
  const videoUrl = "https://www.youtube.com/watch?v=xzA6IBWUEDE";
  return (
    <Slide>
        <div className="w-full max-w-6xl text-center">
            <h2 className="font-headline text-5xl font-bold text-accent text-glow mb-8">Newton's Second Law</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="flex flex-col items-center justify-center p-8 bg-card/30 rounded-lg relative">
                    <p className="font-mono text-7xl md:text-9xl font-black text-primary-foreground tracking-widest text-glow animate-subtle-float">
                        F=ma
                    </p>
                     <svg width="150" height="50" className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 text-primary">
                        <defs>
                            <marker id="arrowhead-cyan" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                                <polygon points="0 0, 10 3.5, 0 7" />
                            </marker>
                        </defs>
                        <line x1="0" y1="25" x2="130" y2="25" stroke="currentColor" strokeWidth="4" markerEnd="url(#arrowhead-cyan)" />
                    </svg>
                </div>
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left">
                    <CardContent className="p-6 text-muted-foreground leading-relaxed text-lg space-y-4">
                       <p>The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass. The direction of the acceleration is in the direction of the net force.</p>
                       <Button size="lg" className="bg-primary/80 hover:bg-primary text-primary-foreground w-full" onClick={() => onPlayVideo(videoUrl)}>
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
