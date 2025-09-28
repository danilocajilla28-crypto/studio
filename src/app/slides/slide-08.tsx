import Slide from "@/components/motion-verse/slide";
import { Card, CardContent } from "@/components/ui/card";

const Slide8 = () => {
  return (
    <Slide>
        <div className="w-full max-w-6xl text-center">
            <h2 className="font-headline text-5xl font-bold text-primary text-glow mb-8">Newton&apos;s Second Law</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="flex items-center justify-center p-8 bg-card/30 rounded-lg">
                    <p className="font-mono text-7xl md:text-9xl font-black text-primary-foreground tracking-widest text-glow animate-subtle-float">
                        F=ma
                    </p>
                </div>
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left">
                    <CardContent className="p-6 text-muted-foreground leading-relaxed text-lg">
                       The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass. The direction of the acceleration is in the direction of the net force. This fundamental relationship is encapsulated in the famous equation, Force equals Mass times Acceleration.
                    </CardContent>
                </Card>
            </div>
        </div>
    </Slide>
  );
};

export default Slide8;
