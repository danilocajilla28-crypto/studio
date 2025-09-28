import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from "lucide-react";

const references = [
  { title: "Audacity", url: "#" },
  { title: "Book Creator", url: "#" },
  { title: "Kahoot!", url: "#" },
  { title: "Khan Academy: Newton's laws of motion", url: "#" },
  { title: "Phet Interactive Simulations: Forces and Motion", url: "#" },
  { title: "The Physics Classroom: Newton's laws", url: "#" },
  { title: "OpenStax: University Physics Volume 1", url: "#" },
  { title: "Canva for Education", url: "#" },
  { title: "Veritasium: The Original Double Slit Experiment", url: "#" },
];

const Slide17 = () => {
  return (
    <Slide>
      <div className="w-full max-w-6xl h-full flex flex-col pt-16">
        <div className="grid lg:grid-cols-2 gap-8 flex-grow overflow-hidden">
            <div className="flex flex-col gap-4">
                <h2 className="font-headline text-4xl font-bold text-primary text-left">Summary</h2>
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left flex-grow">
                    <CardContent className="p-6 text-muted-foreground leading-relaxed">
                        <p>This e-module has provided an in-depth exploration of Newton&apos;s Three Laws of Motion. We learned that the first law, inertia, describes an object&apos;s tendency to resist changes in its state of motion. The second law, F=ma, provides a mathematical relationship between force, mass, and acceleration. Finally, the third law states that for every action, there is an equal and opposite reaction. These laws are not just abstract concepts but are fundamental principles that govern our everyday physical world.</p>
                    </CardContent>
                </Card>
            </div>
            <div className="flex flex-col gap-4">
                <h2 className="font-headline text-4xl font-bold text-primary text-left">References</h2>
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20 flex-grow overflow-hidden">
                    <ScrollArea className="h-full">
                        <CardContent className="p-6">
                            <div className="grid grid-cols-1 gap-4">
                                {references.map((ref, index) => (
                                    <a key={index} href={ref.url} target="_blank" rel="noopener noreferrer" className="block group">
                                        <div className="p-4 bg-secondary rounded-lg border border-transparent group-hover:border-primary group-hover:bg-primary/10 transition-all">
                                            <p className="font-semibold text-primary-foreground group-hover:text-primary flex items-center gap-2">{ref.title} <Link className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity"/></p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </CardContent>
                    </ScrollArea>
                </Card>
            </div>
        </div>
      </div>
    </Slide>
  );
};

export default Slide17;
