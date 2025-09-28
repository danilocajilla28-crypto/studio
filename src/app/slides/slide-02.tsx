import Slide from "@/components/motion-verse/slide";
import { LeafIcon1 } from "@/components/motion-verse/icons";
import { Card, CardContent } from "@/components/ui/card";

const Slide2 = ({ isVisible }: { isVisible: boolean }) => {
  return (
    <Slide className="lg:text-left">
      <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center w-full max-w-6xl">
        <div className={`flex justify-center items-center animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
           <LeafIcon1 className="w-48 h-48 md:w-64 md:h-64 text-thematic-green opacity-80 animate-subtle-float" />
        </div>
        <div className="space-y-4 flex flex-col justify-center">
          <h2 className={`font-headline text-3xl md:text-4xl font-black text-white animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>Introduction</h2>
          <Card className={`bg-card/80 backdrop-blur-sm border-thematic-green/30 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
              <CardContent className="p-6 text-gray-300 leading-relaxed text-base">
                <p>
                  Newton's Laws of Motion are foundational principles in physics that describe the relationship between an object and the forces acting upon it, as well as the object's motion in response to those forces. Understanding these laws is crucial for comprehending the physical world and is a core component of the Grade 9 Science curriculum. This e-module aims to simplify these complex concepts using multimedia and interactive elements to provide a more engaging and effective learning experience. By exploring the laws through relatable examples and hands-on activities, learners will develop a strong conceptual understanding that can be applied to real-life situations, from playing sports to driving a car.
                </p>
              </CardContent>
          </Card>
        </div>
      </div>
    </Slide>
  );
};

export default Slide2;
