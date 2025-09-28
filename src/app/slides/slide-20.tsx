import Slide from "@/components/motion-verse/slide";
import { Card, CardContent } from "@/components/ui/card";

const references = [
  { text: "Audacity Team. (n.d.). Audacity. Retrieved from", url: "https://www.audacityteam.org/download/" },
  { text: "Book Creator. (n.d.). Book Creator. Retrieved from", url: "https://bookcreator.com/" },
  { text: "Canva. (n.d.). Canva for Education. Retrieved from", url: "https://www.canva.com/education/" },
  { text: "Kahoot!. (n.d.). Kahoot!. Retrieved from", url: "https://kahoot.it/" },
  { text: "Khan Academy. (n.d.). Newton's laws of motion. Retrieved from", url: "https://www.khanacademy.org/science/physics/forces-newtons-laws" },
  { text: "OpenStax. (n.d.). University Physics Volume 1. Retrieved from", url: "https://openstax.org/books/university-physics-volume-1/pages/5-introduction" },
  { text: "PhET Interactive Simulations. (n.d.). Forces and Motion: Basics. Retrieved from", url: "https://phet.colorado.edu/en/simulations/forces-and-motion-basics" },
  { text: "The Physics Classroom. (n.d.). Newton's Laws. Retrieved from", url: "https://www.physicsclassroom.com/class/newtlaws" },
  { text: "Veritasium. (2013, February 19). The Original Double Slit Experiment. YouTube. Retrieved from", url: "https://www.youtube.com/watch?v=Iuv6hY6zsd0" },
];

const Slide20 = ({ isVisible }: { isVisible: boolean }) => {
  return (
    <Slide>
      <div className="w-full max-w-6xl h-full flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 gap-8">
            <div className={`flex flex-col gap-4 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
                <h2 className="font-headline text-3xl font-black text-thematic-red text-left">Summary</h2>
                <Card className="bg-card/80 backdrop-blur-sm border-primary/20 text-left">
                    <CardContent className="p-6 text-gray-300 leading-relaxed text-sm">
                        <p>This e-module has provided an in-depth exploration of Newton's Three Laws of Motion. We learned that the first law, inertia, describes an object's tendency to resist changes in its state of motion. The second law, F=ma, provides a mathematical relationship between force, mass, and acceleration. Finally, the third law states that for every action, there is an equal and opposite reaction. These laws are not just abstract concepts but are fundamental principles that govern our everyday physical world.</p>
                    </CardContent>
                </Card>
            </div>
            <div className={`flex flex-col gap-4 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
                <h2 className="font-headline text-3xl font-black text-primary text-left">References</h2>
                <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
                  <CardContent className="p-4 space-y-1">
                      {references.map((ref, index) => (
                          <div key={index} className="text-xs text-muted-foreground text-left">
                            <span>{ref.text} </span>
                            <a href={ref.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">
                              {ref.url}
                            </a>
                          </div>
                      ))}
                  </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </Slide>
  );
};

export default Slide20;
