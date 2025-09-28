import Slide from "@/components/motion-verse/slide";
import { Card, CardContent } from "@/components/ui/card";

const Slide11 = () => {
  return (
    <Slide>
      <div className="w-full max-w-4xl text-center space-y-8">
        <h2 className="font-headline text-5xl font-bold text-primary text-glow">Newton&apos;s Third Law</h2>
        <h3 className="font-headline text-3xl font-bold text-primary-foreground">(Law of Action-Reaction)</h3>
        
        <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-center">
            <CardContent className="p-6 text-xl text-muted-foreground leading-relaxed">
                <p>For every action, there is an equal and opposite reaction. This means that in every interaction, there is a pair of forces acting on the two interacting objects. The size of the forces on the first object equals the size of the force on the second object.</p>
            </CardContent>
        </Card>
      </div>
    </Slide>
  );
};

export default Slide11;
