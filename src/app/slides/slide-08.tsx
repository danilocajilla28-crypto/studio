import Slide from "@/components/motion-verse/slide";
import { Card, CardContent } from "@/components/ui/card";
import { HockeyPuck } from "@/components/motion-verse/icons";

const Slide8 = ({ isVisible }: { isVisible: boolean }) => {
  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className={`font-headline text-5xl font-black text-thematic-red text-glow animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>Newton's First Law</h2>
        <p className={`text-2xl text-white -mt-4 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>(Law of Inertia)</p>
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className={`space-y-4 text-left animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
                <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
                    <CardContent className="p-6 text-gray-300 leading-relaxed text-xl">
                        An object at rest stays at rest and an object in motion stays in motion with the same speed and in the same direction unless acted upon by an unbalanced force.
                    </CardContent>
                </Card>
            </div>
            <div className={`relative w-full aspect-video flex items-center justify-center animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.6s'}}>
                <HockeyPuck className="w-48 h-48 text-white" />
            </div>
        </div>
      </div>
    </Slide>
  );
};

export default Slide8;
